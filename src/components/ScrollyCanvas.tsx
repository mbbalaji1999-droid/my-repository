"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Overlay } from "./Overlay";

const FRAME_COUNT = 120; // 000 to 119

export function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Track continuous scroll progress 0 to 1 across the 500vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map progress to an integer frame index
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1], {
    clamp: true,
  });

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // 1. Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    const basePath = process.env.NODE_ENV === 'production' ? '/portfoliofww' : '';
    
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new window.Image();
      // Format 000, 001, etc.
      const frameStr = i.toString().padStart(3, "0");
      img.src = `${basePath}/sequence/frame_${frameStr}_delay-0.066s.png`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          setImagesLoaded(true);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  // 2. Draw canvas
  const drawImage = (index: number) => {
    if (!canvasRef.current || !images[index]) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];

    // Responsive Canvas Resizing Object-Fit Cover Logic
    // Get logical canvas dimensions
    const canvasWidth = window.innerWidth;
    const canvasHeight = window.innerHeight;

    // Set pixel values
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    const imgRatio = img.width / img.height;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      // Cover horizontally
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      offsetX = 0;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      // Cover vertically
      drawWidth = canvasHeight * imgRatio;
      drawHeight = canvasHeight;
      offsetX = (canvasWidth - drawWidth) / 2;
      offsetY = 0;
    }

    // Optional: fill background color matching sequence border
    ctx.fillStyle = "#111111";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // 3. Render loop sync'd with scroll
  useEffect(() => {
    if (!imagesLoaded) return;

    // Draw initial frame
    drawImage(0);

    // Subscribe to framer motion changes
    const unsubscribe = frameIndex.on("change", (latest) => {
      drawImage(Math.round(latest));
    });

    // Handle window resize
    const handleResize = () => {
      drawImage(Math.round(frameIndex.get()));
    };
    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagesLoaded, frameIndex]);

  return (
    <section ref={containerRef} className="relative h-[600vh] w-full bg-[#111111]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Loader state */}
        {!imagesLoaded && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#111111] text-zinc-400">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="font-mono text-sm tracking-widest"
            >
              LOADING SEQUENCE
            </motion.div>
          </div>
        )}
        
        {/* Canvas Background */}
        <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full object-cover mix-blend-screen" />
        
        {/* Typographical Overlay */}
        <div className="absolute inset-0 z-10">
            <Overlay scrollYProgress={scrollYProgress} />
        </div>
      </div>
    </section>
  );
}
