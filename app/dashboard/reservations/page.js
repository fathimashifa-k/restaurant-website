'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function Reservations() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setError('');

      const response = await fetch(
        `${API_URL}/api/reservations`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Failed to load reservations'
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

  const update = async (id, status) => {
    try {
      const response = await fetch(
        `${API_URL}/api/reservations/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Update failed'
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

      <h1>Table Reservations</h1>

      {error && <p style={err}>{error}</p>}

      <div style={card}>
        {items.map((x) => (
          <div key={x._id} style={row}>
            <div>
              <b>{x.customerName}</b>

              <small style={small}>
                {x.date?.slice(0, 10)} • {x.time} •{' '}
                {x.guests} guest(s)
              </small>
            </div>

            <span style={status}>
              {x.status}
            </span>

            <select
              value={x.status}
              onChange={(e) =>
                update(x._id, e.target.value)
              }
              style={select}
            >
              <option value="Pending">
                Pending
              </option>

              <option value="Confirmed">
                Confirmed
              </option>

              <option value="Completed">
                Completed
              </option>

              <option value="Cancelled">
                Cancelled
              </option>
            </select>
          </div>
        ))}

        {!items.length && (
          <p>No reservations yet.</p>
        )}
      </div>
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

const card = {
  background: '#fff',
  borderRadius: 18,
  padding: 20,
  marginTop: 25,
};

const row = {
  display: 'grid',
  gridTemplateColumns: '2fr 1fr 180px',
  gap: 15,
  padding: 15,
  borderBottom: '1px solid #eee',
  alignItems: 'center',
};

const small = {
  display: 'block',
  marginTop: 5,
  color: '#777',
  fontSize: 13,
};

const status = {
  fontWeight: 600,
};

const select = {
  padding: 9,
  border: '1px solid #ddd',
  borderRadius: 8,
};

const err = {
  color: '#c62828',
  background: '#ffebee',
  padding: 10,
  borderRadius: 8,
};