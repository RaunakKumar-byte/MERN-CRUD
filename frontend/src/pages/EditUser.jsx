import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUsers, updateUser } from "../services/userService";
import { useToast } from "../hooks/useToast";
import Layout from "../components/Layout";

function EditUser() {

  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    username: "",
    name: "",
    age: "",
    sex: "Male"
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {

    getUsers()
      .then((users) => {
        const user = users.find((u) => u._id === id);
        if (user) {
          setFormData({
            username: user.username || "",
            name: user.name || "",
            age: user.age || "",
            sex: user.sex || "Male"
          });
        } else {
          showToast("User not found", "error");
          navigate("/users");
        }
      })
      .catch(() => showToast("Failed to load user", "error"))
      .finally(() => setLoading(false));

  }, [id, navigate, showToast]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();
    setSaving(true);

    try {
      await updateUser(id, formData);
      showToast("User updated successfully");
      navigate("/users");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to update user", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Layout title="Edit User">
        <div className="loading">Loading user...</div>
      </Layout>
    );
  }

  return (
    <Layout title="Edit User">
      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              className="form-input"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              className="form-input"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              className="form-input"
              name="age"
              type="number"
              min="1"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="sex">Gender</label>
            <select
              id="sex"
              className="form-select"
              name="sex"
              value={formData.sex}
              onChange={handleChange}
              required
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Updating..." : "Update User"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/users")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}

export default EditUser;
