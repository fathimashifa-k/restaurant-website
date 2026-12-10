import Link from 'next/link';

const nav = { textDecoration: 'none', color: '#333' };
const btn = { padding: '11px 22px', borderRadius: '25px', border: '1.5px solid #2c2c2c', background: '#fff', cursor: 'pointer', fontWeight: '700', fontSize: '14px' };

export default function HomePage() {
  return (
    <div style={{ background: '#fff', minHeight: '100vh', color: '#2c2c2c', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ background: '#474747', color: '#fff', padding: '10px 8%', display: 'flex', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap', fontSize: 13 }}>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}><span>📞 (414) 857 - 0107</span><span>✉️ yummy@bistrobliss.com</span></div>
        <div>Instagram &nbsp; Facebook &nbsp; GitHub</div>
      </div>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 8%', gap: 20, flexWrap: 'wrap' }}>
        <Link href="/" style={{ textDecoration: 'none', color: '#182226' }}><h2 style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', margin: 0 }}>🍜 Bistro Bliss</h2></Link>
        <div style={{ display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap', fontWeight: 600 }}>
          <Link href="/" style={{ ...nav, background: '#dbdfd0', padding: '8px 18px', borderRadius: 20 }}>Home</Link>
          <Link href="/aboutUs" style={nav}>About</Link>
          <Link href="/menu" style={nav}>Menu</Link>
          <Link href="/contact" style={nav}>Contact</Link>
          <Link href="/account" style={nav}>Account</Link>
        </div>
        <Link href="/reservation" style={{ ...nav, ...btn }}>Book A Table</Link>
      </nav>
      <section style={{ textAlign: 'center', padding: '120px 20px 140px', backgroundImage: "url('https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2000&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,.45)' }} />
        <div style={{ position: 'relative' }}>
          <h1 style={{ fontSize: 'clamp(3rem,7vw,4.8rem)', fontFamily: 'Georgia, serif', marginBottom: 20, fontWeight: 400, color: '#182226' }}>Best food for<br />your taste</h1>
          <p style={{ color: '#414536', maxWidth: 520, margin: '0 auto 35px', lineHeight: 1.6 }}>Discover delectable cuisine and unforgettable moments in our welcoming culinary haven.</p>
          <div style={{ display: 'flex', gap: 15, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/reservation" style={{ ...btn, background: '#ad343e', color: '#fff', border: 'none', padding: '14px 32px' }}>Book A Table</Link>
            <Link href="/menu" style={{ ...btn, padding: '14px 32px' }}>Explore Menu</Link>
          </div>
        </div>
      </section>
      <section style={{ background: '#f9f6f0', padding: '60px 8%', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '2.5rem', fontWeight: 400, color: '#182226', margin: '0 0 12px' }}>Browse Our Menu</h2>
        <p style={{ color: '#666', marginBottom: 25 }}>Fresh meals, simple ordering and a smooth checkout experience.</p>
        <Link href="/menu" style={{ ...btn, display: 'inline-block', background: '#ad343e', color: '#fff', border: 'none' }}>View Menu</Link>
      </section>
    </div>
  );
}
