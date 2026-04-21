type Props = {
  status: 'all' | 'completed' | 'pending';
  setStatus: (status: 'all' | 'completed' | 'pending') => void;
  search: string;
  setSearch: (value: string) => void;
  sortBy: string;
  setSortBy: (value: string) => void;
};

const tabs: Array<{ key: 'all' | 'completed' | 'pending'; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'completed', label: 'Completed' },
  { key: 'pending', label: 'Pending' },
];

export default function FilterBar({ status, setStatus, search, setSearch, sortBy, setSortBy }: Props) {
  return (
    <div className="fancy-card space-y-4 p-4">
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setStatus(tab.key)}
            type="button"
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              status === tab.key
                ? 'bg-brand text-white shadow-glow'
                : 'border border-text/15 text-text hover:border-brand/60'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, category, or description"
          className="w-full rounded-xl border border-text/15 bg-transparent px-3 py-2 text-sm text-text outline-none ring-brand transition focus:ring-2"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full rounded-xl border border-text/15 bg-transparent px-3 py-2 text-sm text-text outline-none ring-brand transition focus:ring-2"
        >
          <option className="text-black" value="createdAt_desc">
            Newest
          </option>
          <option className="text-black" value="createdAt_asc">
            Oldest
          </option>
          <option className="text-black" value="priority_desc">
            Priority: High to Low
          </option>
          <option className="text-black" value="priority_asc">
            Priority: Low to High
          </option>
          <option className="text-black" value="dueDate_asc">
            Due Date: Soonest
          </option>
          <option className="text-black" value="dueDate_desc">
            Due Date: Latest
          </option>
        </select>
      </div>
    </div>
  );
}
