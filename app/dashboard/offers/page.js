'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function Offers() {
  const empty = {
    title: '',
    code: '',
    description: '',
    discountType: 'percentage',
    discountValue: 10,
    isActive: true,
  };

  const [form, setForm] = useState(empty);
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setError('');

      const response = await fetch(
        `${API_URL}/api/offers`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Failed to load offers'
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
        `${API_URL}/api/offers`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...form,
            discountValue: Number(
              form.discountValue
            ),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Create offer failed'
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
        `${API_URL}/api/offers/${id}`,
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

      <h1>Offers & Discounts</h1>

      <section style={layout}>
        <form onSubmit={submit} style={card}>
          <h2>Create Offer</h2>

          <input
            required
            placeholder="Title"
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
            style={input}
          />

          <input
            required
            placeholder="Code"
            value={form.code}
            onChange={(e) =>
              setForm({
                ...form,
                code: e.target.value,
              })
            }
            style={input}
          />

          <input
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
            type="number"
            min="0"
            required
            placeholder="Discount value"
            value={form.discountValue}
            onChange={(e) =>
              setForm({
                ...form,
                discountValue: e.target.value,
              })
            }
            style={input}
          />

          <select
            value={form.discountType}
            onChange={(e) =>
              setForm({
                ...form,
                discountType: e.target.value,
              })
            }
            style={input}
          >
            <option value="percentage">
              Percentage
            </option>

            <option value="fixed">
              Fixed Amount
            </option>
          </select>

          {error && <p style={err}>{error}</p>}

          <button type="submit" style={button}>
            Create Offer
          </button>
        </form>

        <div style={card}>
          <h2>Current Offers</h2>

          {items.map((x) => (
            <div key={x._id} style={item}>
              <div>
                <b>{x.title}</b>

                <small style={small}>
                  {x.code} • {x.discountValue}
                  {x.discountType === 'percentage'
                    ? '%'
                    : ' ₹'}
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
            <p>No offers found.</p>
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