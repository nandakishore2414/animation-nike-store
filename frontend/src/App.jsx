import React, { useEffect, useState, memo } from 'react';
import axios from 'axios';
import HeroSection from './components/HeroSection';
import DetailsSection from './components/DetailsSection';
import PricingSection from './components/PricingSection';

const MemoDetailsSection = memo(DetailsSection);
const MemoPricingSection = memo(PricingSection);

function App() {
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    
    axios.get(`${apiUrl}/api/product`)
      .then(response => {
        setProduct(response.data);
      })
      .catch(err => {
        console.error('Error fetching product:', err);
        setError('Failed to load product details.');
      });
  }, []);

  if (error) {
    return <div style={{ height: '100dvh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#f87171' }}>{error}</div>;
  }

  return (
    <div className="App">
      <HeroSection product={product} />
      {product && <MemoDetailsSection product={product} />}
      {product && <MemoPricingSection product={product} />}
    </div>
  );
}

export default App;
