import React from "react";
import { motion as Motion } from "framer-motion";

import img0 from "../assets/valentine.jpeg";
import img1 from "../assets/valentine1.jpeg";
import img2 from "../assets/valentine2.jpeg";
import img4 from "../assets/valentine4.jpeg";
import img5 from "../assets/valentine5.jpeg";
import img6 from "../assets/valentine6.jpeg";

const images = [img0, img1, img2, img4, img5, img6];

export default function PhotoGallery() {
  // Show first 6 images in a responsive grid
  const visible = images.slice(0, 6);

  return (
    <div className="w-full max-w-6xl mx-auto mt-6 mb-8 px-4 select-none">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 md:gap-4 lg:gap-6">
        {visible.map((src, idx) => (
          <Motion.div 
            key={idx} 
            className="rounded-xl overflow-hidden shadow-2xl border-2 border-white/20 bg-white/5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
          >
            <img 
              src={src} 
              alt={`Valentine ${idx + 1}`} 
              className="w-full h-40 sm:h-48 md:h-56 lg:h-64 object-cover" 
              loading="lazy" 
            />
          </Motion.div>
        ))}
      </div>
    </div>
  );
}
