import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../ThemeContext';
// Maxpot project images
import maxpotImg1 from 'figma:asset/cad1100a8e99687b5bd66e016a076fe5070881ca.png';
import maxpotImg2 from 'figma:asset/191e60469070b4c50f2059b304dcb354bd1de604.png';
import maxpotImg3 from 'figma:asset/52208a0c921bb50059cd2e6bb7baa4c938d82f1e.png';
import maxpotImg4 from 'figma:asset/6758a0e53a08360ba2b0c7ecbc181638c50dc450.png';

interface MaxpotShowcaseProps {
  onNavigate: (page: string) => void;
}

// Maxpot project promotional poster images
const maxpotImages = [
  maxpotImg1,
  maxpotImg2,
  maxpotImg3,
  maxpotImg4,
];

export function MaxpotShowcase({ onNavigate }: MaxpotShowcaseProps) {
  const { theme } = useTheme();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openImage = (imagePath: string, index: number) => {
    setSelectedImage(imagePath);
    setCurrentIndex(index);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % maxpotImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(maxpotImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + maxpotImages.length) % maxpotImages.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(maxpotImages[prevIndex]);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 transition-colors duration-500" style={{
      background: theme === 'dark' 
        ? 'linear-gradient(to bottom, #1a1a1a 0%, #0d0d0d 30%, #050505 60%, #000000 100%)'
        : 'linear-gradient(to bottom, #FFFFFF 0%, #F8F8F8 30%, #F0F0F0 60%, #E8E8E8 100%)'
    }}>
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <motion.button
          onClick={() => onNavigate('about')}
          className="flex items-center gap-3 mb-12 group transition-all duration-300"
          whileHover={{ x: -5 }}
          style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
        >
          <ArrowLeft size={24} />
          <span className="text-xl">Back to About</span>
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h1 
            className="text-6xl md:text-8xl tracking-[0.2em] uppercase mb-6 transition-colors duration-500"
            style={{ color: theme === 'dark' ? '#FF8C42' : '#FF6B35' }}
          >
            Maxpot
          </h1>
          <p 
            className="text-xl md:text-2xl mb-8 transition-colors duration-500"
            style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
          >
            Freelance Graphic Design Project
          </p>
          
          {/* Project Details */}
          <div 
            className="p-8 rounded-lg transition-all duration-500 max-w-4xl"
            style={{
              background: theme === 'dark' 
                ? 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), transparent)'
                : 'linear-gradient(to bottom right, rgba(0, 0, 0, 0.05), transparent)',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
            }}
          >
            <h2 
              className="text-3xl mb-4 tracking-wide heading-glow transition-colors duration-500"
              style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
            >
              Project Overview
            </h2>
            <p 
              className="text-lg leading-relaxed mb-6 transition-colors duration-500"
              style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }}
            >
              Created engaging promotional posters and visual content for Maxpot, a women's shopping e-commerce platform. 
              The project focused on modern aesthetics, brand consistency, and creating visually compelling designs that 
              resonate with the target audience.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 
                  className="text-xl mb-2 transition-colors duration-500"
                  style={{ color: theme === 'dark' ? '#FF8C42' : '#FF6B35' }}
                >
                  Role
                </h3>
                <p 
                  className="transition-colors duration-500"
                  style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }}
                >
                  Freelance Graphic Designer
                </p>
              </div>
              <div>
                <h3 
                  className="text-xl mb-2 transition-colors duration-500"
                  style={{ color: theme === 'dark' ? '#FF8C42' : '#FF6B35' }}
                >
                  Timeline
                </h3>
                <p 
                  className="transition-colors duration-500"
                  style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }}
                >
                  Recent
                </p>
              </div>
              <div>
                <h3 
                  className="text-xl mb-2 transition-colors duration-500"
                  style={{ color: theme === 'dark' ? '#FF8C42' : '#FF6B35' }}
                >
                  Industry
                </h3>
                <p 
                  className="transition-colors duration-500"
                  style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }}
                >
                  E-commerce, Fashion
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 gap-8">
          {maxpotImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                boxShadow: '0 0 30px rgba(255, 140, 66, 0.5), 0 10px 40px rgba(0, 0, 0, 0.3)',
              }}
              className="relative rounded-lg overflow-hidden cursor-pointer transition-all duration-500"
              style={{
                borderWidth: '2px',
                borderStyle: 'solid',
                borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
              }}
              onClick={() => openImage(image, index)}
            >
              <img
                src={image}
                alt={`Maxpot Design ${index + 1}`}
                className="w-full h-auto object-contain"
              />
              
              {/* Hover Overlay */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.9), rgba(255, 140, 66, 0.9))',
                  opacity: 0,
                }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <span 
                  className="text-xl tracking-wider uppercase"
                  style={{ color: '#FFFFFF' }}
                >
                  View Design
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0, 0, 0, 0.95)' }}
            onClick={closeImage}
          >
            {/* Close Button */}
            <button
              onClick={closeImage}
              className="absolute top-8 right-8 z-50 p-3 rounded-full transition-all duration-300"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                borderWidth: '2px',
                borderStyle: 'solid',
                borderColor: 'rgba(255, 255, 255, 0.2)',
              }}
            >
              <X size={24} style={{ color: '#FFFFFF' }} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-8 z-50 p-3 rounded-full transition-all duration-300"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                borderWidth: '2px',
                borderStyle: 'solid',
                borderColor: 'rgba(255, 255, 255, 0.2)',
              }}
            >
              <ChevronLeft size={32} style={{ color: '#FFFFFF' }} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-8 z-50 p-3 rounded-full transition-all duration-300"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                borderWidth: '2px',
                borderStyle: 'solid',
                borderColor: 'rgba(255, 255, 255, 0.2)',
              }}
            >
              <ChevronRight size={32} style={{ color: '#FFFFFF' }} />
            </button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-7xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Maxpot Design"
                className="w-auto h-auto max-w-full max-h-[90vh] object-contain rounded-lg"
              />
              
              {/* Image Counter */}
              <div
                className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full"
                style={{
                  background: 'rgba(0, 0, 0, 0.7)',
                  color: '#FFFFFF',
                }}
              >
                {currentIndex + 1} / {maxpotImages.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
