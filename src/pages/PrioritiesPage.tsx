import { usePlanStore } from '@/store/planStore';
import { PlanStatusBadge } from '@/components/PlanStatusBadge';
import { PriorityBadge } from '@/components/PriorityBadge';
import { planAnchor } from '@/lib/planLinks';
import { Link } from 'react-router-dom';

export function PrioritiesPage() {
  const plans = usePlanStore(s => s.plans);
  const repos = usePlanStore(s => s.repos);
  const selectPlan = usePlanStore(s => s.selectPlan);
  const groups = repos.map(repo => ({
    repo,
    entries: (repo.priorityOrder ?? []).flatMap((path, index) => {
      const plan = plans.find(candidate => candidate.repoId === repo.id && candidate.fileName === path);
      return plan ? [{ plan, rank: index + 1 }] : [];
    }),
  })).filter(group => group.entries.length);

  return <div className="h-full overflow-auto">
    <header className="border-b border-border bg-background px-4 py-4 sm:px-5">
      <h1 className="text-base font-semibold text-foreground">Priorities</h1>
      <p className="text-xs text-muted-foreground">Plans in the order recorded by each project’s .wiki/index.md</p>
    </header>
    {groups.length ? <div className="mx-auto max-w-5xl space-y-8 p-4 sm:p-6">
      {groups.map(({ repo, entries }) => <section key={repo.id} aria-label={repo.label}>
        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="h-2 w-2 rounded-full" style={{ background: repo.color }} />{repo.label}
        </h2>
        <ol className="space-y-2">
          {entries.map(({ plan, rank }) => {
            const phaseCount = plan.sections.reduce((count, section) => count + section.phases.length, 0);
            const phaseSection = plan.sections.find(section => section.phases.length > 0);
            const phaseAnchor = phaseSection && planAnchor(phaseSection.heading || phaseSection.phases[0]!.id);
            return <li key={plan.id}>
            <div className="flex w-full items-start gap-4 rounded-lg border border-border bg-card p-4 hover:bg-accent/50">
              <span className="w-7 shrink-0 font-mono text-lg font-semibold text-primary">{rank}</span>
              <span className="min-w-0 flex-1">
                <button type="button" onClick={() => selectPlan(plan.id)}
                  className="block text-left font-medium text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {plan.frontmatter.title}
                </button>
                {plan.frontmatter.description && <span className="mt-1 block text-sm text-muted-foreground">{plan.frontmatter.description}</span>}
                <span className="mt-2 flex flex-wrap gap-2">
                  {plan.frontmatter.status && <PlanStatusBadge plan={plan} />}
                  {plan.frontmatter.priority && <PriorityBadge priority={plan.frontmatter.priority} />}
                  {phaseAnchor ? <Link
                    to={{ pathname: '/priorities', search: `?plan=${encodeURIComponent(plan.id)}`, hash: `#${phaseAnchor}` }}
                    className="rounded border border-border px-2 py-0.5 text-xs text-primary hover:bg-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label={`Jump to phases in ${plan.frontmatter.title}`}
                  >{phaseCount} phase{phaseCount === 1 ? '' : 's'}</Link>
                    : <span className="rounded border border-border px-2 py-0.5 text-xs text-muted-foreground">0 phases</span>}
                </span>
              </span>
            </div>
          </li>;
          })}
        </ol>
      </section>)}
    </div> : <p className="px-5 py-16 text-center text-sm text-muted-foreground">
      No ranked plans found. Add an Order | Plan table to a project’s .wiki/index.md and refresh its wiki.
    </p>}
  </div>;
}
