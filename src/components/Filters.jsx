export default function Filters({ query, setQuery, filters, setFilters, meta }) {
    function update(name, value) {
        setFilters((f) => ({ ...f, [name]: value }));
    }
    return (
    <section className="filters panel">
        <div className="filters__row">
        <select
            className="input"
            value={filters.area}
            onChange={(e) => update("area", e.target.value)}
        >
            <option value="All">Area (All)</option>
            {meta.areas.map((a) => (
            <option key={a} value={a}>{a}</option>
            ))}
        </select>

        <select
            className="input"
            value={filters.category}
            onChange={(e) => update("category", e.target.value)}
        >
            <option value="Tout_ici">Category (Tout_ici)</option>
            {meta.categories.map((c) => (
            <option key={c} value={c}>{c}</option>
            ))}
        </select>

        <select
            className="input"
            value={filters.severity}
            onChange={(e) => update("severity", e.target.value)}
        >
            <option value="All">Severity (All)</option>
            {meta.severities.map((s) => (
            <option key={s} value={s}>{s}</option>
            ))}
        </select>

        <select
            className="input"
            value={filters.member}
            onChange={(e) => update("member", e.target.value)}
        >
            <option value="All">Team Member (All)</option>
            {meta.members.map((m) => (
            <option key={m} value={m}>{m}</option>
            ))}
        </select>
        </div>

        <input
        className="input input--search"
        placeholder="Search issues…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        />
    </section>
    );
}
