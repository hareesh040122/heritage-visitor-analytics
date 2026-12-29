
import { useEffect, useState } from 'react';

function VisitorManagement() {
  const [visitors, setVisitors] = useState([]);
  const [editingVisitor, setEditingVisitor] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  // Fetch visitors from backend
  const fetchVisitors = async () => {
    try {
      const response = await fetch('https://heritage-visitor-analytics.onrender.com/api/visitors');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch visitors');
      }

      setVisitors(data.visitors);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    fetchVisitors();
  }, []);

  // Start editing visitor
  const handleEdit = (visitor) => {
    setEditingVisitor(visitor._id);
    setName(visitor.name);
    setEmail(visitor.email || '');
    setPhone(visitor.phone);
    setMessage('');
  };

  // Update visitor
  const handleUpdate = async (id) => {
    try {
      const response = await fetch(
        `https://heritage-visitor-analytics.onrender.com/api/visitors/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, email, phone })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update visitor');
      }

      setMessage('Visitor updated successfully');
      setEditingVisitor(null);
      fetchVisitors();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Delete visitor
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this visitor?'
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `https://heritage-visitor-analytics.onrender.com/api/visitors/${id}`,
        {
          method: 'DELETE'
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete visitor');
      }

      setMessage('Visitor deleted successfully');
      fetchVisitors();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section className="visitor-section">
      <h2>Visitor Management</h2>

      {message && <p>{message}</p>}

      {editingVisitor && (
        <div className="visitor-form">
          <input
            type="text"
            placeholder="Visitor Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <button
            className="save-button"
            onClick={() => handleUpdate(editingVisitor)}
          >
            Save
          </button>

          <button
            className="cancel-button"
            onClick={() => setEditingVisitor(null)}
          >
            Cancel
          </button>
        </div>
      )}

      <table className="visitor-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {visitors.map((visitor) => (
            <tr key={visitor._id}>
              <td>{visitor.name}</td>
              <td>{visitor.email || '-'}</td>
              <td>{visitor.phone}</td>

              <td>
                <button
                  className="edit-button"
                  onClick={() => handleEdit(visitor)}
                >
                  Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() => handleDelete(visitor._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {visitors.length === 0 && (
            <tr>
              <td colSpan="4">No visitors found</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}

export default VisitorManagement;
