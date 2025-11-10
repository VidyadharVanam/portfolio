import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../ThemeContext';
import freshFizzCoconut from 'figma:asset/070d49c9c9fd2955e3777ef1caed12d91e29546d.png';
import freshFizzLemon from 'figma:asset/17e64c7467d3e831f0dd9e99b0a0d0132749dabd.png';
import freshFizzPomegranate from 'figma:asset/0c57413151dbec4691d8fc86a69e27293da46bfd.png';
import freshFizzWatermelon from 'figma:asset/616f7ec6c0b6b748ceaaf1c65e1265a010cb489b.png';

interface FreshFizzShowcaseProps {
  onNavigate: (page: string) => void;
}

// Fresh Fizz project images
const freshFizzImages = [
  freshFizzCoconut,
  freshFizzLemon,
  freshFizzPomegranate,
  freshFizzWatermelon,
];

export function FreshFizzShowcase({ onNavigate }: FreshFizzShowcaseProps) {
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
    const nextIndex = (currentIndex + 1) % freshFizzImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(freshFizzImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + freshFizzImages.length) % freshFizzImages.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(freshFizzImages[prevIndex]);
  };

  const getImageName = (path: string) => {
    // Extract flavor name from the image
    if (path.includes('070d49c9c9fd2955e3777ef1caed12d91e29546d')) return 'Coconut';
    if (path.includes('17e64c7467d3e831f0dd9e99b0a0d0132749dabd')) return 'Lemon';
    if (path.includes('0c57413151dbec4691d8fc86a69e27293da46bfd')) return 'Pomegranate';
    if (path.includes('616f7ec6c0b6b748ceaaf1c65e1265a010cb489b')) return 'Watermelon';
    return 'Fresh Fizz';
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 transition-colors duration-500" style={{
      background: theme === 'dark'
        ? 'linear-gradient(to bottom, #1a1a1a 0%, #0d0d0d 30%, #050505 60%, #000000 100%)'
        : 'linear-gradient(to bottom, #FFFFFF 0%, #F8F8F8 30%, #F0F0F0 60%, #E8E8E8 100%)'
    }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-center gap-6 mb-8">
            <motion.button
              onClick={() => onNavigate('work')}
              className="flex items-center gap-2 transition-colors duration-300"
              style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
              whileHover={{ x: -5 }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = theme === 'dark' ? '#FFFFFF' : '#1a1a1a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)';
              }}
            >
              <ArrowLeft size={20} />
              <span>Back to Work</span>
            </motion.button>
          </div>

          <h1 
            className="text-6xl md:text-8xl tracking-[0.2em] uppercase mb-6 heading-glow transition-colors duration-500"
            style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
          >
            Fresh Fizz
          </h1>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 
                className="uppercase tracking-wider mb-2 transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)' }}
              >
                Category
              </h3>
              <p 
                className="text-xl transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Brand & Digital Design
              </p>
            </div>
            <div>
              <h3 
                className="uppercase tracking-wider mb-2 transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)' }}
              >
                Year
              </h3>
              <p 
                className="text-xl transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                2024
              </p>
            </div>
          </div>

          <p 
            className="text-xl leading-relaxed max-w-4xl transition-colors duration-500"
            style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }}
          >
            An energetic beverage brand identity and digital experience. Fresh Fizz represents a vibrant, 
            youthful, and refreshingly modern design system for the next generation of beverage enthusiasts. 
            The brand showcases four exciting flavors - Coconut, Lemon, Pomegranate, and Watermelon - each with its 
            own unique personality and visual language.
          </p>
        </motion.div>

        {/* Project Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <div className="grid md:grid-cols-3 gap-8">
            <div 
              className="p-6 rounded-lg transition-colors duration-500"
              style={{
                background: theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
              }}
            >
              <h3 
                className="uppercase tracking-wider mb-2 transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)' }}
              >
                Role
              </h3>
              <p 
                className="text-lg transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Brand Designer
              </p>
            </div>
            <div 
              className="p-6 rounded-lg transition-colors duration-500"
              style={{
                background: theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
              }}
            >
              <h3 
                className="uppercase tracking-wider mb-2 transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)' }}
              >
                Tools
              </h3>
              <p 
                className="text-lg transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Figma, Photoshop
              </p>
            </div>
            <div 
              className="p-6 rounded-lg transition-colors duration-500"
              style={{
                background: theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
              }}
            >
              <h3 
                className="uppercase tracking-wider mb-2 transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)' }}
              >
                Deliverables
              </h3>
              <p 
                className="text-lg transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Brand Identity, Web Design
              </p>
            </div>
          </div>
        </motion.div>

        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 
            className="text-3xl md:text-4xl mb-8 tracking-wide transition-colors duration-500"
            style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
          >
            Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {freshFizzImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="group relative cursor-pointer"
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => openImage(image, index)}
              >
                <img 
                  src={image} 
                  alt={getImageName(image)}
                  className="w-full h-auto object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Project Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 p-8 rounded-lg transition-colors duration-500"
          style={{
            background: theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
          }}
        >
          <h2 
            className="text-3xl md:text-4xl mb-6 tracking-wide transition-colors duration-500"
            style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
          >
            Project Overview
          </h2>
          <div 
            className="space-y-4 text-lg leading-relaxed transition-colors duration-500"
            style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }}
          >
            <p>
              Fresh Fizz is a bold and energetic beverage brand that targets young, health-conscious 
              consumers seeking natural refreshment. The design approach emphasizes vibrant colors, 
              dynamic compositions, and playful interactions that capture the essence of each flavor.
            </p>
            <p>
              Each can design features stunning product photography with dramatic lighting and 
              ingredient splashes that create an immersive visual experience. The typography is 
              modern and bold, ensuring shelf impact while maintaining brand consistency across 
              all touchpoints.
            </p>
            <p>
              The web design complements the product packaging with smooth animations, intuitive 
              navigation, and an engaging user experience that brings the Fresh Fizz brand to life 
              in the digital space.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Image Popup */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm overflow-auto"
            onClick={closeImage}
          >
            <div className="min-h-full flex items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative w-full max-w-6xl my-8"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={closeImage}
                  className="fixed top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                >
                  <X size={20} />
                </button>

                {/* Navigation Buttons */}
                <button
                  onClick={prevImage}
                  className="fixed left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                >
                  <ChevronLeft size={24} />
                </button>

                <button
                  onClick={nextImage}
                  className="fixed right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Image */}
                <img
                  src={selectedImage}
                  alt={getImageName(selectedImage)}
                  className="w-full h-auto object-contain rounded-lg"
                />

                {/* Image Info */}
                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2">
                  <h3 className="text-white">{getImageName(selectedImage)}</h3>
                  <p className="text-white/60 text-sm">{currentIndex + 1} of {freshFizzImages.length}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FreshFizzShowcase;
