'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function MenuManagement() {
  const empty = {
    name: '',
    description: '',
    price: '',
    category: 'Main courses',
    image: '',
    isBestseller: false,
  };

  const [form, setForm] = useState(empty);
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setError('');

      const response = await fetch(`${API_URL}/api/foods`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Failed to load menu'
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
        `${API_URL}/api/foods`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...form,
            price: Number(form.price),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Create failed'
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
        `${API_URL}/api/foods/${id}`,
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

      <h1>Menu Management</h1>

      <section style={layout}>
        <form onSubmit={submit} style={card}>
          <h2>Add Food</h2>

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
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
            style={input}
          />

          <input
            required
            type="number"
            min="0"
            placeholder="Price"
            value={form.price}
            onChange={(e) =>
              setForm({
                ...form,
                price: e.target.value,
              })
            }
            style={input}
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value,
              })
            }
            style={input}
          />

          <input
            placeholder="Image URL"
            value={form.image}
            onChange={(e) =>
              setForm({
                ...form,
                image: e.target.value,
              })
            }
            style={input}
          />

          <label style={checkLabel}>
            <input
              type="checkbox"
              checked={form.isBestseller}
              onChange={(e) =>
                setForm({
                  ...form,
                  isBestseller: e.target.checked,
                })
              }
            />

            Bestseller
          </label>

          {error && <p style={err}>{error}</p>}

          <button type="submit" style={button}>
            Add Food
          </button>
        </form>

        <div style={card}>
          <h2>Current Menu</h2>

          {items.map((x) => (
            <div key={x._id} style={item}>
              <div>
                <b>{x.name}</b>

                <small style={small}>
                  {x.category} • ₹{x.price}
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
            <p>No food items found.</p>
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

const checkLabel = {
  display: 'flex',
  gap: 8,
  alignItems: 'center',
  marginTop: 12,
};

const button = {
  marginTop: 15,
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