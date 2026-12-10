'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function Staff() {
  const empty = {
    name: '',
    email: '',
    phone: '',
    role: 'Server',
    status: 'Active',
    avatar: '',
  };

  const [form, setForm] = useState(empty);
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setError('');

      const response = await fetch(
        `${API_URL}/api/staff`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Failed to load staff'
        );
      }

      setItems(data.data || []);
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch(
        `${API_URL}/api/staff`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Create staff failed'
        );
      }

      setForm(empty);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const remove = async (id) => {
    try {
      const response = await fetch(
        `${API_URL}/api/staff/${id}`,
        {
          method: 'DELETE',
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Delete failed'
        );
      }

      load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <main style={page}>
      <Link href="/dashboard" style={back}>
        ← Dashboard
      </Link>

      <h1>Staff Management</h1>

      <section style={layout}>
        <form onSubmit={submit} style={card}>
          <h2>Add Staff</h2>

          <input
            required
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            style={input}
          />

          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            style={input}
          />

          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value,
              })
            }
            style={input}
          />

          <input
            placeholder="Avatar URL"
            value={form.avatar}
            onChange={(e) =>
              setForm({
                ...form,
                avatar: e.target.value,
              })
            }
            style={input}
          />

          <select
            value={form.role}
            onChange={(e) =>
              setForm({
                ...form,
                role: e.target.value,
              })
            }
            style={input}
          >
            <option value="Manager">Manager</option>
            <option value="Chef">Chef</option>
            <option value="Server">Server</option>
            <option value="Cashier">Cashier</option>
            <option value="Other">Other</option>
          </select>

          {error && <p style={err}>{error}</p>}

          <button type="submit" style={button}>
            Add Staff
          </button>
        </form>

        <div style={card}>
          <h2>Current Staff</h2>

          {items.map((x) => (
            <div key={x._id} style={item}>
              <div>
                <b>{x.name}</b>

                <small style={small}>
                  {x.role} • {x.email} • {x.status}
                </small>
              </div>

              <button
                onClick={() => remove(x._id)}
                style={danger}
              >
                Delete
              </button>
            </div>
          ))}

          {!items.length && (
            <p>No staff members found.</p>
          )}
        </div>
      </section>
    </main>
  );
}

const page = {
  minHeight: '100vh',
  background: '#f7f7f7',
  padding: '45px 7%',
  fontFamily: 'Arial, sans-serif',
};

const back = {
  color: '#ad343e',
  textDecoration: 'none',
  fontWeight: 700,
};

const layout = {
  display: 'grid',
  gridTemplateColumns: 'minmax(300px, 380px) 1fr',
  gap: 20,
  marginTop: 25,
};

const card = {
  background: '#fff',
  padding: 25,
  borderRadius: 18,
};

const input = {
  display: 'block',
  width: '100%',
  boxSizing: 'border-box',
  padding: 11,
  margin: '10px 0',
  border: '1px solid #ddd',
  borderRadius: 9,
};

const button = {
  marginTop: 10,
  width: '100%',
  padding: 12,
  border: 0,
  borderRadius: 9,
  background: '#ad343e',
  color: '#fff',
  fontWeight: 700,
  cursor: 'pointer',
};

const item = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: 10,
  padding: '13px 0',
  borderBottom: '1px solid #eee',
};

const small = {
  display: 'block',
  marginTop: 5,
  color: '#777',
  fontSize: 13,
};

const danger = {
  border: 0,
  borderRadius: 8,
  padding: '7px 10px',
  background: '#c62828',
  color: '#fff',
  cursor: 'pointer',
};

const err = {
  color: '#c62828',
  background: '#ffebee',
  padding: 10,
  borderRadius: 8,
};