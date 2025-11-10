import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Award, ExternalLink } from "lucide-react";
import { useTheme } from "../ThemeContext";
import cert1 from "figma:asset/f06145449de100661ba44226e9e89b7bac933b2c.png";
import cert2 from "figma:asset/c5e423392ca759ae174d9629fcaa52fb4c703c0c.png";
import cert3 from "figma:asset/75645999ff64ffcee86ced8991827cb9f2aead6a.png";
import cert4 from "Screenshot 2025-11-04 184743.png";
import cert5 from "Screenshot 2025-11-04 184721.png";
import cert6 from "WhatsApp Image 2024-09-23 at 17.13.39.jpeg";
import cert7 from "WhatsApp Image 2024-07-11 at 16.32.01.jpg";


interface Certificate {
  id: number;
  title: string;
  issuer: string;
  category: string;
  level: string;
  image: string;
  credlyUrl?: string;
}

const certificates: Certificate[] = [
  {
    id: 1,
    title: "Prompt Design in Vertex AI",
    issuer: "Google Cloud",
    category: "Machine Learning & AI",
    level: "Introductory",
    image: cert1,
  },
  {
    id: 2,
    title:
      "Inspect Rich Documents with Gemini Multimodality and Multimodal RAG",
    issuer: "Google Cloud",
    category: "Machine Learning & AI",
    level: "Intermediate",
    image: cert2,
  },
  {
    id: 3,
    title:
      "Build Real World AI Applications with Gemini and Imagen",
    issuer: "Google Cloud",
    category: "Machine Learning & AI",
    level: "Introductory",
    image: cert3,
  },
  {
    id: 4,
    title: "UI/UX Course Completion Certificate",
    issuer: "TuteDude",
    category: "UI/UX Designing",
    level: "Intermediate",
    image: cert4,
  },
  {
    id: 5,
    title:
      "AI Days 2025 Certificate of Participation",
    issuer: "Swecha",
    category: "Machine Learning & AI",
    level: "Intermediate",
    image: cert5,
  },
  {
    id: 6,
    title:
      "Certificate of Completion of UI/UX Assignment",
    issuer: "LearnTube",
    category: "UI/UX Assignment",
    level: "Introductory",
    image: cert6,
    },
    {
        id: 7,
        title:
            "Certificate of Participation",
        issuer: "MRCE-IIC",
        category: "Agriculture",
        level: "Introductory",
        image: cert7,
    },
];

export function CertificatesPage() {
  const [selectedCert, setSelectedCert] =
    useState<Certificate | null>(null);
  const { theme } = useTheme();

  return (
    <div
      className="min-h-screen pt-32 pb-20 px-6"
      style={{
        background:
          theme === "dark"
            ? "linear-gradient(to bottom, #000000 0%, #0a0a0a 50%, #000000 100%)"
            : "linear-gradient(to bottom, #FFFFFF 0%, #F5F5F5 50%, #FFFFFF 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <Award size={40} style={{ color: "#FF6B35" }} />
            <h1
              className="tracking-tight"
              style={{
                background:
                  "linear-gradient(135deg, #FF6B35 0%, #FF8C42 50%, #D84315 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Certifications & Achievements
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-2xl mx-auto"
            style={{
              color:
                theme === "dark"
                  ? "rgba(255, 255, 255, 0.7)"
                  : "rgba(0, 0, 0, 0.7)",
            }}
          >
            Professional certifications and skill badges earned
            through continuous learning and development in AI
            and Machine Learning technologies.
          </motion.p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1 * index,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -10 }}
              className="group relative cursor-pointer"
              onClick={() => setSelectedCert(cert)}
            >
              {/* Certificate Card */}
              <div
                className="relative overflow-hidden rounded-2xl border transition-all duration-500"
                style={{
                  background:
                    theme === "dark"
                      ? "linear-gradient(135deg, rgba(255, 107, 53, 0.05) 0%, rgba(0, 0, 0, 0.8) 100%)"
                      : "linear-gradient(135deg, rgba(255, 107, 53, 0.05) 0%, rgba(255, 255, 255, 0.9) 100%)",
                  borderColor:
                    theme === "dark"
                      ? "rgba(255, 107, 53, 0.2)"
                      : "rgba(255, 107, 53, 0.3)",
                  boxShadow:
                    theme === "dark"
                      ? "0 10px 40px rgba(255, 107, 53, 0.1)"
                      : "0 10px 40px rgba(0, 0, 0, 0.1)",
                }}
              >
                {/* Certificate Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  <motion.img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-contain"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  />

                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(255, 107, 53, 0.9) 0%, rgba(216, 67, 21, 0.9) 100%)",
                    }}
                  >
                    <motion.div
                      initial={{ scale: 0.8 }}
                      whileHover={{ scale: 1 }}
                      className="text-white text-center"
                    >
                      <ExternalLink
                        size={32}
                        className="mx-auto mb-2"
                      />
                      <p>Click to View</p>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Certificate Info */}
                <div className="p-6">
                  {/* Badge Level */}
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="px-3 py-1 rounded-full text-xs uppercase tracking-wider"
                      style={{
                        background:
                          cert.level === "Intermediate"
                            ? "linear-gradient(135deg, #FF8C42 0%, #FF6B35 100%)"
                            : "linear-gradient(135deg, #4285f4 0%, #34a853 100%)",
                        color: "#FFFFFF",
                      }}
                    >
                      {cert.level}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="mb-2 line-clamp-2 min-h-[3rem]"
                    style={{
                      color:
                        theme === "dark"
                          ? "#FFFFFF"
                          : "#1a1a1a",
                    }}
                  >
                    {cert.title}
                  </h3>

                  {/* Issuer & Category */}
                  <div className="space-y-1">
                    <p
                      className="text-sm"
                      style={{
                        color:
                          theme === "dark"
                            ? "rgba(255, 255, 255, 0.6)"
                            : "rgba(0, 0, 0, 0.6)",
                      }}
                    >
                      <span style={{ color: "#FF6B35" }}>
                        Issued by:
                      </span>{" "}
                      {cert.issuer}
                    </p>
                    <p
                      className="text-sm"
                      style={{
                        color:
                          theme === "dark"
                            ? "rgba(255, 255, 255, 0.5)"
                            : "rgba(0, 0, 0, 0.5)",
                      }}
                    >
                      {cert.category}
                    </p>
                  </div>
                </div>

                {/* Animated Border Glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  style={{
                    boxShadow:
                      "0 0 30px rgba(255, 107, 53, 0.5), inset 0 0 30px rgba(255, 107, 53, 0.2)",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div
            className="text-center p-8 rounded-2xl border"
            style={{
              background:
                theme === "dark"
                  ? "rgba(255, 107, 53, 0.05)"
                  : "rgba(255, 107, 53, 0.05)",
              borderColor:
                theme === "dark"
                  ? "rgba(255, 107, 53, 0.2)"
                  : "rgba(255, 107, 53, 0.3)",
            }}
          >
            <div
              className="text-5xl mb-2"
              style={{
                background:
                  "linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {certificates.length}
            </div>
            <p
              style={{
                color:
                  theme === "dark"
                    ? "rgba(255, 255, 255, 0.6)"
                    : "rgba(0, 0, 0, 0.6)",
              }}
            >
              Certifications
            </p>
          </div>

          <div
            className="text-center p-8 rounded-2xl border"
            style={{
              background:
                theme === "dark"
                  ? "rgba(255, 140, 66, 0.05)"
                  : "rgba(255, 140, 66, 0.05)",
              borderColor:
                theme === "dark"
                  ? "rgba(255, 140, 66, 0.2)"
                  : "rgba(255, 140, 66, 0.3)",
            }}
          >
            <div
              className="text-5xl mb-2"
              style={{
                background:
                  "linear-gradient(135deg, #FF8C42 0%, #D84315 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              100%
            </div>
            <p
              style={{
                color:
                  theme === "dark"
                    ? "rgba(255, 255, 255, 0.6)"
                    : "rgba(0, 0, 0, 0.6)",
              }}
            >
              Google Cloud
            </p>
          </div>

          <div
            className="text-center p-8 rounded-2xl border"
            style={{
              background:
                theme === "dark"
                  ? "rgba(216, 67, 21, 0.05)"
                  : "rgba(216, 67, 21, 0.05)",
              borderColor:
                theme === "dark"
                  ? "rgba(216, 67, 21, 0.2)"
                  : "rgba(216, 67, 21, 0.3)",
            }}
          >
            <div
              className="text-5xl mb-2"
              style={{
                background:
                  "linear-gradient(135deg, #D84315 0%, #8B2500 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              AI/ML
            </div>
            <p
              style={{
                color:
                  theme === "dark"
                    ? "rgba(255, 255, 255, 0.6)"
                    : "rgba(0, 0, 0, 0.6)",
              }}
            >
              Specialization
            </p>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{
              background: "rgba(0, 0, 0, 0.95)",
              backdropFilter: "blur(10px)",
            }}
          >
            {/* Close Button */}
            <motion.button
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              whileHover={{ scale: 1.1, rotate: 90 }}
              onClick={() => setSelectedCert(null)}
              className="absolute top-6 right-6 p-3 rounded-full z-10"
              style={{
                background:
                  "linear-gradient(135deg, #FF6B35 0%, #D84315 100%)",
                color: "#FFFFFF",
              }}
            >
              <X size={24} />
            </motion.button>

            {/* Certificate Image */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{
                type: "spring",
                damping: 25,
                stiffness: 300,
              }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full h-auto"
                />
              </div>

              {/* Certificate Info Overlay */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-center"
              >
                <h2 className="text-white text-2xl mb-2">
                  {selectedCert.title}
                </h2>
                <p className="text-white/60">
                  {selectedCert.issuer} • {selectedCert.level}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}