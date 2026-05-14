import React from 'react';
import { motion } from 'framer-motion';

const FeatureBlock = ({ title, description, image, isReversed }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: isReversed ? 'row-reverse' : 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      margin: '15vh auto',
      maxWidth: '1200px',
      gap: '4rem',
      padding: '0 2rem'
    }}>
      <motion.div 
        style={{ flex: 1 }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-150px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <h3 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem', color: 'var(--text-primary)', fontWeight: '600' }}>{title}</h3>
        <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--text-secondary)', lineHeight: 1.8 }}>{description}</p>
      </motion.div>
      <motion.div 
        style={{ flex: 1, borderRadius: '24px', overflow: 'hidden' }}
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: false, margin: "-150px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {image && <img src={image} alt={title} style={{ width: '100%', height: 'auto', display: 'block', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))' }} />}
      </motion.div>
    </div>
  );
};

const DetailsSection = ({ product }) => {
  if (!product) return null;

  const images = [
    "/images/shoe_cushioning_new.png",
    "/images/shoe_upper_new.png",
    "/images/shoe_hero.png",
    "/images/shoe_design.png" // New dedicated image for Design & Aesthetic
  ];

  return (
    <section style={{ padding: '15vh 0', backgroundColor: '#050505' }}>
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: 'center', marginBottom: '15vh', padding: '0 2rem' }}
      >
        <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '2rem', fontWeight: '700' }}>Engineered for Comfort.</h2>
        <p style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.8 }}>
          {product.description}
        </p>
      </motion.div>

      {/* Render first 4 features as large blocks */}
      {product.features.slice(0, 4).map((feat, idx) => (
        <FeatureBlock 
          key={idx}
          title={feat.title} 
          description={feat.description} 
          image={images[idx]}
          isReversed={idx % 2 !== 0}
        />
      ))}

      <div style={{ maxWidth: '1200px', margin: '20vh auto 10vh', padding: '0 2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
        {product.features.slice(4).map((feat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ backgroundColor: '#111', padding: '3rem', borderRadius: '24px', border: '1px solid #222' }}
          >
            <h4 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>{feat.title}</h4>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '1.1rem' }}>{feat.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default DetailsSection;
