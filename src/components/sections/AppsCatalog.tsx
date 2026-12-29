import { useState, useEffect, useMemo } from 'react';

export interface AppItem {
  slug: string;
  name: string;
  publicName?: string;
  tagline: string;
  category: string;
  status: 'Active' | 'In Development' | 'Planned';
  platforms: string[];
  privacyUrl?: string;
  badge?: string;
}

export interface CategoryOption {
  slug: string;
  name: string;
}

interface Props {
  apps: AppItem[];
  categories: CategoryOption[];
}

const STATUS_FILTERS: Array<'All' | AppItem['status']> = [
  'All',
  'Active',
  'In Development',
  'Planned',
];

function getStatusClasses(status: AppItem['status']) {
  if (status === 'Active') {
    return 'bg-yorik-green/10 text-yorik-green border-yorik-green/25';
  }
  if (status === 'In Development') {
    return 'bg-yorik-accent/10 text-yorik-accent border-yorik-accent/25';
  }
  return 'bg-yorik-surface-elevated text-yorik-muted border-yorik-border';
}

export default function AppsCatalog({ apps, categories }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<'All' | AppItem['status']>('All');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat && categories.some((c) => c.slug === cat)) {
      setSelectedCategory(cat);
    }
    const status = params.get('status');
    if (status && STATUS_FILTERS.includes(status as 'All' | AppItem['status'])) {
      setSelectedStatus(status as 'All' | AppItem['status']);
    }
  }, [categories]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    const url = new URL(window.location.href);
    if (slug === 'all') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', slug);
    }
    window.history.replaceState({}, '', url);
  };

  const handleStatusChange = (status: 'All' | AppItem['status']) => {
    setSelectedStatus(status);
    const url = new URL(window.location.href);
    if (status === 'All') {
      url.searchParams.delete('status');
    } else {
      url.searchParams.set('status', status);
    }
    window.history.replaceState({}, '', url);
  };

  const filteredApps = useMemo(() => {
    return apps
      .filter((app) => selectedCategory === 'all' || app.category === selectedCategory)
      .filter((app) => selectedStatus === 'All' || app.status === selectedStatus)
      .sort((a, b) => {
        const order = { Active: 0, 'In Development': 1, Planned: 2 };
        return order[a.status] - order[b.status] || a.name.localeCompare(b.name);
      });
  }, [apps, selectedCategory, selectedStatus]);

  return (
    <div className="space-y-8">
      {/* Filter Toolbar */}
      <div className="flex flex-col gap-5 border-b border-yorik-border/70 pb-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Filters */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter apps by category"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'border-yorik-accent/60 bg-yorik-accent text-yorik-accent-ink'
                : 'border-yorik-border bg-yorik-surface text-yorik-muted hover:border-yorik-border-bright hover:text-white'
            }`}
          >
            All categories
          </button>
          {categories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                aria-pressed={active}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-yorik-accent/60 bg-yorik-accent text-yorik-accent-ink'
                    : 'border-yorik-border bg-yorik-surface text-yorik-muted hover:border-yorik-border-bright hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Status Filters */}
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter apps by status"
        >
          {STATUS_FILTERS.map((status) => {
            const active = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                aria-pressed={active}
                onClick={() => handleStatusChange(status)}
                className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                  active
                    ? 'border-yorik-border-bright bg-yorik-surface-elevated text-white'
                    : 'border-transparent bg-transparent text-yorik-subtle hover:text-white'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Result Count */}
      <div className="flex items-center justify-between text-xs font-mono text-yorik-subtle">
        <p role="status" aria-live="polite">
          Showing {filteredApps.length} of {apps.length} apps
        </p>
        {(selectedCategory !== 'all' || selectedStatus !== 'All') && (
          <button
            type="button"
            onClick={() => {
              handleCategoryChange('all');
              handleStatusChange('All');
            }}
            className="text-yorik-accent hover:text-yorik-accent-hover transition-colors"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filteredApps.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredApps.map((app) => {
            const displayTitle = app.publicName ?? app.name;
            const subtitle =
              app.publicName && app.publicName !== app.name ? app.name : null;
            return (
              <article
                key={app.slug}
                className="surface-card surface-card-interactive relative flex h-full flex-col justify-between rounded-2xl p-6 group"
              >
                <div className="space-y-4">
                  <header className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <h3 className="font-display text-xl font-bold text-white leading-snug">
                        <a
                          href={`/products/${app.slug}`}
                          className="after:absolute after:inset-0 focus:outline-none group-hover:text-yorik-accent transition-colors"
                        >
                          {displayTitle}
                        </a>
                      </h3>
                      {subtitle && (
                        <p className="font-mono text-[11px] text-yorik-subtle">
                          {subtitle}
                        </p>
                      )}
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${getStatusClasses(app.status)}`}
                    >
                      {app.status}
                    </span>
                  </header>

                  <p className="text-sm leading-relaxed text-yorik-muted">
                    {app.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-md border border-yorik-border bg-yorik-bg/80 px-2 py-0.5 font-mono text-[11px] capitalize text-yorik-subtle">
                      {app.category}
                    </span>
                    <span className="rounded-md border border-yorik-border bg-yorik-bg/80 px-2 py-0.5 font-mono text-[11px] text-yorik-subtle">
                      {app.platforms.join(' · ')}
                    </span>
                  </div>
                </div>

                <footer className="mt-6 flex items-center justify-between gap-3 border-t border-yorik-border/60 pt-4 text-xs">
                  {app.privacyUrl ? (
                    <a
                      href={app.privacyUrl}
                      className="relative z-10 font-mono text-[11px] text-yorik-subtle hover:text-yorik-accent transition-colors"
                    >
                      Privacy Policy
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-yorik-subtle">
                      {app.badge ?? 'Utility App'}
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="font-medium text-yorik-accent group-hover:translate-x-0.5 transition-transform"
                  >
                    Details →
                  </span>
                </footer>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="surface-card rounded-2xl p-12 text-center space-y-3">
          <p className="font-display text-lg font-semibold text-white">
            No apps match those filters
          </p>
          <p className="text-sm text-yorik-muted">
            Try switching categories or clearing your status filter.
          </p>
          <button
            type="button"
            onClick={() => {
              handleCategoryChange('all');
              handleStatusChange('All');
            }}
            className="btn-secondary mt-2"
          >
            Show all apps
          </button>
        </div>
      )}
    </div>
  );
}
