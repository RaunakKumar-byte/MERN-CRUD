import { useEffect, useState } from "react";
import { getUsers, getProfile } from "../services/userService";
import Layout from "../components/Layout";

function Dashboard() {

  const [profile, setProfile] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    Promise.all([getProfile(), getUsers()])
      .then(([profileData, usersData]) => {
        setProfile(profileData);
        setUsers(usersData);
      })
      .finally(() => setLoading(false));

  }, []);

  if (loading) {
    return (
      <Layout title="Dashboard">
        <div className="loading">Loading dashboard...</div>
      </Layout>
    );
  }

  const firstName = profile?.name?.split(" ")[0] || "User";
  const recentUsers = users.slice(-5).reverse();

  return (
    <Layout title="Dashboard">
      <div className="welcome-banner">
        <h2>Welcome, {firstName} 👋</h2>
        <p>Here's an overview of your user management system.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-label">Total Users</div>
          <div className="stat-card-value">{users.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">Logged In User</div>
          <div className="stat-card-value name">{profile?.name || "—"}</div>
        </div>
      </div>

      <h3 className="section-title">Recent Activity</h3>
      <div className="activity-list">
        {recentUsers.length === 0 ? (
          <div className="empty-state">No users yet.</div>
        ) : (
          recentUsers.map((user) => (
            <div className="activity-item" key={user._id}>
              <span className="user-name">{user.name}</span>
              <span className="user-meta">
                @{user.username} · {user.sex}
              </span>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}

export default Dashboard;
