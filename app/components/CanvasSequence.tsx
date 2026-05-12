"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 224;

export default function CanvasSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const { scrollYProgress } = useScroll();
  
  // Create a transform that maps 0-1 scroll to 1-224 frame index
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

  useEffect(() => {
    // Preload images
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      // Format index like 001, 002
      const indexStr = i.toString().padStart(3, '0');
      img.src = `/frames/ezgif-frame-${indexStr}.jpg`;
      img.onload = () => {
        // Force a re-render when an image loads by updating state with a new array reference
        setImages((prev) => [...loadedImages]);
      };
      loadedImages.push(img);
    }
    
    // Set the initial array immediately so the component can access whatever is loaded
    setImages(loadedImages);
  }, []);

  const drawFrame = (imgArray: HTMLImageElement[], index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || imgArray.length === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Use actual integer index (1-based to 0-based for array)
    const imgIndex = Math.max(0, Math.min(Math.round(index) - 1, imgArray.length - 1));
    const img = imgArray[imgIndex];

    if (!img || !img.complete) return;

    // Scale logic to make it cover the screen like object-fit: cover
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      drawHeight = canvas.height;
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    }

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw image
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (images.length > 0) {
      drawFrame(images, latest);
    }
  });

  useEffect(() => {
    if (images.length > 0) {
      drawFrame(images, frameIndex.get());
    }
  }, [images]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Redraw current frame on resize
        if (images.length > 0) {
          drawFrame(images, frameIndex.get());
        }
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial size

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0 }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block'
        }}
      />
      {/* Optional: Add a subtle overlay to make text pop more against the images */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, width: '100%', height: '100%',
        backgroundColor: 'rgba(10, 10, 10, 0.3)',
        pointerEvents: 'none'
      }} />
    </div>
  );
}
