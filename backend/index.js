const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const productData = {
  id: 'air-max-270-react-se',
  name: 'Nike Air Max 270 React SE',
  tagline: 'Lightweight Lifestyle Sneakers',
  price: 170.00,
  description: 'Combining Nike’s plush React foam cushioning with the large 270 Max Air unit for all-day comfort. Featuring a modern aesthetic with no-sew, breathable, and synthetic materials, it offers a stylish and durable fit suitable for casual use.',
  features: [
    { title: 'Hybrid Cushioning', description: 'Combines the plush, responsive feel of React foam in the forefoot with the signature bouncy 270 Max Air unit in the heel for unparalleled energy return.' },
    { title: 'Upper Construction', description: 'Features lightweight, no-sew, synthetic materials and breathable mesh for a clean look. Some iterations incorporate transparent panels for creative sock styling.' },
    { title: 'All-Day Comfort', description: 'Highly regarded as an excellent everyday sneaker, perfect for standing or walking for long periods thanks to the smooth ride provided by the hybrid foam and air unit.' },
    { title: 'Design & Aesthetic', description: 'Known for its modern, chunky aesthetic that pairs perfectly with various streetwear outfits. Often features an industrial-style lacing system and vibrant culture-led colorways.' },
    { title: 'Collar & Tongue', description: 'Low-cut, padded collar for a sleek, comfortable fit around the ankle.' },
    { title: 'Traction & Durability', description: 'Full-length heel-to-toe rubber coverage on the outsole provides added grip and durability for everyday urban environments.' }
  ],
  pros: ['High comfort levels for long periods', 'Lightweight construction', 'Modern, vibrant color options', 'True to size fit'],
  cons: ['Not ideal for intense sports or running', 'Some versions may have a "stiff" upper', 'Material can be difficult to clean if stained'],
  details: [
    { title: 'Heel Pull Tab', description: 'Allows for easy on and off.' },
    { title: 'Bar Tack Stitching', description: 'Provides added durability near the laces.' },
    { title: 'Sizing', description: 'Generally fits true to size, offering a snug and secure lockdown.' },
    { title: 'Use Case', description: 'Best suited for casual lifestyle wear, streetwear styling, and everyday comfort.' }
  ],
  note: 'The "SE" (Special Edition) generally indicates unique colorways or material variations compared to the standard Air Max 270 React.'
};

app.get('/api/product', (req, res) => {
  res.json(productData);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
