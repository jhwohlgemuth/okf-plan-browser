import { usePlanStore } from '@/store/planStore';
import { PlanStatusBadge } from '@/components/PlanStatusBadge';
import { PriorityBadge } from '@/components/PriorityBadge';
import { planAnchor } from '@/lib/planLinks';
import { Link } from 'react-router-dom';
import { ChevronDown, Medal } from 'lucide-react';

const MEDAL_STYLES = [
  {
    card: 'border-amber-400/60 bg-gradient-to-r from-amber-100/70 via-card to-card shadow-sm shadow-amber-500/10 dark:from-amber-400/10',
    stripe: 'bg-amber-500',
    medal: 'border-amber-400/50 bg-amber-400/15 text-amber-700 dark:text-amber-300',
  },
  {
    card: 'border-slate-400/50 bg-gradient-to-r from-slate-200/65 via-card to-card shadow-sm shadow-slate-500/10 dark:from-slate-300/10',
    stripe: 'bg-slate-400',
    medal: 'border-slate-400/50 bg-slate-300/25 text-slate-700 dark:text-slate-200',
  },
  {
    card: 'border-orange-500/45 bg-gradient-to-r from-orange-100/65 via-card to-card shadow-sm shadow-orange-600/10 dark:from-orange-500/10',
    stripe: 'bg-orange-600',
    medal: 'border-orange-500/45 bg-orange-500/15 text-orange-800 dark:text-orange-300',
  },
] as const;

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
        <details open className="group">
        <summary className="mb-3 flex cursor-pointer list-none items-center gap-2 rounded-md px-2 py-1 text-foreground transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
          <h2 className="flex min-w-0 items-center gap-2 text-sm font-semibold">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: repo.color }} />{repo.label}
          </h2>
          <span className="ml-auto text-xs text-muted-foreground">{entries.length} plan{entries.length === 1 ? '' : 's'}</span>
          <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
        </summary>
        <ol className="space-y-2">
          {entries.map(({ plan, rank }) => {
            const medal = MEDAL_STYLES[rank - 1];
            const phaseCount = plan.sections.reduce((count, section) => count + section.phases.length, 0);
            const phaseSection = plan.sections.find(section => section.phases.length > 0);
            const phaseAnchor = phaseSection && planAnchor(phaseSection.heading || phaseSection.phases[0]!.id);
            return <li key={plan.id}>
            <div className={`relative flex w-full items-start gap-4 overflow-hidden rounded-lg border bg-card p-4 transition-colors hover:bg-accent/50 ${medal ? medal.card : 'border-border'}`}>
              {medal && <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1 ${medal.stripe}`} />}
              {medal ? <span className={`flex w-10 shrink-0 flex-col items-center gap-0.5 rounded-md border py-1 ${medal.medal}`}>
                <Medal aria-hidden="true" className="h-5 w-5" strokeWidth={2.25} />
                <span className="font-mono text-xs font-bold">{rank}</span>
              </span> : <span className="w-7 shrink-0 font-mono text-lg font-semibold text-primary">{rank}</span>}
              <span className="min-w-0 flex-1">
                <button type="button" onClick={() => selectPlan(plan.id)}
                  className={`block text-left text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${medal ? 'text-[15px] font-semibold' : 'font-medium'}`}>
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
        </details>
      </section>)}
    </div> : <p className="px-5 py-16 text-center text-sm text-muted-foreground">
      No ranked plans found. Add an Order | Plan table to a project’s .wiki/index.md and refresh its wiki.
    </p>}
  </div>;
}
