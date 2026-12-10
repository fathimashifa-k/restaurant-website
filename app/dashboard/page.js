'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function Dashboard() {
  const [summary, setSummary] = useState({
    totalMenus: 0,
    totalOrders: 0,
    totalReservations: 0,
    activeStaff: 0,
    totalRevenue: 0,
  });

  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError('');

      const [dashboardResponse, ordersResponse, reservationsResponse] =
        await Promise.all([
          fetch(`${API_URL}/api/dashboard`),
          fetch(`${API_URL}/api/orders`),
          fetch(`${API_URL}/api/reservations`),
        ]);

      const dashboardData = await dashboardResponse.json();
      const ordersData = await ordersResponse.json();
      const reservationsData = await reservationsResponse.json();

      if (!dashboardResponse.ok || !dashboardData.success) {
        throw new Error(
          dashboardData.message || 'Failed to load dashboard'
        );
      }

      setSummary(
        dashboardData.data || {
          totalMenus: 0,
          totalOrders: 0,
          totalReservations: 0,
          activeStaff: 0,
          totalRevenue: 0,
        }
      );

      if (ordersResponse.ok && ordersData.success) {
        setOrders((ordersData.data || []).slice(0, 6));
      }

      if (reservationsResponse.ok && reservationsData.success) {
        setReservations(
          (reservationsData.data || []).slice(0, 6)
        );
      }
    } catch (e) {
      setError(e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={page}>

      {/* SIDEBAR */}
      <aside style={sidebar}>

        <div style={logoArea}>
          <div style={logoCircle}>🍴</div>

          <div>
            <h2 style={logo}>FoodPoint</h2>
            <p style={logoSub}>Restaurant Admin</p>
          </div>
        </div>

        <div style={menuLabel}>MAIN MENU</div>

        <Link href="/dashboard" style={activeMenu}>
          <span>▦</span>
          Overview
        </Link>

        <Link href="/dashboard/orders" style={menuItem}>
          <span>🧾</span>
          Orders
        </Link>

        <Link href="/dashboard/menu" style={menuItem}>
          <span>🍕</span>
          Menu Management
        </Link>

        <Link
          href="/dashboard/reservations"
          style={menuItem}
        >
          <span>📅</span>
          Reservations
        </Link>

        <Link href="/dashboard/offers" style={menuItem}>
          <span>🏷️</span>
          Offers & Discounts
        </Link>

        <Link href="/dashboard/staff" style={menuItem}>
          <span>👥</span>
          Staff Management
        </Link>

        <div style={sidebarBottom}>

          <Link href="/" style={backWebsite}>
            ← Back to Website
          </Link>

        </div>

      </aside>


      {/* MAIN CONTENT */}
      <section style={content}>

        {/* TOP BAR */}
        <header style={topbar}>

          <div>
            <h1 style={welcome}>
              Dashboard
            </h1>

            <p style={welcomeSub}>
              Welcome back! Here's what's happening today.
            </p>
          </div>

          <div style={topActions}>

            <button
              onClick={loadDashboard}
              style={refreshButton}
            >
              ↻ Refresh
            </button>

            <div style={adminProfile}>
              <div style={avatar}>
                A
              </div>

              <div>
                <strong>Admin</strong>
                <span style={adminRole}>
                  Administrator
                </span>
              </div>
            </div>

          </div>

        </header>


        {error && (
          <div style={errorBox}>
            ⚠️ {error}
          </div>
        )}


        {/* STATISTICS */}
        <div style={statsGrid}>

          <StatCard
            icon="🍽️"
            title="Total Menu Items"
            value={summary.totalMenus}
            change="Menu items"
            link="/dashboard/menu"
          />

          <StatCard
            icon="🧾"
            title="Total Orders"
            value={summary.totalOrders}
            change="All orders"
            link="/dashboard/orders"
          />

          <StatCard
            icon="📅"
            title="Reservations"
            value={summary.totalReservations}
            change="Table bookings"
            link="/dashboard/reservations"
          />

          <StatCard
            icon="👨‍🍳"
            title="Active Staff"
            value={summary.activeStaff}
            change="Currently active"
            link="/dashboard/staff"
          />

        </div>


        {/* REVENUE CARD */}
        <div style={revenueCard}>

          <div>

            <p style={revenueLabel}>
              TOTAL REVENUE
            </p>

            <h2 style={revenueValue}>
              ₹{Number(
                summary.totalRevenue || 0
              ).toFixed(2)}
            </h2>

            <p style={revenueText}>
              Revenue from all recorded orders
            </p>

          </div>

          <div style={revenueIcon}>
            ₹
          </div>

        </div>


        {/* QUICK ACTIONS */}
        <div style={sectionHeader}>

          <div>
            <h2 style={sectionTitle}>
              Quick Actions
            </h2>

            <p style={sectionSub}>
              Frequently used restaurant management tools
            </p>
          </div>

        </div>

        <div style={quickGrid}>

          <QuickAction
            icon="🍕"
            title="Manage Menu"
            text="Add, edit or remove food items"
            href="/dashboard/menu"
          />

          <QuickAction
            icon="🧾"
            title="View Orders"
            text="Check and manage customer orders"
            href="/dashboard/orders"
          />

          <QuickAction
            icon="📅"
            title="Reservations"
            text="Manage table reservations"
            href="/dashboard/reservations"
          />

          <QuickAction
            icon="🏷️"
            title="Manage Offers"
            text="Create restaurant discounts"
            href="/dashboard/offers"
          />

        </div>


        {/* DATA SECTION */}
        <div style={dataGrid}>

          {/* ORDERS */}
          <div style={dataCard}>

            <div style={dataHeader}>

              <div>
                <h2 style={dataTitle}>
                  Recent Orders
                </h2>

                <p style={dataSub}>
                  Latest customer orders
                </p>
              </div>

              <Link
                href="/dashboard/orders"
                style={viewAll}
              >
                View All →
              </Link>

            </div>


            {loading ? (
              <div style={empty}>
                Loading orders...
              </div>
            ) : orders.length === 0 ? (
              <div style={empty}>
                <div style={emptyIcon}>🧾</div>
                No orders yet
              </div>
            ) : (

              <div>

                {orders.map((order) => (

                  <div
                    key={order._id}
                    style={dataRow}
                  >

                    <div style={orderIcon}>
                      🧾
                    </div>

                    <div style={rowInfo}>

                      <strong>
                        {order.orderNumber}
                      </strong>

                      <span>
                        {order.tableNo || 'Takeaway'}
                      </span>

                    </div>

                    <div style={rowRight}>

                      <strong>
                        ₹{Number(
                          order.total || 0
                        ).toFixed(2)}
                      </strong>

                      <span style={badge}>
                        {order.status}
                      </span>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>


          {/* RESERVATIONS */}
          <div style={dataCard}>

            <div style={dataHeader}>

              <div>
                <h2 style={dataTitle}>
                  Recent Reservations
                </h2>

                <p style={dataSub}>
                  Latest table bookings
                </p>
              </div>

              <Link
                href="/dashboard/reservations"
                style={viewAll}
              >
                View All →
              </Link>

            </div>


            {loading ? (
              <div style={empty}>
                Loading reservations...
              </div>
            ) : reservations.length === 0 ? (
              <div style={empty}>
                <div style={emptyIcon}>📅</div>
                No reservations yet
              </div>
            ) : (

              <div>

                {reservations.map((reservation) => (

                  <div
                    key={reservation._id}
                    style={dataRow}
                  >

                    <div style={reservationIcon}>
                      📅
                    </div>

                    <div style={rowInfo}>

                      <strong>
                        {reservation.customerName}
                      </strong>

                      <span>
                        {reservation.time}
                      </span>

                    </div>

                    <div style={rowRight}>

                      <strong>
                        {reservation.guests} guests
                      </strong>

                      <span style={badge}>
                        {reservation.status}
                      </span>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>


        <footer style={footer}>
          © {new Date().getFullYear()} FoodPoint Restaurant
          Management System
        </footer>

      </section>

    </main>
  );
}


/* ================================
   STAT CARD
================================ */

function StatCard({
  icon,
  title,
  value,
  change,
  link,
}) {
  return (
    <Link
      href={link}
      style={statCard}
    >

      <div style={statIcon}>
        {icon}
      </div>

      <div style={statInfo}>

        <p style={statTitle}>
          {title}
        </p>

        <h2 style={statValue}>
          {value}
        </h2>

        <span style={statChange}>
          {change}
        </span>

      </div>

    </Link>
  );
}


/* ================================
   QUICK ACTION
================================ */

function QuickAction({
  icon,
  title,
  text,
  href,
}) {
  return (
    <Link
      href={href}
      style={quickCard}
    >

      <div style={quickIcon}>
        {icon}
      </div>

      <div>
        <h3 style={quickTitle}>
          {title}
        </h3>

        <p style={quickText}>
          {text}
        </p>
      </div>

      <span style={arrow}>
        →
      </span>

    </Link>
  );
}


/* ================================
   PAGE
================================ */

const page = {
  minHeight: '100vh',
  background: '#f5f6f8',
  display: 'flex',
  fontFamily: 'Arial, sans-serif',
  color: '#202124',
};


/* ================================
   SIDEBAR
================================ */

const sidebar = {
  width: 250,
  minHeight: '100vh',
  background: '#1f2937',
  color: '#fff',
  padding: '28px 18px',
  position: 'fixed',
  left: 0,
  top: 0,
  bottom: 0,
  display: 'flex',
  flexDirection: 'column',
};

const logoArea = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '0 10px 30px',
  borderBottom: '1px solid rgba(255,255,255,0.1)',
};

const logoCircle = {
  width: 44,
  height: 44,
  borderRadius: 12,
  background: '#ad343e',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 22,
};

const logo = {
  margin: 0,
  fontSize: 20,
};

const logoSub = {
  margin: '3px 0 0',
  color: '#9ca3af',
  fontSize: 11,
};

const menuLabel = {
  fontSize: 10,
  color: '#9ca3af',
  fontWeight: 700,
  letterSpacing: 1,
  margin: '28px 12px 10px',
};

const menuItem = {
  display: 'flex',
  alignItems: 'center',
  gap: 13,
  padding: '13px 14px',
  borderRadius: 10,
  color: '#d1d5db',
  textDecoration: 'none',
  fontSize: 14,
  fontWeight: 600,
  marginBottom: 5,
};

const activeMenu = {
  ...menuItem,
  background: '#ad343e',
  color: '#fff',
};

const sidebarBottom = {
  marginTop: 'auto',
  borderTop: '1px solid rgba(255,255,255,0.1)',
  paddingTop: 18,
};

const backWebsite = {
  color: '#d1d5db',
  textDecoration: 'none',
  fontSize: 13,
};


/* ================================
   CONTENT
================================ */

const content = {
  marginLeft: 250,
  width: 'calc(100% - 250px)',
  padding: '35px 42px',
};

const topbar = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 30,
};

const welcome = {
  margin: 0,
  fontSize: 30,
  fontWeight: 800,
};

const welcomeSub = {
  margin: '7px 0 0',
  color: '#7b8190',
  fontSize: 14,
};

const topActions = {
  display: 'flex',
  alignItems: 'center',
  gap: 18,
};

const refreshButton = {
  border: '1px solid #ddd',
  background: '#fff',
  padding: '10px 16px',
  borderRadius: 9,
  cursor: 'pointer',
  fontWeight: 600,
};

const adminProfile = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
};

const avatar = {
  width: 40,
  height: 40,
  borderRadius: '50%',
  background: '#ad343e',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 800,
};

const adminRole = {
  display: 'block',
  color: '#888',
  fontSize: 11,
  marginTop: 2,
};


/* ================================
   ERROR
================================ */

const errorBox = {
  background: '#fff0f0',
  color: '#c62828',
  padding: 13,
  borderRadius: 10,
  marginBottom: 20,
};


/* ================================
   STATISTICS
================================ */

const statsGrid = {
  display: 'grid',
  gridTemplateColumns:
    'repeat(4, minmax(0, 1fr))',
  gap: 18,
};

const statCard = {
  background: '#fff',
  borderRadius: 14,
  padding: 22,
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  textDecoration: 'none',
  color: '#222',
  boxShadow: '0 3px 15px rgba(0,0,0,0.04)',
};

const statIcon = {
  width: 52,
  height: 52,
  borderRadius: 12,
  background: '#fcebed',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 24,
};

const statInfo = {
  minWidth: 0,
};

const statTitle = {
  margin: 0,
  color: '#777',
  fontSize: 12,
  fontWeight: 600,
};

const statValue = {
  margin: '5px 0',
  fontSize: 27,
};

const statChange = {
  color: '#888',
  fontSize: 11,
};


/* ================================
   REVENUE
================================ */

const revenueCard = {
  marginTop: 18,
  background: '#ad343e',
  borderRadius: 15,
  padding: '23px 28px',
  color: '#fff',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const revenueLabel = {
  margin: 0,
  fontSize: 11,
  letterSpacing: 1,
  opacity: 0.8,
  fontWeight: 700,
};

const revenueValue = {
  margin: '7px 0',
  fontSize: 30,
};

const revenueText = {
  margin: 0,
  fontSize: 12,
  opacity: 0.8,
};

const revenueIcon = {
  width: 58,
  height: 58,
  borderRadius: 14,
  background: 'rgba(255,255,255,0.15)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 28,
  fontWeight: 800,
};


/* ================================
   QUICK ACTIONS
================================ */

const sectionHeader = {
  marginTop: 32,
};

const sectionTitle = {
  margin: 0,
  fontSize: 20,
};

const sectionSub = {
  margin: '5px 0 15px',
  color: '#888',
  fontSize: 13,
};

const quickGrid = {
  display: 'grid',
  gridTemplateColumns:
    'repeat(4, minmax(0, 1fr))',
  gap: 15,
};

const quickCard = {
  background: '#fff',
  borderRadius: 13,
  padding: 17,
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  textDecoration: 'none',
  color: '#222',
  boxShadow: '0 3px 12px rgba(0,0,0,0.035)',
};

const quickIcon = {
  width: 42,
  height: 42,
  borderRadius: 10,
  background: '#fcebed',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 20,
};

const quickTitle = {
  margin: 0,
  fontSize: 14,
};

const quickText = {
  margin: '4px 0 0',
  color: '#888',
  fontSize: 11,
};

const arrow = {
  marginLeft: 'auto',
  color: '#ad343e',
  fontWeight: 800,
};


/* ================================
   DATA CARDS
================================ */

const dataGrid = {
  display: 'grid',
  gridTemplateColumns:
    'repeat(2, minmax(0, 1fr))',
  gap: 20,
  marginTop: 25,
};

const dataCard = {
  background: '#fff',
  borderRadius: 15,
  padding: 22,
  boxShadow: '0 3px 15px rgba(0,0,0,0.04)',
};

const dataHeader = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: 10,
};

const dataTitle = {
  margin: 0,
  fontSize: 18,
};

const dataSub = {
  margin: '5px 0 0',
  color: '#888',
  fontSize: 12,
};

const viewAll = {
  color: '#ad343e',
  textDecoration: 'none',
  fontWeight: 700,
  fontSize: 12,
};

const dataRow = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '14px 0',
  borderBottom: '1px solid #eee',
};

const orderIcon = {
  width: 38,
  height: 38,
  borderRadius: 9,
  background: '#fff4e5',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const reservationIcon = {
  width: 38,
  height: 38,
  borderRadius: 9,
  background: '#edf3ff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const rowInfo = {
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
  flex: 1,
};

const rowRight = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: 5,
  fontSize: 12,
};

const badge = {
  background: '#fcebed',
  color: '#ad343e',
  borderRadius: 20,
  padding: '4px 8px',
  fontSize: 10,
  fontWeight: 700,
};

const empty = {
  textAlign: 'center',
  padding: '35px 10px',
  color: '#888',
  fontSize: 13,
};

const emptyIcon = {
  fontSize: 30,
  marginBottom: 8,
};


/* ================================
   FOOTER
================================ */

const footer = {
  textAlign: 'center',
  color: '#999',
  fontSize: 11,
  padding: '30px 0 10px',
};