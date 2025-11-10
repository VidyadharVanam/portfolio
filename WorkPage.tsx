import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ExternalLink } from "lucide-react";
import designerImage from "figma:asset/c8781b2188b5a53f3fb1b7b01fa11b6dba3572e8.png";
import { ImageSlideshow } from "../ImageSlideshow";
import { useTheme } from "../ThemeContext";
// Farm-C project images - in sequential order (1-21)
import farmCImg1 from "figma:asset/b291f68fa4c41004131a2d61cc36d11a6aead7db.png";
import farmCImg2 from "figma:asset/903db8aec4a65a3d0249965ba32ecfefb4b3ce5b.png";
import farmCImg3 from "figma:asset/818e563b8cb9671bf494ff21bf99727a31d286ff.png";
import farmCImg4 from "figma:asset/ad3b052b06e3f78888f7a9f408dae289ae0a7e55.png";
import farmCImg5 from "figma:asset/dcc0f0c5556a88ff6321f87d2296597cc369a2c5.png";
import farmCImg6 from "figma:asset/37804a67d31563843978bb1a3fcec1a9e2baf21f.png";
import farmCImg7 from "figma:asset/2686cf1c4dcc1043252683f830d6882a2f5d6cfa.png";
import farmCImg8 from "figma:asset/ddf960446f3698ff8e7f8c90c10a903fe327c8d3.png";
import farmCImg9 from "figma:asset/6eb0f5bae8834542bfc42bfeed8488e600b389e4.png";
import farmCImg10 from "figma:asset/c12118300035543fb308f0290dd21f0f798bfd5b.png";
import farmCImg11 from "figma:asset/4b04b62ef0b27ec95cc3baef0eb03fb70e238631.png";
import farmCImg12 from "figma:asset/e39583a74f9f512e4dd3db1f2acb4c360bc24590.png";
import farmCImg13 from "figma:asset/43fec1a74440939eeca85894dfb34a2e6d1ae4d9.png";
import farmCImg14 from "figma:asset/32a9857708b1f38364e0409faa06d010c81ca737.png";
import farmCImg15 from "figma:asset/4e9d41fc6f1f9e77226f778fa55011a7133e9416.png";
import farmCImg16 from "figma:asset/5f0ce97fef4081a79f4cd09d985f6ec64be99244.png";
import farmCImg17 from "figma:asset/7b3ca0e1f4fee68eae5d729ba4441d40af3b1c7d.png";
import freshFizzCoconut from "figma:asset/070d49c9c9fd2955e3777ef1caed12d91e29546d.png";
import freshFizzLemon from "figma:asset/17e64c7467d3e831f0dd9e99b0a0d0132749dabd.png";
import freshFizzPomegranate from "figma:asset/0c57413151dbec4691d8fc86a69e27293da46bfd.png";
import freshFizzWatermelon from "figma:asset/616f7ec6c0b6b748ceaaf1c65e1265a010cb489b.png";

interface WorkPageProps {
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

// Fresh Fizz project images
const freshFizzImages = [
  freshFizzCoconut,
  freshFizzLemon,
  freshFizzPomegranate,
  freshFizzWatermelon,
];

// LaundrEase project images
import laundrEaseSplash from "figma:asset/f363b812a4d809162ba8f4e3421087ad87813005.png";
import laundrEaseHome from "figma:asset/056e6cc170b71e8af626223da149b70a5ba69ae4.png";
import laundrEaseLogin from "figma:asset/165a075ca9f86c64a9cb03e027958c7797588571.png";
import laundrEaseSignup from "figma:asset/c54b6f658c9472c5c92d9fafa8cb6eb93f0e7ca6.png";
import laundrEaseServices from "figma:asset/462568f83795d10d0a78635c6693e8a6dec5d5f2.png";
import laundrEaseServiceSelect from "figma:asset/9d05310727a53b7d0ac9f338fd3dd44f1edb3009.png";
import laundrEasePriceList from "figma:asset/10a53abdda7e68f6ed481c056375ec86b6776266.png";
import laundrEasePriceListDryCleaning from "figma:asset/57867f08e88dabc45b357621e3316252a50cb396.png";
import laundrEasePriceListIroning from "figma:asset/a42fb9708a4dd24cf32a4a344b11ecce92d99615.png";
import laundrEaseSchedulePickup from "figma:asset/8aa0ae97cd0e9f81ccb92ddcaab2cbdbcf9f0933.png";
import laundrEaseOrderDetails from "figma:asset/ef4af6d343ec35b55b4aaf85ba2d05873461b7c5.png";
import laundrEasePickupAddress from "figma:asset/49e5b1ef5fc6a97ebee06b56e5d1aad647dc64bc.png";
import laundrEasePayment from "figma:asset/915fca0c1c921a78490e9e37fcefbb1bc3c3b984.png";
import laundrEaseSuccessIllustration from "figma:asset/1f17e59bcd2b539f037dd692d0ced9b06f85f7ba.png";
import laundrEaseOrderPlaced from "figma:asset/550e472e6b51fb969d8cfd7c95f87db27dfca24e.png";
import laundrEaseOrderTracking from "figma:asset/2d28db555404a86e8d86f87fb64640397264b072.png";
import laundrEaseAccount from "figma:asset/0ccbe78e8fd0ec052e44a96e6cb82f4b1d065a14.png";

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

const projects = [
  {
    id: "farm-c",
    title: "Farm-C",
    subtitle: "UI/UX Design",
    description:
      "A revolutionary agricultural technology platform connecting farmers with modern farming solutions. Designed with sustainability and accessibility at its core.",
    image: farmCImg1,
    category: "Product Design",
    year: "2024",
    tags: ["Agriculture", "E-commerce"],
    images: farmCImages,
  },
  {
    id: "fresh-fizz",
    title: "Fresh Fizz",
    subtitle: "UI/UX Design",
    description:
      "An energetic beverage brand identity and digital experience. Vibrant, youthful, and refreshingly modern design system for the next generation.",
    image: freshFizzCoconut,
    category: "Brand & Digital",
    year: "2024",
    tags: ["Branding", "Web Design", "Motion"],
    images: freshFizzImages,
  },
  {
    id: "laundrease",
    title: "laundrEase",
    subtitle: "Service Platform Design",
    description:
      "A comprehensive laundry service platform offering washing, ironing, and dry cleaning solutions. Making laundry effortless for busy individuals with on-demand services.",
    image: laundrEaseImages[0],
    category: "Service & App Design",
    year: "2024",
    tags: ["Service Design", "Mobile App", "UX"],
    images: laundrEaseImages,
  },
];

export function WorkPage({ onNavigate }: WorkPageProps) {
  const { theme } = useTheme();

  return (
    <div
      className="min-h-screen pt-32 pb-20 px-6 transition-colors duration-500"
      style={{
        background: theme === 'dark'
          ? "linear-gradient(to bottom, #1a1a1a 0%, #0d0d0d 30%, #050505 60%, #000000 100%)"
          : "linear-gradient(to bottom, #FFFFFF 0%, #F8F8F8 30%, #F0F0F0 60%, #E8E8E8 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-start justify-between gap-8">
            <div className="flex-1">
              <h1 
                className="text-6xl md:text-8xl tracking-[0.2em] uppercase mb-6 heading-glow transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                My Work
              </h1>
              <p 
                className="text-xl md:text-2xl max-w-2xl transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
              >
                A curated selection of projects that showcase
                innovation, creativity, and attention to detail.
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="hidden md:block flex-shrink-0 relative rounded-lg"
              style={{ isolation: "isolate" }}
            >
              {/* Sunset Orange mafia gangster lighting - matching website theme */}
              <div className="absolute -inset-8 -z-10">
                <div
                  className="absolute inset-0 blur-3xl opacity-60"
                  style={{
                    background:
                      "radial-gradient(ellipse 90% 90% at 30% 50%, #8B2500 0%, #5a1800 40%, transparent 70%)",
                  }}
                />
                <div
                  className="absolute inset-0 blur-2xl opacity-50"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 70% at 60% 50%, #D84315 0%, #8B2500 30%, transparent 60%)",
                  }}
                />
                <div
                  className="absolute inset-0 blur-xl opacity-40"
                  style={{
                    background:
                      "radial-gradient(ellipse 50% 50% at 50% 40%, #FF8C42 0%, #FF6B35 20%, transparent 50%)",
                  }}
                />
              </div>
              <img
                src={designerImage}
                alt="Designer at work"
                className="w-96 h-auto object-cover relative rounded-lg"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group"
            >
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Project Image */}
                <motion.div
                  className={`relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer transition-all duration-500 ${index % 2 === 0 ? "md:order-1" : "md:order-2"}`}
                  style={{
                    background: theme === 'dark'
                      ? index % 2 === 0
                        ? "linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05), transparent)"
                        : "linear-gradient(to bottom right, rgba(255, 255, 255, 0.05), transparent, rgba(255, 255, 255, 0.1))"
                      : index % 2 === 0
                        ? "linear-gradient(to bottom right, rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.03), transparent)"
                        : "linear-gradient(to bottom right, rgba(0, 0, 0, 0.03), transparent, rgba(0, 0, 0, 0.05))"
                  }}
                  whileHover={{ scale: 1.02 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => {
                    if (project.id === "farm-c") {
                      onNavigate("farm-c-showcase");
                    } else if (project.id === "fresh-fizz") {
                      onNavigate("fresh-fizz-showcase");
                    } else if (project.id === "laundrease") {
                      onNavigate("laundrease-showcase");
                    }
                  }}
                >
                  {/* Use slideshow for both projects if they have images */}
                  {project.images &&
                  project.images.length > 0 ? (
                    <ImageSlideshow
                      images={project.images}
                      interval={4000}
                      autoSlide={true}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <h3 className="text-8xl md:text-9xl opacity-10 tracking-wider">
                          {project.title.substring(0, 1)}
                        </h3>
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <motion.div
                    className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100"
                    initial={{ x: -20 }}
                    whileHover={{ x: 0 }}
                  >
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <ExternalLink
                        className="text-black"
                        size={24}
                      />
                    </div>
                  </motion.div>
                </motion.div>

                {/* Project Info */}
                <div
                  className={
                    index % 2 === 0
                      ? "md:order-2"
                      : "md:order-1"
                  }
                >
                  <motion.div
                    className="inline-block px-4 py-2 rounded-full mb-6 transition-all duration-500"
                    style={{
                      background: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)',
                      border: `1px solid ${theme === 'dark' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.2)'}`,
                    }}
                    whileHover={{
                      scale: 1.05,
                      background:
                        "linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)",
                      borderColor: "#FF8C42",
                      boxShadow:
                        "0 0 20px rgba(255, 107, 53, 0.6)",
                    }}
                  >
                    <span 
                      className="text-sm tracking-wider uppercase transition-colors duration-500"
                      style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
                    >
                      {project.category} • {project.year}
                    </span>
                  </motion.div>

                  <h2 
                    className="text-5xl md:text-6xl mb-4 tracking-wide group-hover:tracking-wider transition-all duration-500 heading-glow"
                    style={{ color: theme === 'dark' ? '#FF8C42' : '#FF6B35' }}
                  >
                    {project.title}
                  </h2>

                  <p 
                    className="text-lg mb-6 tracking-widest uppercase transition-colors duration-500"
                    style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
                  >
                    {project.subtitle}
                  </p>

                  <p 
                    className="text-xl leading-relaxed mb-8 transition-colors duration-500"
                    style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 rounded text-sm transition-all duration-500"
                        style={{
                          background: theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
                          borderWidth: '1px',
                          borderStyle: 'solid',
                          borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                          color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* More Projects Coming */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 text-center"
        >
          <div 
            className="inline-block p-12 rounded-lg transition-all duration-500"
            style={{
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
            }}
          >
            <p 
              className="text-2xl tracking-wider transition-colors duration-500"
              style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)' }}
            >
              More projects coming soon...
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default WorkPage;