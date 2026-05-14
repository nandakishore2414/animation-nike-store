import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from 'framer-motion';

const frameCount = 240;
const currentFrame = index => `/images/herosection/ezgif-frame-${index.toString().padStart(3, '0')}.png`;

const HeroSection = ({ product }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [images, setImages] = useState([]);

  // Preload images for smooth animation
  useEffect(() => {
    const loadedImages = [];
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Apply spring for a silky smooth scroll interpolation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001
  });

  // Map smooth scroll progress to frame index (1 to 240)
  const frameIndex = useTransform(smoothProgress, [0, 1], [1, frameCount]);

  // Function to draw the image covering the canvas
  const drawImage = (context, canvas, img) => {
    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width / 2) - (img.width / 2) * scale;
    const y = (canvas.height / 2) - (img.height / 2) * scale;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (images.length === frameCount) {
      const context = canvasRef.current?.getContext('2d');
      if (!context) return;
      const index = Math.min(Math.floor(latest) - 1, frameCount - 1);
      const img = images[index];
      if (img && img.complete) {
        drawImage(context, canvasRef.current, img);
      }
    }
  });

  // Initial draw and resize handler
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // Draw the first frame if loaded
        if (images.length > 0 && images[0].complete) {
          const context = canvas.getContext('2d');
          drawImage(context, canvas, images[0]);
        }
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    
    // Attempt an initial draw shortly after load in case image completes quickly
    setTimeout(handleResize, 100);

    return () => window.removeEventListener('resize', handleResize);
  }, [images]);

  if (!product) return null;

  // Text animation transforms based on smooth scroll
  // Text 1 fades in from 0-0.1, stays till 0.2, fades out 0.2-0.3
  const text1Opacity = useTransform(smoothProgress, [0, 0.05, 0.15, 0.25], [0, 1, 1, 0]);
  const text1Y = useTransform(smoothProgress, [0, 0.25], [30, -30]);

  // Text 2 fades in from 0.3-0.4, stays till 0.5, fades out 0.5-0.6
  const text2Opacity = useTransform(smoothProgress, [0.3, 0.4, 0.5, 0.6], [0, 1, 1, 0]);
  const text2Y = useTransform(smoothProgress, [0.3, 0.6], [30, -30]);

  // Text 3 fades in from 0.65-0.75, stays till 0.85, fades out 0.85-0.95
  const text3Opacity = useTransform(smoothProgress, [0.65, 0.75, 0.85, 0.95], [0, 1, 1, 0]);
  const text3Y = useTransform(smoothProgress, [0.65, 0.95], [30, -30]);

  return (
    <section ref={containerRef} style={{ height: '600vh', position: 'relative', backgroundColor: '#000' }}>
      {/* Sticky Container for the Canvas and Overlays */}
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>
        
        {/* The Image Sequence Canvas */}
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />

        {/* Text Overlays Layer */}
        <div style={{ 
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
          display: 'flex', flexDirection: 'column', justifyContent: 'center', 
          alignItems: 'center', pointerEvents: 'none', padding: '2rem'
        }}>
            
          {/* Title / Intro */}
          <motion.div style={{ opacity: text1Opacity, y: text1Y, position: 'absolute', textAlign: 'center' }}>
            <h1 className="text-gradient" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: '1rem', fontWeight: 700 }}>
              {product.name}
            </h1>
            <p style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)', color: 'var(--text-secondary)' }}>
              {product.tagline}
            </p>
          </motion.div>

          {/* Feature 1 */}
          <motion.div style={{ opacity: text2Opacity, y: text2Y, position: 'absolute', textAlign: 'center', maxWidth: '800px' }}>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', color: '#fff' }}>
              {product.features[0].title}
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {product.features[0].description}
            </p>
          </motion.div>

          {/* Feature 2 */}
          <motion.div style={{ opacity: text3Opacity, y: text3Y, position: 'absolute', textAlign: 'center', maxWidth: '800px' }}>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', color: '#fff' }}>
              {product.features[1].title}
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {product.features[1].description}
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
