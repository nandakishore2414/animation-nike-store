import React, { useEffect, useState } from 'react';
import axios from 'axios';
import HeroSection from './components/HeroSection';
import DetailsSection from './components/DetailsSection';
import PricingSection from './components/PricingSection';

function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    
    axios.get(`${apiUrl}/api/product`)
      .then(response => {
        setProduct(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching product:', err);
        setError('Failed to load product details.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Loading...</div>;
  }

  if (error) {
    return <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#f87171' }}>{error}</div>;
  }

  return (
    <div className="App">
      <HeroSection product={product} />
      <DetailsSection product={product} />
      <PricingSection product={product} />
    </div>
  );
}

export default App;
