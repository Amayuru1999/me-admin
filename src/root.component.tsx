import "./root.component.css";

const userRows = [
  {
    name: "Ariana Gomez",
    email: "ariana.gomez@example.com",
    role: "user",
    status: "Active",
  },
  {
    name: "Noah Perera",
    email: "noah.perera@example.com",
    role: "admin",
    status: "Active",
  },
  {
    name: "Mila Chen",
    email: "mila.chen@example.com",
    role: "user",
    status: "Pending",
  },
];

type RootProps = {
  currentUser?: {
    name?: string;
    email?: string;
    role?: string;
  };
  name?: string;
};

export default function Root(props: RootProps) {
  const user = props.currentUser || {};

  return (
    <section className="admin-shell">
      <header className="admin-hero">
        <div>
          <p className="admin-eyebrow">{props.name || "Admin Workspace"}</p>
          <h1>Registration administration</h1>
          <p className="admin-subtitle">
            Admin users can review registered accounts, monitor role
            assignments, and confirm which users can access the platform.
          </p>
        </div>
        <div className="admin-summary-card">
          <span>Authenticated admin</span>
          <strong>{user.name || "Admin"}</strong>
          <p>{user.email || "admin@example.com"}</p>
        </div>
      </header>

      <div className="admin-grid">
        <section className="admin-panel">
          <h2>System summary</h2>
          <div className="admin-stats">
            <article>
              <span>Total users</span>
              <strong>128</strong>
            </article>
            <article>
              <span>Admins</span>
              <strong>8</strong>
            </article>
            <article>
              <span>Pending reviews</span>
              <strong>5</strong>
            </article>
          </div>
        </section>

        <section className="admin-panel admin-panel-wide">
          <h2>Registered users</h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {userRows.map((row) => (
                <tr key={row.email}>
                  <td>{row.name}</td>
                  <td>{row.email}</td>
                  <td>{row.role}</td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </section>
  );
}
