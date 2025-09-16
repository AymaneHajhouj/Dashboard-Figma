import { FiBell, FiUser } from "react-icons/fi";

export default function Topbar() {
  return (
    <header className="topbar">
      <div>
        <div className="breadcrumbs">Home › Sites › Website › <strong>Issues</strong></div>
        <h1 className="page-title">Title</h1>
        <div className="meta-row">
          <span>Scan Type: Web</span>
          <span>•</span>
          <span>Date: 16 Jan 25</span>
          <span>•</span>
          <span>www.customerdomain.com</span>
          <span>•</span>
          <span>Scan name</span>
          <span className="status">Status: <b>Complete</b></span>
        </div>
      </div>
      <div className="topbar__actions">
        <button className="btn btn--ghost">Usage</button>
        <button className="btn">Upgrade Plan</button>
        <button className="icon-btn"><FiBell /></button>
        <button className="avatar"><FiUser /></button>
      </div>
    </header>
  );
}
