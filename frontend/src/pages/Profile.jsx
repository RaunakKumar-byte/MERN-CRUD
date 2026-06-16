import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProfile } from "../services/userService";
import Layout from "../components/Layout";

function Profile() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    getProfile()
      .then(setUser)
      .finally(() => setLoading(false));

  }, []);

  if (loading) {
    return (
      <Layout title="My Profile">
        <div className="loading">Loading profile...</div>
      </Layout>
    );
  }

  return (
    <Layout title="My Profile">
      <div className="profile-card">
        <div className="profile-row">
          <span className="profile-label">Username</span>
          <span className="profile-value">{user?.username}</span>
        </div>
        <div className="profile-row">
          <span className="profile-label">Name</span>
          <span className="profile-value">{user?.name}</span>
        </div>
        <div className="profile-row">
          <span className="profile-label">Age</span>
          <span className="profile-value">{user?.age}</span>
        </div>
        <div className="profile-row">
          <span className="profile-label">Gender</span>
          <span className="profile-value">{user?.sex}</span>
        </div>

        <div className="profile-actions">
          <Link
            to={`/users/edit/${user?._id}`}
            className="btn btn-primary btn-inline"
          >
            Edit Profile
          </Link>
        </div>
      </div>
    </Layout>
  );
}

export default Profile;
