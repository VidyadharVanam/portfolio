import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ChevronDown, Sun, Moon } from "lucide-react";
import heroImage from "figma:asset/a6f975f435f51f79d5900f7d1b16038afb88597f.png";
import { useTheme } from "../ThemeContext";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative h-screen overflow-hidden transition-colors duration-500"
        style={{
          opacity,
          background:
            theme === "dark"
              ? "linear-gradient(to right, #4d1a00 0%, #662200 30%, #331100 60%, #000000 100%)"
              : "linear-gradient(to right, #FFE5DC 0%, #FFF5F2 30%, #FFFFFF 60%, #F5F5F5 100%)",
        }}
      >
        {/* Vintage Vignette - Hero Section Only */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background:
              theme === "dark"
                ? `
                radial-gradient(ellipse at center, transparent 40%, rgba(0, 0, 0, 0.4) 70%, rgba(0, 0, 0, 0.7) 100%),
                linear-gradient(to right, rgba(0, 0, 0, 0.6) 0%, transparent 15%, transparent 85%, rgba(0, 0, 0, 0.6) 100%),
                linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, transparent 20%, transparent 80%, rgba(0, 0, 0, 0.4) 100%)
              `
                : `
                radial-gradient(ellipse at center, transparent 40%, rgba(0, 0, 0, 0.03) 70%, rgba(0, 0, 0, 0.08) 100%),
                linear-gradient(to right, rgba(0, 0, 0, 0.05) 0%, transparent 15%, transparent 85%, rgba(0, 0, 0, 0.05) 100%)
              `,
          }}
        />

        {/* Scrolling Name Background - Behind Character */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center">
          <motion.div
            className="whitespace-nowrap"
            animate={{ x: "-50%" }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop",
            }}
            style={{
              fontSize: "clamp(11rem, 22vw, 28rem)",
              fontFamily: "'Anton', 'Bebas Neue', 'Impact', 'Arial Black', sans-serif",
              fontWeight: 400,
              color: theme === "dark" ? "#ffffff" : "#000000",
              opacity: theme === "dark" ? 0.11 : 0.12,
              letterSpacing: "0.18em",
              lineHeight: 1,
              willChange: "transform",
              transform: "scaleY(1.3) scaleX(1.2)",
              display: "flex",
              textTransform: "uppercase" as const,
              WebkitTextStroke: theme === "dark" ? "3px rgba(255, 107, 53, 0.25)" : "3px rgba(0, 0, 0, 0.2)",
              textShadow: theme === "dark" 
                ? "0 0 120px rgba(255, 107, 53, 0.3), 0 0 180px rgba(255, 140, 66, 0.25), 0 10px 50px rgba(0, 0, 0, 0.9), 0 20px 80px rgba(0, 0, 0, 0.7), 2px 2px 0 rgba(255, 107, 53, 0.1), -2px -2px 0 rgba(255, 107, 53, 0.1)"
                : "0 0 100px rgba(0, 0, 0, 0.2), 0 8px 50px rgba(0, 0, 0, 0.15), 2px 2px 0 rgba(0, 0, 0, 0.1), -2px -2px 0 rgba(0, 0, 0, 0.1)",
              filter: theme === "dark" ? "drop-shadow(0 0 100px rgba(255, 107, 53, 0.2)) contrast(1.15)" : "drop-shadow(0 0 80px rgba(0, 0, 0, 0.15)) contrast(1.1)",
              paintOrder: "stroke fill",
            }}
          >
            <div>VIDYADHAR VANAM&nbsp;&nbsp;&nbsp;</div>
            <div>VIDYADHAR VANAM&nbsp;&nbsp;&nbsp;</div>
          </motion.div>
        </div>

        {/* Hero Character - Bottom Aligned and Locked */}
        <motion.div className="absolute inset-0 flex items-end justify-center pt-20">
          <motion.img
            src={heroImage}
            alt="Vidyadhar Vanam"
            className="h-[80vh] md:h-[88vh] w-auto object-contain object-bottom"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </motion.div>

        {/* Gradient Overlays for Depth */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/4 pointer-events-none transition-opacity duration-500"
          style={{
            background:
              theme === "dark"
                ? "linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent)"
                : "linear-gradient(to top, rgba(255, 255, 255, 0.4), transparent)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-1/4 pointer-events-none transition-opacity duration-500"
          style={{
            background:
              theme === "dark"
                ? "linear-gradient(to bottom, rgba(0, 0, 0, 0.3), transparent)"
                : "linear-gradient(to bottom, rgba(255, 255, 255, 0.2), transparent)",
          }}
        />

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        >
          <span
            className="text-sm tracking-widest uppercase transition-colors duration-500"
            style={{
              color:
                theme === "dark"
                  ? "rgba(255, 255, 255, 0.4)"
                  : "rgba(0, 0, 0, 0.5)",
            }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown
              size={24}
              className="transition-colors duration-500"
              style={{
                color:
                  theme === "dark"
                    ? "rgba(255, 255, 255, 0.6)"
                    : "rgba(0, 0, 0, 0.6)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Theme Toggle Button - Bottom Right */}
        <motion.button
          onClick={toggleTheme}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-12 right-12 p-4 rounded-full border-2 transition-all duration-300 z-10 backdrop-blur-sm"
          style={{
            background: theme === 'dark' ? 'rgba(255, 107, 53, 0.1)' : 'rgba(255, 107, 53, 0.08)',
            borderColor: theme === 'dark' ? 'rgba(255, 140, 66, 0.3)' : 'rgba(255, 107, 53, 0.25)',
            boxShadow: theme === 'dark' 
              ? '0 0 30px rgba(255, 107, 53, 0.3), inset 0 0 20px rgba(255, 107, 53, 0.1)' 
              : '0 0 20px rgba(255, 107, 53, 0.2), inset 0 0 15px rgba(255, 107, 53, 0.08)',
          }}
          whileHover={{ 
            scale: 1.15,
            borderColor: '#FF8C42',
            boxShadow: '0 0 40px rgba(255, 140, 66, 0.7), inset 0 0 30px rgba(255, 107, 53, 0.2)',
          }}
          whileTap={{ scale: 0.95 }}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <motion.div
            initial={false}
            animate={{ rotate: theme === 'dark' ? 0 : 180 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {theme === 'dark' ? (
              <Sun size={24} style={{ color: '#FF8C42' }} />
            ) : (
              <Moon size={24} style={{ color: '#FF6B35' }} />
            )}
          </motion.div>
        </motion.button>
      </motion.section>

      {/* Featured Work Preview */}
      <section
        className="py-32 px-6 relative transition-colors duration-500"
        style={{
          background:
            theme === "dark"
              ? "linear-gradient(to bottom, #1a1a1a 0%, #0d0d0d 50%, #000000 100%)"
              : "linear-gradient(to bottom, #FFFFFF 0%, #F5F5F5 50%, #E8E8E8 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2
              className="text-5xl md:text-7xl tracking-[0.2em] uppercase mb-6 transition-colors duration-500"
              style={{
                color: theme === "dark" ? "#FF8C42" : "#FF6B35",
              }}
            >
              Selected Work
            </h2>
            <p
              className="text-xl transition-colors duration-500"
              style={{
                color:
                  theme === "dark"
                    ? "rgba(255, 255, 255, 0.6)"
                    : "rgba(0, 0, 0, 0.6)",
              }}
            >
              Crafting experiences that leave a mark
            </p>
          </motion.div>

          <motion.button
            onClick={() => onNavigate("work")}
            className="mx-auto block group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div
              className="relative overflow-hidden border rounded-lg p-12 transition-all duration-500 hover-accent-glow"
              style={{
                background:
                  theme === "dark"
                    ? "linear-gradient(to bottom right, rgba(255, 255, 255, 0.05), transparent)"
                    : "linear-gradient(to bottom right, rgba(0, 0, 0, 0.03), transparent)",
                borderColor:
                  theme === "dark"
                    ? "rgba(255, 255, 255, 0.2)"
                    : "rgba(0, 0, 0, 0.15)",
              }}
            >
              <div
                className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"
                style={{
                  background:
                    theme === "dark"
                      ? "linear-gradient(to right, transparent, rgba(255, 255, 255, 0.05), transparent)"
                      : "linear-gradient(to right, transparent, rgba(0, 0, 0, 0.03), transparent)",
                }}
              />
              <h3
                className="text-4xl md:text-5xl mb-4 tracking-wider transition-colors duration-500"
                style={{
                  color:
                    theme === "dark" ? "#FFFFFF" : "#1a1a1a",
                }}
              >
                View All Projects
              </h3>
              <p
                className="text-lg transition-colors duration-500"
                style={{
                  color:
                    theme === "dark"
                      ? "rgba(255, 255, 255, 0.6)"
                      : "rgba(0, 0, 0, 0.6)",
                }}
              >
                Explore my creative portfolio
              </p>
            </div>
          </motion.button>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-32 px-6 transition-colors duration-500"
        style={{
          background:
            theme === "dark"
              ? "linear-gradient(to bottom, #0d0d0d 0%, #000000 100%)"
              : "linear-gradient(to bottom, #F5F5F5 0%, #E0E0E0 100%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2
            className="text-4xl md:text-6xl mb-8 tracking-wider transition-colors duration-500"
            style={{
              color: theme === "dark" ? "#FF8C42" : "#FF6B35",
            }}
          >
            Let's Create Something Extraordinary
          </h2>
          <p
            className="text-xl mb-12 transition-colors duration-500"
            style={{
              color:
                theme === "dark"
                  ? "rgba(255, 255, 255, 0.6)"
                  : "rgba(0, 0, 0, 0.6)",
            }}
          >
            Ready to bring your vision to life with cinematic
            design
          </p>
          <motion.button
            onClick={() => onNavigate("contact")}
            className="px-12 py-4 rounded-full uppercase tracking-widest btn-orange-hover transition-colors duration-500"
            style={{
              background:
                theme === "dark" ? "#ffffff" : "#1a1a1a",
              color: theme === "dark" ? "#000000" : "#ffffff",
            }}
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}