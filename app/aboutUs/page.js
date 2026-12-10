'use client';

import Link from 'next/link';
import styles from './page.module.css';

export default function AboutUsSection() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', fontFamily: "'Inter', sans-serif" }}>
      
      {/* HERO / WELCOME BANNER */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <span style={{ backgroundColor: '#e2e8f0', color: '#334155', fontSize: '12px', fontWeight: '700', padding: '6px 14px', borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Welcome to Our Restaurant
        </span>
        <h1 style={{ fontSize: '36px', fontWeight: '800', color: '#1e293b', margin: '16px 0 12px 0' }}>
          Crafting Exceptional Culinary Experiences
        </h1>
        <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '650px', margin: '0 auto', lineHeight: '1.6' }}>
          We blend fresh ingredients, passionate cooking, and modern restaurant technology to deliver unforgettable dining moments—every single day.
        </p>
      </div>

      {/* CORE VALUES / FEATURES GRID */}
      <div className={styles.valuesGrid}>
        
        <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '28px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
          <div style={{ fontSize: '28px', marginBottom: '12px' }}>🥗</div>
          <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 8px 0' }}>Fresh Ingredients</h3>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Sourced daily from local organic farms to ensure peak flavor, nutrition, and quality in every dish.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '28px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
          <div style={{ fontSize: '28px', marginBottom: '12px' }}>👨‍🍳</div>
          <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 8px 0' }}>Master Chefs</h3>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Our team of expert culinary professionals brings global techniques and creative flavor pairings to your plate.
          </p>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '28px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
          <div style={{ fontSize: '28px', marginBottom: '12px' }}>⚡</div>
          <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 8px 0' }}>Fast & Seamless Service</h3>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
            Powered by our smart Foodpoint POS technology to keep orders accurate, prompt, and hot.
          </p>
        </div>

      </div>

      {/* REASON TO VISIT BANNER */}
      <div className={styles.visitBanner}>
        <div>
          <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', margin: '0 0 6px 0' }}>Ready to taste the difference?</h3>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>Explore our full menu or place a quick online order today.</p>
        </div>
        <Link className={styles.menuLink} href="/menu">
          View Menu
        </Link>
      </div>

    </div>
  );
}