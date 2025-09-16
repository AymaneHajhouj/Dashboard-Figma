import React from "react";

const PAGE_SIZE = 10;

function Row({ it }) {
  return (
    <tr>
      <td className="c-issue" data-label="Issue Name">
        <div className="dot" />
        <div>
          <div className="issue-name">{it.name}</div>
          <div className="sub">{it.help}</div>
        </div>
      </td>
      <td data-label="Category">{it.category}</td>
      <td data-label="Area">{it.area}</td>
      <td data-label="Severity">
        <span className={`sev sev--${it.severity.toLowerCase()}`}>{it.severity}</span>
      </td>
      <td data-label="WCAG">{it.wcag}</td>
      <td data-label="Tool">{it.tool}</td>
      <td data-label="Assigned To">{it.member}</td>
      <td data-label="Total" className="muted">{it.total}</td>
      <td data-label="Assigned" className="muted">{it.assigned}</td>
    </tr>
  );
}

export default function IssuesTable({ issues, query, filters }) {
  const [page, setPage] = React.useState(1);

  React.useEffect(() => {
    setPage(1);
  }, [query, filters]);

  const filtered = React.useMemo(() => {
    return issues
      .filter((i) =>
        i.name.toLowerCase().includes(query.trim().toLowerCase())
      )
      .filter((i) => (filters.area === "All" ? true : i.area === filters.area))
      .filter((i) =>
        filters.category === "Tout_ici" ? true : i.category === filters.category
      )
      .filter((i) =>
        filters.severity === "All" ? true : i.severity === filters.severity
      )
      .filter((i) => (filters.member === "All" ? true : i.member === filters.member));
  }, [issues, query, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section className="table panel">
      <div className="table__head">
        <h3>Issues</h3>
        <div className="muted">{filtered.length} results</div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Issue Name</th>
            <th>Category</th>
            <th>Area</th>
            <th>Severity</th>
            <th>WCAG</th>
            <th>Tool</th>
            <th>Assigned To</th>
            <th>Total</th>
            <th>Assigned</th>
          </tr>
        </thead>
        <tbody>
          {pageItems.map((it) => (
            <Row key={it.id} it={it} />
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button className="btn btn--ghost" onClick={() => setPage((p) => Math.max(1, p - 1))}>
          ←
        </button>
        <span className="muted">
          Page {page} / {totalPages}
        </span>
        <button className="btn btn--ghost" onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
          →
        </button>
      </div>
    </section>
  );
}
