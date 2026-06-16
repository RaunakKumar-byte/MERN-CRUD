import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers, deleteUser } from "../services/userService";
import { useToast } from "../hooks/useToast";
import Layout from "../components/Layout";
import DeleteModal from "../components/DeleteModal";

function Users() {

  const { showToast } = useToast();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {

    getUsers()
      .then(setUsers)
      .catch(() => showToast("Failed to load users", "error"))
      .finally(() => setLoading(false));

  }, [showToast]);

  const handleDelete = async () => {
    try {
      await deleteUser(deleteTarget._id);
      showToast("User deleted successfully");
      setDeleteTarget(null);
      const data = await getUsers();
      setUsers(data);
    } catch {
      showToast("Failed to delete user", "error");
    }
  };

  return (
    <Layout title="Users List">
      <div className="table-header">
        <span />
        <Link to="/users/add" className="btn btn-add btn-sm">
          + Add New User
        </Link>
      </div>

      {loading ? (
        <div className="loading">Loading users...</div>
      ) : (
        <div className="table-wrapper">
          {users.length === 0 ? (
            <div className="empty-state">No users found. Add your first user!</div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.username}</td>
                    <td>{user.age}</td>
                    <td>{user.sex}</td>
                    <td>
                      <div className="table-actions">
                        <Link
                          to={`/users/edit/${user._id}`}
                          className="btn btn-edit btn-sm"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => setDeleteTarget(user)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      <DeleteModal
        user={deleteTarget}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </Layout>
  );
}

export default Users;
