import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from 'framer-motion';

const frameCount = 240;
const currentFrame = index => `/images/herosection_webp/ezgif-frame-${index.toString().padStart(3, '0')}.webp`;

const HeroSection = ({ product }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [images, setImages] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize(); // set initial
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
    let scale;
    const isMobileViewport = window.innerWidth <= 768;

    if (isMobileViewport) {
      // Contain logic for shoe visibility, but scale it up to be large and immersive.
      scale = (canvas.width * 1.5) / img.width; 
    } else {
      // Desktop: cover
      scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    }

    const x = (canvas.width / 2) - (img.width / 2) * scale;
    const y = (canvas.height / 2) - (img.height / 2) * scale;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  const renderRequested = useRef(false);
  const lastDrawnIndex = useRef(-1);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const index = Math.min(Math.floor(latest) - 1, frameCount - 1);
    
    // Canvas optimization: avoid redraws when frame index unchanged
    if (index === lastDrawnIndex.current) return;
    
    const img = images[index];
    if (img && img.complete) {
      if (!renderRequested.current) {
        renderRequested.current = true;
        requestAnimationFrame(() => {
          const context = canvasRef.current?.getContext('2d');
          if (context && canvasRef.current) {
            drawImage(context, canvasRef.current, img);
            lastDrawnIndex.current = index;
          }
          renderRequested.current = false;
        });
      }
    }
  });

  // Initial draw and progressive load handler
  useEffect(() => {
    let firstImageDrawn = false;
    const criticalImages = [];
    const criticalFramesCount = 10;

    // Load first critical frames synchronously to memory
    for (let i = 1; i <= criticalFramesCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      
      if (i === 1) {
        img.onload = () => {
          if (!firstImageDrawn && canvasRef.current) {
            const canvas = canvasRef.current;
            const context = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            drawImage(context, canvas, img);
            firstImageDrawn = true;
          }
        };
      }
      criticalImages.push(img);
    }
    
    setImages(criticalImages);

    // Background progressive load of remaining frames
    // setTimeout yields to main thread so initial UI renders instantly
    setTimeout(() => {
      const allImages = [...criticalImages];
      for (let i = criticalFramesCount + 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        allImages.push(img);
      }
      setImages(allImages);
    }, 50);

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
  }, []);

  // Desktop translate transforms
  const t1YDesktop = useTransform(smoothProgress, [0, 0.25], [30, -30]);
  const t2YDesktop = useTransform(smoothProgress, [0.3, 0.6], [30, -30]);
  const t3YDesktop = useTransform(smoothProgress, [0.65, 0.95], [30, -30]);

  // Mobile translate transforms (reduced values for smoother effect on small screens)
  const t1YMobile = useTransform(smoothProgress, [0, 0.25], [15, -15]);
  const t2YMobile = useTransform(smoothProgress, [0.3, 0.6], [15, -15]);
  const t3YMobile = useTransform(smoothProgress, [0.65, 0.95], [15, -15]);

  // Text animation transforms based on smooth scroll
  const text1Opacity = useTransform(smoothProgress, [0, 0.05, 0.15, 0.25], [0, 1, 1, 0]);
  const text1Y = isMobile ? t1YMobile : t1YDesktop;

  const text2Opacity = useTransform(smoothProgress, [0.3, 0.4, 0.5, 0.6], [0, 1, 1, 0]);
  const text2Y = isMobile ? t2YMobile : t2YDesktop;

  const text3Opacity = useTransform(smoothProgress, [0.65, 0.75, 0.85, 0.95], [0, 1, 1, 0]);
  const text3Y = isMobile ? t3YMobile : t3YDesktop;

  return (
    <section ref={containerRef} style={{ height: '600svh', position: 'relative', backgroundColor: '#000' }}>
      {/* Sticky Container for the Canvas and Overlays */}
      <div style={{ 
        position: 'sticky', 
        top: 0, 
        height: '100svh', 
        minHeight: '100dvh',
        overflow: 'hidden', 
        width: '100%' 
      }}>
        
        {/* The Image Sequence Canvas */}
        <canvas 
          ref={canvasRef} 
          style={{ 
            position: 'absolute',
            inset: 0,
            width: '100%', 
            height: '100%', 
            display: 'block',
            // Render first frame instantly via CSS background
            backgroundImage: `url(${currentFrame(1)})`,
            backgroundPosition: 'center',
            backgroundSize: isMobile ? '150vw auto' : 'cover',
            backgroundRepeat: 'no-repeat'
          }} 
        />

        {/* Text Overlays Layer - Only render when product data is available */}
        {product && (
          <div className="hero-overlays">
              
            {/* Title / Intro */}
            <motion.div className="hero-text-block title-text" style={{ opacity: text1Opacity, y: text1Y }}>
              <h1 className="text-gradient" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: '1rem', fontWeight: 700 }}>
                {product.name}
              </h1>
              <p style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)', color: 'var(--text-secondary)' }}>
                {product.tagline}
              </p>
            </motion.div>

            {/* Feature 1 */}
            <motion.div className="hero-text-block feature-text" style={{ opacity: text2Opacity, y: text2Y }}>
              <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', color: '#fff' }}>
                {product.features[0].title}
              </h2>
              <p style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {product.features[0].description}
              </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div className="hero-text-block feature-text" style={{ opacity: text3Opacity, y: text3Y }}>
              <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', color: '#fff' }}>
                {product.features[1].title}
              </h2>
              <p style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {product.features[1].description}
              </p>
            </motion.div>

          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
