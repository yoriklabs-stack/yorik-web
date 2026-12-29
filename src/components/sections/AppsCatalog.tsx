import { useState, useEffect, useMemo } from 'react';

export interface AppItem {
  slug: string;
  name: string;
  publicName?: string;
  tagline: string;
  category: string;
  status: 'Live' | 'Beta Testing' | 'Closed Testing' | 'In Development' | 'Planned';
  platforms: string[];
  storeUrl?: string;
  privacyUrl?: string;
  badge?: string;
  image?: string;
}

export interface CategoryOption {
  slug: string;
  name: string;
}

interface Props {
  apps: AppItem[];
  categories: CategoryOption[];
}

type StatusFilter = 'All' | 'Live' | 'Testing' | 'In Development' | 'Planned';

const STATUS_FILTERS: StatusFilter[] = [
  'All',
  'Live',
  'Testing',
  'In Development',
  'Planned',
];

function getStatusBadgeClasses(status: AppItem['status']) {
  if (status === 'Live') return 'bg-sage-soft text-sage';
  if (status === 'Beta Testing' || status === 'Closed Testing') {
    return 'bg-[#FEF6E7] text-[#9A5B13]';
  }
  if (status === 'In Development') return 'bg-cobalt-soft text-cobalt-deep';
  return 'bg-linen text-slate';
}

function matchesStatusFilter(status: AppItem['status'], filter: StatusFilter) {
  if (filter === 'All') return true;
  if (filter === 'Testing') {
    return status === 'Beta Testing' || status === 'Closed Testing';
  }
  return status === filter;
}

const STATUS_ORDER: Record<AppItem['status'], number> = {
  Live: 0,
  'Beta Testing': 1,
  'Closed Testing': 2,
  'In Development': 3,
  Planned: 4,
};

export default function AppsCatalog({ apps, categories }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>('All');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat && categories.some((c) => c.slug === cat)) {
      setSelectedCategory(cat);
    }
    const status = params.get('status');
    if (status && STATUS_FILTERS.includes(status as StatusFilter)) {
      setSelectedStatus(status as StatusFilter);
    }
  }, [categories]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    const url = new URL(window.location.href);
    if (slug === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', slug);
    window.history.replaceState({}, '', url);
  };

  const handleStatusChange = (status: StatusFilter) => {
    setSelectedStatus(status);
    const url = new URL(window.location.href);
    if (status === 'All') url.searchParams.delete('status');
    else url.searchParams.set('status', status);
    window.history.replaceState({}, '', url);
  };

  const filteredApps = useMemo(() => {
    return apps
      .filter((app) => selectedCategory === 'all' || app.category === selectedCategory)
      .filter((app) => matchesStatusFilter(app.status, selectedStatus))
      .sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status] || a.name.localeCompare(b.name));
  }, [apps, selectedCategory, selectedStatus]);

  const featuredApps = filteredApps.filter((a) => a.image);
  const indexRows = filteredApps.filter((a) => !a.image);

  const resetAll = () => {
    handleCategoryChange('all');
    handleStatusChange('All');
  };

  return (
    <div className="space-y-12">
      {/* Minimal Underlined Tab Filter Bar */}
      <div className="flex flex-col gap-5 border-b border-rule pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
          role="group"
          aria-label="Filter apps by category"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={`relative pb-1 text-sm transition-colors ${
              selectedCategory === 'all'
                ? 'font-medium text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:bg-ink'
                : 'text-stone hover:text-ink'
            }`}
          >
            All
          </button>
          {categories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                aria-pressed={active}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`relative pb-1 text-sm transition-colors ${
                  active
                    ? 'font-medium text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:bg-ink'
                    : 'text-stone hover:text-ink'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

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
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-ink text-paper'
                    : 'text-stone hover:bg-linen hover:text-ink'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live count */}
      <div className="flex items-center justify-between text-xs text-stone">
        <p role="status" aria-live="polite" className="tabular-nums">
          Showing {filteredApps.length} of {apps.length} apps
        </p>
        {(selectedCategory !== 'all' || selectedStatus !== 'All') && (
          <button
            type="button"
            onClick={resetAll}
            className="text-cobalt hover:underline underline-offset-4"
          >
            Reset filters
          </button>
        )}
      </div>

      {filteredApps.length === 0 ? (
        <div className="border-t border-b border-rule py-16 text-center space-y-4">
          <p className="font-serif text-2xl text-ink">No apps match those filters.</p>
          <p className="text-sm text-slate">Try selecting another category or clearing the status filter.</p>
          <button type="button" onClick={resetAll} className="btn-outline">
            Show all apps
          </button>
        </div>
      ) : (
        <div className="space-y-16">
          {/* Live & Testing Artwork Gallery */}
          {featuredApps.length > 0 && (
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
              {featuredApps.map((app) => {
                const displayTitle = app.publicName ?? app.name;
                const subtitle =
                  app.publicName && app.publicName !== app.name ? app.name : null;
                return (
                  <article key={app.slug} className="group flex h-full flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <a href={`/products/${app.slug}`} className="block overflow-hidden rounded-2xl bg-linen aspect-[4/3]">
                        <img
                          src={app.image}
                          alt={`${displayTitle} editorial preview`}
                          width="1152"
                          height="864"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </a>
                      <header className="flex items-start justify-between gap-3 pt-1">
                        <div>
                          <h3 className="font-serif text-2xl font-normal text-ink leading-tight">
                            <a href={`/products/${app.slug}`} className="hover:text-cobalt transition-colors">
                              {displayTitle}
                            </a>
                          </h3>
                          {subtitle && (
                            <p className="mt-0.5 text-xs text-stone">{subtitle}</p>
                          )}
                        </div>
                        <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClasses(app.status)}`}>
                          {app.status}
                        </span>
                      </header>
                      <p className="text-sm leading-relaxed text-slate">{app.tagline}</p>
                    </div>
                    <footer className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-rule/80 pt-3.5 text-xs">
                      {app.storeUrl ? (
                        <a
                          href={app.storeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-xs"
                        >
                          Google Play <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <a href={`/products/${app.slug}`} className="editorial-link text-xs">
                          Explore <span aria-hidden="true">→</span>
                        </a>
                      )}
                      <div className="flex items-center gap-3">
                        {app.storeUrl && (
                          <a href={`/products/${app.slug}`} className="text-stone hover:text-ink transition-colors">
                            Details
                          </a>
                        )}
                        {app.privacyUrl && (
                          <a href={app.privacyUrl} className="text-stone hover:text-ink transition-colors">
                            Privacy
                          </a>
                        )}
                      </div>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}

          {/* Hairline-Ruled Index for In Development & Planned Apps */}
          {indexRows.length > 0 && (
            <div className="space-y-4">
              {featuredApps.length > 0 && (
                <h2 className="kicker pt-4">In the workshop &amp; planned</h2>
              )}
              <ul className="divide-y divide-rule border-t border-b border-rule">
                {indexRows.map((app) => {
                  const displayTitle = app.publicName ?? app.name;
                  return (
                    <li key={app.slug}>
                      <a
                        href={`/products/${app.slug}`}
                        className="group flex flex-col gap-3 py-6 px-3 -mx-3 rounded-xl transition-colors hover:bg-linen/60 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                      >
                        <div className="sm:w-56 shrink-0">
                          <h3 className="font-serif text-xl font-normal text-ink group-hover:text-cobalt transition-colors">
                            {displayTitle}
                          </h3>
                          <p className="text-xs capitalize text-stone mt-0.5">{app.category}</p>
                        </div>

                        <p className="flex-1 text-sm text-slate">{app.tagline}</p>

                        <div className="flex items-center gap-4 shrink-0">
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClasses(app.status)}`}>
                            {app.status}
                          </span>
                          <span aria-hidden="true" className="text-sm text-stone group-hover:text-cobalt group-hover:translate-x-0.5 transition-all">→</span>
                        </div>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
