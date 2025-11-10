import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, ChevronLeft, ChevronRight, Shirt, Wind, Droplets, Sparkles, Clock, MapPin } from 'lucide-react';
import { useTheme } from '../ThemeContext';

interface LaundrEaseShowcaseProps {
  onNavigate: (page: string) => void;
}

// LaundrEase project images
import laundrEaseSplash from 'figma:asset/f363b812a4d809162ba8f4e3421087ad87813005.png';
import laundrEaseHome from 'figma:asset/056e6cc170b71e8af626223da149b70a5ba69ae4.png';
import laundrEaseLogin from 'figma:asset/165a075ca9f86c64a9cb03e027958c7797588571.png';
import laundrEaseSignup from 'figma:asset/c54b6f658c9472c5c92d9fafa8cb6eb93f0e7ca6.png';
import laundrEaseServices from 'figma:asset/462568f83795d10d0a78635c6693e8a6dec5d5f2.png';
import laundrEaseServiceSelect from 'figma:asset/9d05310727a53b7d0ac9f338fd3dd44f1edb3009.png';
import laundrEasePriceList from 'figma:asset/10a53abdda7e68f6ed481c056375ec86b6776266.png';
import laundrEasePriceListDryCleaning from 'figma:asset/57867f08e88dabc45b357621e3316252a50cb396.png';
import laundrEasePriceListIroning from 'figma:asset/a42fb9708a4dd24cf32a4a344b11ecce92d99615.png';
import laundrEaseSchedulePickup from 'figma:asset/8aa0ae97cd0e9f81ccb92ddcaab2cbdbcf9f0933.png';
import laundrEaseOrderDetails from 'figma:asset/ef4af6d343ec35b55b4aaf85ba2d05873461b7c5.png';
import laundrEasePickupAddress from 'figma:asset/49e5b1ef5fc6a97ebee06b56e5d1aad647dc64bc.png';
import laundrEasePayment from 'figma:asset/915fca0c1c921a78490e9e37fcefbb1bc3c3b984.png';
import laundrEaseSuccessIllustration from 'figma:asset/1f17e59bcd2b539f037dd692d0ced9b06f85f7ba.png';
import laundrEaseOrderPlaced from 'figma:asset/550e472e6b51fb969d8cfd7c95f87db27dfca24e.png';
import laundrEaseOrderTracking from 'figma:asset/2d28db555404a86e8d86f87fb64640397264b072.png';
import laundrEaseAccount from 'figma:asset/0ccbe78e8fd0ec052e44a96e6cb82f4b1d065a14.png';

const laundrEaseImages = [
  laundrEaseSplash,
  laundrEaseHome,
  laundrEaseLogin,
  laundrEaseSignup,
  laundrEaseServices,
  laundrEaseServiceSelect,
  laundrEasePriceList,
  laundrEasePriceListDryCleaning,
  laundrEasePriceListIroning,
  laundrEaseSchedulePickup,
  laundrEaseOrderDetails,
  laundrEasePickupAddress,
  laundrEasePayment,
  laundrEaseSuccessIllustration,
  laundrEaseOrderPlaced,
  laundrEaseOrderTracking,
  laundrEaseAccount,
];

const imageNames = [
  "Splash Screen - laundrEase Logo",
  "Home - Laundry and Ironing Services",
  "Login Screen",
  "Sign Up Screen",
  "Service Options & Pricing Dashboard",
  "Service Selection - Choose Your Service",
  "Laundry Price List - Wash & Fold",
  "Laundry Price List - Dry Cleaning",
  "Laundry Price List - Ironing",
  "Schedule Pickup - Date & Time Selection",
  "Order Details - Cart & Checkout",
  "Pickup Address - Map & Saved Locations",
  "Payment - Select Payment Method",
  "Success Confirmation Illustration",
  "Order Placed - Confirmation & Details",
  "Order Tracking - Progress & Timeline",
  "Account - Settings & User Profile",
];

const services = [
  {
    icon: Droplets,
    title: "Washing",
    description: "Professional washing with premium detergents for all fabric types"
  },
  {
    icon: Shirt,
    title: "Ironing",
    description: "Expert ironing and pressing for crisp, wrinkle-free garments"
  },
  {
    icon: Wind,
    title: "Dry Cleaning",
    description: "Gentle dry cleaning for delicate and specialty items"
  },
  {
    icon: Sparkles,
    title: "Stain Removal",
    description: "Advanced stain treatment for stubborn marks and spots"
  },
  {
    icon: Clock,
    title: "Express Service",
    description: "Same-day delivery for urgent laundry needs"
  },
  {
    icon: MapPin,
    title: "Pickup & Delivery",
    description: "Convenient doorstep pickup and delivery service"
  },
];

export function LaundrEaseShowcase({ onNavigate }: LaundrEaseShowcaseProps) {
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
    const nextIndex = (currentIndex + 1) % laundrEaseImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(laundrEaseImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + laundrEaseImages.length) % laundrEaseImages.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(laundrEaseImages[prevIndex]);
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
            laundrEase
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
                Service & App Design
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
            laundrEase is a comprehensive laundry service platform designed to make laundry effortless 
            for busy individuals. Offering professional washing, ironing, dry cleaning, and pickup/delivery 
            services, laundrEase brings convenience and quality to your doorstep. The platform combines 
            modern technology with traditional laundry expertise to provide a seamless user experience.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <h2 
            className="text-3xl md:text-4xl mb-8 tracking-wide transition-colors duration-500"
            style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
          >
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  className="p-6 rounded-lg hover:border-[#FF6B35]/50 transition-all duration-300 group"
                  style={{
                    background: theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                  }}
                  whileHover={{ y: -5 }}
                >
                  <div className="w-12 h-12 mb-4 rounded-lg bg-[#FF6B35]/10 flex items-center justify-center group-hover:bg-[#FF6B35]/20 transition-colors duration-300">
                    <Icon size={24} className="text-[#FF6B35]" />
                  </div>
                  <h3 
                    className="text-xl mb-2 transition-colors duration-500"
                    style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
                  >
                    {service.title}
                  </h3>
                  <p 
                    className="transition-colors duration-500"
                    style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
                  >
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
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
            App Screens
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {laundrEaseImages.map((image, index) => (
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
                  alt={imageNames[index]}
                  className="w-full h-auto object-cover rounded-lg bg-white"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white text-sm">{imageNames[index]}</p>
                  </div>
                </div>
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
              laundrEase was created to solve the common problem of time-consuming laundry tasks 
              for busy professionals and families. The platform provides a complete solution that 
              handles everything from pickup to delivery, ensuring clothes are cleaned, pressed, 
              and returned in perfect condition.
            </p>
            <p>
              The service design focuses on three key pillars: convenience, quality, and trust. 
              Users can schedule pickups through an intuitive mobile app, track their laundry in 
              real-time, and receive notifications at every step of the process. All services are 
              performed by trained professionals using eco-friendly detergents and state-of-the-art 
              equipment.
            </p>
            <p>
              With flexible pricing plans including pay-per-use, weekly subscriptions, and monthly 
              packages, laundrEase caters to different customer needs. Express same-day service is 
              available for urgent requirements, while standard service offers the best value for 
              regular customers.
            </p>
          </div>
        </motion.div>

        {/* Key Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16"
        >
          <h2 
            className="text-3xl md:text-4xl mb-8 tracking-wide transition-colors duration-500"
            style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
          >
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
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
                className="text-xl mb-3 transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Smart Scheduling
              </h3>
              <p 
                className="transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
              >
                Choose your preferred pickup and delivery times with our flexible scheduling system. 
                Get reminders and real-time updates on your order status.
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
                className="text-xl mb-3 transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Quality Assurance
              </h3>
              <p 
                className="transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
              >
                Each item is carefully inspected before and after cleaning. We use premium detergents 
                and follow industry best practices for fabric care.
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
                className="text-xl mb-3 transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Eco-Friendly Process
              </h3>
              <p 
                className="transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
              >
                Committed to sustainability with biodegradable detergents, water-efficient machines, 
                and recyclable packaging materials.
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
                className="text-xl mb-3 transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Transparent Pricing
              </h3>
              <p 
                className="transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
              >
                No hidden charges. Clear pricing structure with instant quotes in the app. 
                Special discounts for subscription plans.
              </p>
            </div>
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
                  alt={imageNames[currentIndex]}
                  className="w-full h-auto object-contain rounded-lg bg-white"
                />

                {/* Image Info */}
                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2">
                  <h3 className="text-white">{imageNames[currentIndex]}</h3>
                  <p className="text-white/60 text-sm">{currentIndex + 1} of {laundrEaseImages.length}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default LaundrEaseShowcase;
