'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function Orders() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setError('');

      const response = await fetch(`${API_URL}/api/orders`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to load orders');
      }

      setItems(data.data || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  // IMPORTANT: do not use useEffect(load, [])
  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!confirm('Delete this order?')) return;

    try {
      const response = await fetch(
        `${API_URL}/api/orders/${id}`,
        {
          method: 'DELETE',
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to delete order');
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

      <h1 style={title}>Orders</h1>

      <p style={subtitle}>
        Real orders from MongoDB.
      </p>

      {error && <p style={err}>{error}</p>}

      {loading ? (
        <div style={empty}>
          Loading orders...
        </div>
      ) : (
        <div style={table}>
          {items.map((o) => (
            <div style={row} key={o._id}>
              <div>
                <b>{o.orderNumber}</b>

                <small style={small}>
                  {o.tableNo} • {o.items?.length || 0} item(s)
                </small>
              </div>

              <div style={price}>
                ₹{Number(o.total || 0).toFixed(2)}
              </div>

              <div style={status}>
                {o.status}
              </div>

              <button
                onClick={() => remove(o._id)}
                style={danger}
              >
                Delete
              </button>
            </div>
          ))}

          {!items.length && (
            <p style={empty}>
              No orders yet.
            </p>
          )}
        </div>
      )}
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

const title = {
  marginTop: 25,
  marginBottom: 5,
};

const subtitle = {
  color: '#666',
};

const table = {
  marginTop: 25,
  background: '#fff',
  borderRadius: 18,
  overflow: 'hidden',
  boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
};

const row = {
  display: 'grid',
  gridTemplateColumns: '2fr 1fr 1fr auto',
  gap: 15,
  padding: 17,
  borderBottom: '1px solid #eee',
  alignItems: 'center',
};

const small = {
  display: 'block',
  marginTop: 5,
  color: '#777',
  fontSize: 13,
};

const price = {
  fontWeight: 700,
};

const status = {
  fontWeight: 600,
};

const danger = {
  border: 0,
  borderRadius: 8,
  padding: '8px 12px',
  background: '#c62828',
  color: '#fff',
  cursor: 'pointer',
};

const err = {
  color: '#c62828',
  background: '#ffebee',
  padding: 12,
  borderRadius: 8,
};

const empty = {
  padding: 20,
  color: '#666',
};