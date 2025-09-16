import React from "react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import StatCards from "./components/StatCards.jsx";
import Filters from "./components/Filters.jsx";
import IssuesTable from "./components/IssuesTable.jsx";
import { issues, filtersMeta } from "./data/mock.js";

export default function App() {
  const [query, setQuery] = React.useState("");
  const [filters, setFilters] = React.useState({
    area: "All",
    category: "Tout_ici",
    severity: "All",
    member: "All",
  });

  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <Topbar />

        <div className="tabs">
          {["Summary", "Compliance", "Accessibility", "Pages", "Files", "Issues"].map((t) => (
            <button
              key={t}
              className={`tab ${t === "Issues" ? "active" : ""}`}
              type="button"
            >
              {t}
            </button>
          ))}
        </div>

        <StatCards issues={issues} />

        <section className="panel">
          <div className="panel__head">
            <h3>Create New View</h3>
            <div className="panel__actions">
              <label className="check-inline">
                <input type="radio" name="sel" defaultChecked /> Select
              </label>
              <label className="check-inline">
                <input type="radio" name="sel" /> Single
              </label>
              <button className="btn">Add View</button>
              <button className="btn btn--ghost">Export ▾</button>
            </div>
          </div>

          <div className="grid-2">
            <div>
              <label className="label">View Name</label>
              <input className="input" placeholder="My view…" />
              <div className="checks-grid">
                {[
                  "Issue Name",
                  "Help Text",
                  "Category",
                  "Area",
                  "Severity",
                  "WCAG",
                  "Compliance",
                  "Assigned To",
                  "Total Issues",
                ].map((c) => (
                  <label key={c} className="check">
                    <input type="checkbox" defaultChecked /> {c}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="label">Association</label>
              <select className="input">
                <option>None</option>
                <option>WCAG 2.2</option>
              </select>
              <div className="checks-grid">
                {["New", "Open", "In Review", "Closed"].map((c) => (
                  <label key={c} className="check">
                    <input type="checkbox" defaultChecked={c !== "Closed"} /> {c}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Filters
          query={query}
          setQuery={setQuery}
          filters={filters}
          setFilters={setFilters}
          meta={filtersMeta}
        />

        <IssuesTable issues={issues} query={query} filters={filters} />
      </main>
    </div>
  );
}
