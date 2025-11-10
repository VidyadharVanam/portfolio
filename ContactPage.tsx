import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MessageCircle, Send } from "lucide-react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import contactImage from "figma:asset/f790590f360b648ac9a610218f836e54ae9309f8.png";
import { useTheme } from "../ThemeContext";
import { WhatsAppIcon } from "../WhatsAppIcon";
import { InstagramIcon } from "../InstagramIcon";
import { projectId, publicAnonKey } from "../../utils/supabase/info";

export function ContactPage() {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-161e41a2/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error("Server error response:", data);
        
        // If message was saved to database despite email failure
        if (data.savedToDatabase) {
          throw new Error(data.error + " (Your message was saved and I'll receive it)");
        }
        
        throw new Error(data.error || data.details || "Failed to send message");
      }

      setSubmitStatus({
        type: "success",
        message: "Message sent successfully! I'll get back to you soon.",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus({ type: null, message: "" });
      }, 5000);

    } catch (error) {
      console.error("Contact form submission error:", error);
      setSubmitStatus({
        type: "error",
        message: error.message || "Failed to send message. Please try again or contact me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "vidyadharvanam64@gmail.com",
      link: "mailto:vidyadharvanam64@gmail.com",
      isWhatsApp: false,
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 73964 38712",
      link: "tel:+917396438712",
      isWhatsApp: false,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat on WhatsApp",
      link: "https://wa.me/917396438712?text=Hello%20There%2C",
      isWhatsApp: true,
    },
    {
      icon: InstagramIcon,
      label: "Instagram",
      value: "@made.byvidhu",
      link: "https://www.instagram.com/made.byvidhu",
      isWhatsApp: false,
      isInstagram: true,
    },
  ];

  return (
    <div
      className="min-h-screen pt-32 pb-20 px-6 transition-colors duration-500"
      style={{
        background:
          theme === "dark"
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
          className="mb-24 text-center"
        >
          <h1
            className="text-6xl md:text-8xl tracking-[0.2em] uppercase mb-6 heading-glow transition-colors duration-500"
            style={{
              color: theme === "dark" ? "#FFFFFF" : "#1a1a1a",
            }}
          >
            Let's Talk
          </h1>
          <p
            className="text-xl md:text-2xl max-w-2xl mx-auto transition-colors duration-500"
            style={{
              color:
                theme === "dark"
                  ? "rgba(255, 255, 255, 0.6)"
                  : "rgba(0, 0, 0, 0.6)",
            }}
          >
            Have a project in mind? Let's create something
            extraordinary together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* Contact Form and Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full"
          >
            <div
              className="p-8 rounded-lg transition-all duration-500"
              style={{
                background:
                  theme === "dark"
                    ? "linear-gradient(to bottom right, rgba(255, 255, 255, 0.05), transparent)"
                    : "linear-gradient(to bottom right, rgba(0, 0, 0, 0.03), transparent)",
                borderWidth: "2px",
                borderStyle: "solid",
                borderColor:
                  theme === "dark"
                    ? "rgba(255, 255, 255, 0.2)"
                    : "rgba(0, 0, 0, 0.15)",
              }}
            >
              <h2
                className="text-3xl mb-8 tracking-wider heading-glow transition-colors duration-500"
                style={{
                  color:
                    theme === "dark" ? "#FFFFFF" : "#1a1a1a",
                }}
              >
                Send a Message
              </h2>
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div>
                  <label
                    className="block mb-2 tracking-wide transition-colors duration-500"
                    style={{
                      color:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.8)"
                          : "rgba(0, 0, 0, 0.8)",
                    }}
                  >
                    Name
                  </label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    className="w-full transition-colors duration-500"
                    style={{
                      background:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.05)"
                          : "rgba(0, 0, 0, 0.03)",
                      borderColor:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.2)"
                          : "rgba(0, 0, 0, 0.2)",
                      color:
                        theme === "dark"
                          ? "#FFFFFF"
                          : "#1a1a1a",
                    }}
                    required
                  />
                </div>

                <div>
                  <label
                    className="block mb-2 tracking-wide transition-colors duration-500"
                    style={{
                      color:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.8)"
                          : "rgba(0, 0, 0, 0.8)",
                    }}
                  >
                    Email
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    className="w-full transition-colors duration-500"
                    style={{
                      background:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.05)"
                          : "rgba(0, 0, 0, 0.03)",
                      borderColor:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.2)"
                          : "rgba(0, 0, 0, 0.2)",
                      color:
                        theme === "dark"
                          ? "#FFFFFF"
                          : "#1a1a1a",
                    }}
                    required
                  />
                </div>

                <div>
                  <label
                    className="block mb-2 tracking-wide transition-colors duration-500"
                    style={{
                      color:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.8)"
                          : "rgba(0, 0, 0, 0.8)",
                    }}
                  >
                    Subject
                  </label>
                  <Input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        subject: e.target.value,
                      })
                    }
                    className="w-full transition-colors duration-500"
                    style={{
                      background:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.05)"
                          : "rgba(0, 0, 0, 0.03)",
                      borderColor:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.2)"
                          : "rgba(0, 0, 0, 0.2)",
                      color:
                        theme === "dark"
                          ? "#FFFFFF"
                          : "#1a1a1a",
                    }}
                    required
                  />
                </div>

                <div>
                  <label
                    className="block mb-2 tracking-wide transition-colors duration-500"
                    style={{
                      color:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.8)"
                          : "rgba(0, 0, 0, 0.8)",
                    }}
                  >
                    Message
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        message: e.target.value,
                      })
                    }
                    className="w-full min-h-[150px] transition-colors duration-500"
                    style={{
                      background:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.05)"
                          : "rgba(0, 0, 0, 0.03)",
                      borderColor:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.2)"
                          : "rgba(0, 0, 0, 0.2)",
                      color:
                        theme === "dark"
                          ? "#FFFFFF"
                          : "#1a1a1a",
                    }}
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-lg flex items-center justify-center gap-3 uppercase tracking-widest border-2 border-transparent btn-orange-hover disabled:opacity-50 transition-colors duration-500"
                  style={{
                    background:
                      theme === "dark" ? "#ffffff" : "#1a1a1a",
                    color:
                      theme === "dark" ? "#000000" : "#ffffff",
                  }}
                  whileHover={{
                    scale: 1.02,
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={18} />
                    </>
                  )}
                </motion.button>

                {/* Status Message */}
                {submitStatus.type && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-4 p-4 rounded-lg text-center ${
                      submitStatus.type === "success"
                        ? "bg-green-500/20 border border-green-500/50"
                        : "bg-red-500/20 border border-red-500/50"
                    }`}
                    style={{
                      color: submitStatus.type === "success" ? "#10B981" : "#EF4444",
                    }}
                  >
                    {submitStatus.message}
                  </motion.div>
                )}
              </form>
            </div>

            {/* Contact Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-10 relative rounded-lg"
              style={{ isolation: "isolate" }}
            >
              {/* Sunset Orange smoke effect - multiple layers for depth */}
              <div className="absolute -inset-8 -z-10">
                <div
                  className="absolute inset-0 blur-3xl opacity-60"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 80% at 50% 50%, #662200 0%, #4d1a00 40%, transparent 70%)",
                  }}
                />
                <div
                  className="absolute inset-0 blur-2xl opacity-50"
                  style={{
                    background:
                      "radial-gradient(ellipse 60% 60% at 50% 50%, #FF8C42 0%, #D84315 30%, transparent 60%)",
                  }}
                />
              </div>
              <img
                src={contactImage}
                alt="Get in touch"
                className="w-full h-auto object-cover relative rounded-lg"
              />
            </motion.div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h2
                className="text-3xl mb-8 tracking-wider heading-glow transition-colors duration-500"
                style={{
                  color:
                    theme === "dark" ? "#FFFFFF" : "#1a1a1a",
                }}
              >
                Get In Touch
              </h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.label}
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.6 + index * 0.1,
                    }}
                    whileHover={{
                      x: 10,
                      borderColor: "#FF8C42",
                      boxShadow:
                        "0 0 25px rgba(255, 140, 66, 0.5)",
                    }}
                    className="flex items-center gap-6 p-6 rounded-lg transition-all group duration-500"
                    style={{
                      background:
                        theme === "dark"
                          ? "linear-gradient(to right, rgba(255, 255, 255, 0.1), transparent)"
                          : "linear-gradient(to right, rgba(0, 0, 0, 0.05), transparent)",
                      borderWidth: "2px",
                      borderStyle: "solid",
                      borderColor:
                        theme === "dark"
                          ? "rgba(255, 255, 255, 0.2)"
                          : "rgba(0, 0, 0, 0.15)",
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-500"
                      style={{
                        background:
                          theme === "dark"
                            ? "rgba(255, 255, 255, 0.1)"
                            : "rgba(0, 0, 0, 0.08)",
                      }}
                    >
                      {info.isWhatsApp ? (
                        <WhatsAppIcon
                          size={24}
                          color={
                            theme === "dark"
                              ? "#FFFFFF"
                              : "#1a1a1a"
                          }
                        />
                      ) : info.isInstagram ? (
                        <InstagramIcon
                          size={24}
                          color={
                            theme === "dark"
                              ? "#FFFFFF"
                              : "#1a1a1a"
                          }
                        />
                      ) : (
                        <info.icon
                          size={24}
                          style={{
                            color:
                              theme === "dark"
                                ? "#FFFFFF"
                                : "#1a1a1a",
                          }}
                        />
                      )}
                    </div>
                    <div>
                      <div
                        className="text-sm tracking-wider uppercase transition-colors duration-500"
                        style={{
                          color:
                            theme === "dark"
                              ? "rgba(255, 255, 255, 0.5)"
                              : "rgba(0, 0, 0, 0.5)",
                        }}
                      >
                        {info.label}
                      </div>
                      <div
                        className="text-lg mt-1 transition-colors duration-500"
                        style={{
                          color:
                            theme === "dark"
                              ? "rgba(255, 255, 255, 0.8)"
                              : "rgba(0, 0, 0, 0.8)",
                        }}
                      >
                        {info.value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div
              className="p-8 rounded-lg transition-all duration-500"
              style={{
                background:
                  theme === "dark"
                    ? "linear-gradient(to bottom right, rgba(255, 255, 255, 0.05), transparent)"
                    : "linear-gradient(to bottom right, rgba(0, 0, 0, 0.03), transparent)",
                borderWidth: "2px",
                borderStyle: "solid",
                borderColor:
                  theme === "dark"
                    ? "rgba(255, 255, 255, 0.2)"
                    : "rgba(0, 0, 0, 0.15)",
              }}
            >
              <h3
                className="text-xl mb-6 tracking-wider heading-glow transition-colors duration-500"
                style={{
                  color:
                    theme === "dark" ? "#FFFFFF" : "#1a1a1a",
                }}
              >
                Follow Me
              </h3>
              <div className="flex gap-4">
                {[
                  {
                    icon: InstagramIcon,
                    link: "https://www.instagram.com/made.byvidhu",
                    isWhatsApp: false,
                    isInstagram: true,
                  },
                  {
                    icon: MessageCircle,
                    link: "https://wa.me/917396438712?text=Hello%20There%2C",
                    isWhatsApp: true,
                    isInstagram: false,
                  },
                  {
                    icon: Mail,
                    link: "mailto:vidyadharvanam64@gmail.com",
                    isWhatsApp: false,
                    isInstagram: false,
                  },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border-2 border-transparent hover:bg-white/20 transition-all"
                    whileHover={{
                      scale: 1.1,
                      rotate: 5,
                      borderColor: "#FF8C42",
                      boxShadow:
                        "0 0 20px rgba(255, 140, 66, 0.6)",
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social.isWhatsApp ? (
                      <WhatsAppIcon
                        size={20}
                        color={
                          theme === "dark"
                            ? "#FFFFFF"
                            : "#1a1a1a"
                        }
                      />
                    ) : social.isInstagram ? (
                      <InstagramIcon
                        size={20}
                        color={
                          theme === "dark"
                            ? "#FFFFFF"
                            : "#1a1a1a"
                        }
                      />
                    ) : (
                      <social.icon
                        size={20}
                        style={{
                          color:
                            theme === "dark"
                              ? "#FFFFFF"
                              : "#1a1a1a",
                        }}
                      />
                    )}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Map or Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 text-center"
        >
          <div
            className="p-16 rounded-lg border-2 transition-colors duration-500"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), transparent, rgba(255, 255, 255, 0.05))"
                  : "linear-gradient(to bottom right, rgba(0, 0, 0, 0.05), transparent, rgba(0, 0, 0, 0.02))",
              borderColor:
                theme === "dark"
                  ? "rgba(255, 255, 255, 0.2)"
                  : "rgba(0, 0, 0, 0.15)",
            }}
          >
            <h3
              className="text-3xl mb-6 tracking-wider transition-colors duration-500"
              style={{
                color: theme === "dark" ? "#FF8C42" : "#FF6B35",
              }}
            >
              Ready to Start Your Project?
            </h3>
            <p
              className="text-xl max-w-2xl mx-auto mb-8 transition-colors duration-500"
              style={{
                color:
                  theme === "dark"
                    ? "rgba(255, 255, 255, 0.6)"
                    : "rgba(0, 0, 0, 0.6)",
              }}
            >
              Whether you have a clear vision or just an idea,
              I'm here to help bring it to life. Let's
              collaborate and create something exceptional.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "UI/UX Design",
                "Product Design",
                "Web Designing",
              ].map((service) => (
                <motion.span
                  key={service}
                  className="px-6 py-3 rounded-full transition-all cursor-pointer border-2"
                  style={{
                    background:
                      theme === "dark"
                        ? "rgba(255, 255, 255, 0.05)"
                        : "rgba(0, 0, 0, 0.03)",
                    borderColor:
                      theme === "dark"
                        ? "rgba(255, 255, 255, 0.2)"
                        : "rgba(0, 0, 0, 0.15)",
                    color:
                      theme === "dark"
                        ? "rgba(255, 255, 255, 0.7)"
                        : "rgba(0, 0, 0, 0.7)",
                  }}
                  whileHover={{
                    borderColor: "#FF8C42",
                    boxShadow:
                      "0 0 20px rgba(255, 140, 66, 0.5)",
                    scale: 1.05,
                  }}
                >
                  {service}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}