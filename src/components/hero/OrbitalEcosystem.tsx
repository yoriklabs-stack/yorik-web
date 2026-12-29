import { useState } from 'react';
import { GraduationCap, Heart, Briefcase, User, Compass, Layers, ArrowRight } from 'lucide-react';

interface OrbitItem {
  id: string;
  name: string;
  count: number;
  summary: string;
  icon: typeof GraduationCap;
}

interface Props {
  categoryCounts?: Record<string, number>;
}

const baseCategories: Omit<OrbitItem, 'count'>[] = [
  {
    id: 'students',
    name: 'Students',
    summary: 'AI Researcher, Homework Helper, Study Assistant',
    icon: GraduationCap,
  },
  {
    id: 'families',
    name: 'Families',
    summary: 'HeyMom (Pregnancy Tracker), Baby Journal',
    icon: Heart,
  },
  {
    id: 'professionals',
    name: 'Professionals',
    summary: 'DocuZen (Offline PDF Tools)',
    icon: Layers,
  },
  {
    id: 'individuals',
    name: 'Individuals',
    summary: 'Words Finder, Expense Tracker',
    icon: User,
  },
  {
    id: 'graduates',
    name: 'Graduates',
    summary: 'AI Resume Builder, Interview Trainer',
    icon: Briefcase,
  },
  {
    id: 'kids',
    name: 'Kids',
    summary: 'Learning Guide',
    icon: Compass,
  },
];

export default function OrbitalEcosystem({ categoryCounts = {} }: Props) {
  const items: OrbitItem[] = baseCategories.map((c) => ({
    ...c,
    count: categoryCounts[c.id] ?? 0,
  }));

  const [selectedId, setSelectedId] = useState<string>(items[1].id);
  const selected = items.find((i) => i.id === selectedId) ?? items[0];
  const SelectedIcon = selected.icon;

  return (
    <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-yorik-border/70 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-yorik-border bg-yorik-bg p-1.5">
            <img
              src="/logo.png"
              alt="Yorik Labs emblem"
              width="32"
              height="32"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="font-display text-base font-bold text-white leading-tight">Yorik Ecosystem</p>
            <p className="font-mono text-[11px] text-yorik-subtle">6 categories</p>
          </div>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-yorik-green/25 bg-yorik-green/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-yorik-green">
          Privacy-first
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5" role="group" aria-label="Explore app categories">
        {items.map((item) => {
          const Icon = item.icon;
          const isSelected = item.id === selected.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(item.id)}
              className={`flex flex-col items-start gap-2 rounded-xl border p-3.5 text-left transition-colors ${
                isSelected
                  ? 'border-yorik-accent/60 bg-yorik-accent/10 text-white'
                  : 'border-yorik-border bg-yorik-bg/60 text-yorik-muted hover:border-yorik-border-bright hover:text-white'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <Icon
                  className={`h-4 w-4 ${isSelected ? 'text-yorik-accent' : 'text-yorik-subtle'}`}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] text-yorik-subtle">
                  {item.count}
                </span>
              </div>
              <span className="font-medium text-sm leading-none">{item.name}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-4 rounded-xl border border-yorik-border/80 bg-yorik-bg/90 p-4">
        <div className="flex items-start gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-yorik-accent/30 bg-yorik-accent/10 text-yorik-accent">
            <SelectedIcon className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white">{selected.name}</p>
            <p className="truncate text-xs text-yorik-muted mt-0.5">{selected.summary}</p>
          </div>
        </div>
        <a
          href={`/products?category=${selected.id}`}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-yorik-border bg-yorik-surface-elevated px-3 py-1.5 text-xs font-medium text-white hover:border-yorik-accent/60 hover:text-yorik-accent transition-colors"
        >
          <span>View</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
