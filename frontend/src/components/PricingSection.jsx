import React from 'react';
import { motion } from 'framer-motion';

const PricingSection = ({ product }) => {
  if (!product) return null;

  return (
    <section style={{ padding: '15vh 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{
          backgroundColor: '#111',
          padding: '4rem',
          borderRadius: '24px',
          maxWidth: '800px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
        }}
      >
        <h2 style={{ fontSize: '2rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>{product.name}</h2>
        <div style={{ fontSize: '4.5rem', fontWeight: '700', marginBottom: '3rem' }}>
          ${product.price}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', textAlign: 'left', flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <h4 style={{ color: '#4ade80', marginBottom: '1rem', fontSize: '1.2rem' }}>Pros</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {product.pros.map((pro, i) => (
                <li key={i} style={{ marginBottom: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'flex-start' }}>
                  <span style={{ color: '#4ade80', marginRight: '0.5rem' }}>+</span> {pro}
                </li>
              ))}
            </ul>
          </div>
          
          <div style={{ flex: '1', minWidth: '200px' }}>
            <h4 style={{ color: '#f87171', marginBottom: '1rem', fontSize: '1.2rem' }}>Cons</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {product.cons.map((con, i) => (
                <li key={i} style={{ marginBottom: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'flex-start' }}>
                  <span style={{ color: '#f87171', marginRight: '0.5rem' }}>-</span> {con}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #333', textAlign: 'left' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
            <strong style={{ color: 'var(--text-primary)' }}>Note:</strong> {product.note}
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default PricingSection;
