import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../ThemeContext';
// Farm-C project images - in sequential order (1-17)
import farmCImg1 from 'figma:asset/b291f68fa4c41004131a2d61cc36d11a6aead7db.png';
import farmCImg2 from 'figma:asset/903db8aec4a65a3d0249965ba32ecfefb4b3ce5b.png';
import farmCImg3 from 'figma:asset/818e563b8cb9671bf494ff21bf99727a31d286ff.png';
import farmCImg4 from 'figma:asset/ad3b052b06e3f78888f7a9f408dae289ae0a7e55.png';
import farmCImg5 from 'figma:asset/dcc0f0c5556a88ff6321f87d2296597cc369a2c5.png';
import farmCImg6 from 'figma:asset/37804a67d31563843978bb1a3fcec1a9e2baf21f.png';
import farmCImg7 from 'figma:asset/2686cf1c4dcc1043252683f830d6882a2f5d6cfa.png';
import farmCImg8 from 'figma:asset/ddf960446f3698ff8e7f8c90c10a903fe327c8d3.png';
import farmCImg9 from 'figma:asset/6eb0f5bae8834542bfc42bfeed8488e600b389e4.png';
import farmCImg10 from 'figma:asset/c12118300035543fb308f0290dd21f0f798bfd5b.png';
import farmCImg11 from 'figma:asset/4b04b62ef0b27ec95cc3baef0eb03fb70e238631.png';
import farmCImg12 from 'figma:asset/e39583a74f9f512e4dd3db1f2acb4c360bc24590.png';
import farmCImg13 from 'figma:asset/43fec1a74440939eeca85894dfb34a2e6d1ae4d9.png';
import farmCImg14 from 'figma:asset/32a9857708b1f38364e0409faa06d010c81ca737.png';
import farmCImg15 from 'figma:asset/4e9d41fc6f1f9e77226f778fa55011a7133e9416.png';
import farmCImg16 from 'figma:asset/5f0ce97fef4081a79f4cd09d985f6ec64be99244.png';
import farmCImg17 from 'figma:asset/7b3ca0e1f4fee68eae5d729ba4441d40af3b1c7d.png';

interface FarmCShowcaseProps {
  onNavigate: (page: string) => void;
}

// Farm-C project images - custom order (Image 2 placed after Image 15)
const farmCImages = [
  farmCImg1,
  farmCImg3,
  farmCImg4,
  farmCImg5,
  farmCImg6,
  farmCImg7,
  farmCImg8,
  farmCImg9,
  farmCImg10,
  farmCImg11,
  farmCImg12,
  farmCImg13,
  farmCImg14,
  farmCImg15,
  farmCImg2,
  farmCImg16,
  farmCImg17,
];

export function FarmCShowcase({ onNavigate }: FarmCShowcaseProps) {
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
    const nextIndex = (currentIndex + 1) % farmCImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(farmCImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + farmCImages.length) % farmCImages.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(farmCImages[prevIndex]);
  };

  const getImageName = (path: string) => {
    return path.split('/').pop()?.replace('.png', '') || 'Image';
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
            Farm-C
          </h1>
          <p 
            className="text-xl md:text-2xl max-w-3xl transition-colors duration-500"
            style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
          >
            A comprehensive showcase of the Farm-C agricultural technology platform. 
            Explore the complete design system, user interfaces, and user experience flows.
          </p>
        </motion.div>

        {/* Project Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 
                className="text-lg mb-2 transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Category
              </h3>
              <p 
                className="transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
              >
                UI/UX Design
              </p>
            </div>
            <div>
              <h3 
                className="text-lg mb-2 transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Year
              </h3>
              <p 
                className="transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
              >
                2024
              </p>
            </div>
            <div>
              <h3 
                className="text-lg mb-2 transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Images
              </h3>
              <p 
                className="transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
              >
                {farmCImages.length} designs
              </p>
            </div>
          </div>
        </motion.div>

        {/* Image Gallery Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {farmCImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer relative"
              onClick={() => openImage(image, index)}
            >
              <img
                src={image}
                alt={getImageName(image)}
                className="w-full h-auto object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-lg">
                <span className="text-white">View Full Size</span>
              </div>
            </motion.div>
          ))}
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
                  <p className="text-white/60 text-sm">{currentIndex + 1} of {farmCImages.length}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FarmCShowcase;
