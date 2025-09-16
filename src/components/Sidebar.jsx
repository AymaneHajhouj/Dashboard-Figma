import {
  FiHome,
  FiGrid,
  FiActivity,
  FiFileText,
  FiSettings,
  FiHelpCircle,
} from "react-icons/fi";

const items = [
  { icon: <FiHome />, label: "Home" },
  { icon: <FiGrid />, label: "Projects" },
  { icon: <FiActivity />, label: "Reports" },
  { icon: <FiFileText />, label: "Docs" },
  { icon: <FiSettings />, label: "Settings" },
  { icon: <FiHelpCircle />, label: "Help" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">◔</div>
      <nav className="nav">
        {items.map((it, i) => (
          <button key={i} className={`nav__item ${i === 2 ? "active" : ""}`} title={it.label}>
            {it.icon}
          </button>
        ))}
      </nav>
    </aside>
  );
}
