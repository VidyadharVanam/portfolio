import { motion } from 'motion/react';
import { Briefcase, Code, Palette, Users, Zap } from 'lucide-react';
import profileImage from 'figma:asset/d266bfc301a0d932c57eac8f077d661e99ee7ff9.png';
import { useTheme } from '../ThemeContext';
// Maxpot project preview images
import maxpotImg1 from 'figma:asset/cad1100a8e99687b5bd66e016a076fe5070881ca.png';
import maxpotImg2 from 'figma:asset/191e60469070b4c50f2059b304dcb354bd1de604.png';
import maxpotImg3 from 'figma:asset/52208a0c921bb50059cd2e6bb7baa4c938d82f1e.png';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { theme } = useTheme();
  const skills = [
    { icon: Palette, name: 'UI/UX Design', level: 95 },
    { icon: Code, name: 'Prototyping', level: 90 },
    { icon: Briefcase, name: 'Product Strategy', level: 85 },
    { icon: Users, name: 'User Research', level: 88 },
    { icon: Zap, name: 'Interaction Design', level: 92 },
  ];

  const tools = [
    'Figma',
    'Figma Make',
    'Wix Studios',
    'Framer',
    'Photoshop',
  ];

  const experiences = [
    {
      icon: Briefcase,
      company: 'Maxpot',
      role: 'Freelance Graphic Designer',
      period: 'Recent',
      description: 'Designed engaging promotional posters and visual content for a women shopping e-commerce platform, focusing on modern aesthetics and brand consistency.',
    },
  ];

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
          className="mb-24"
        >
          <h1 
            className="text-6xl md:text-8xl tracking-[0.2em] uppercase mb-6 transition-colors duration-500"
            style={{ color: theme === 'dark' ? '#FF8C42' : '#FF6B35' }}
          >
            About Me
          </h1>
          <p 
            className="text-xl md:text-2xl max-w-2xl transition-colors duration-500"
            style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
          >
            Crafting digital experiences with precision, passion, and purpose.
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-16 mb-20"
        >
          <div>
            <h2 
              className="text-4xl mb-8 tracking-wide heading-glow transition-colors duration-500"
              style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
            >
              Designer. Innovator. Storyteller.
            </h2>
            <div 
              className="space-y-6 text-lg leading-relaxed transition-colors duration-500"
              style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }}
            >
              <p>
                I'm Vidyadhar Vanam, an aspiring UI/UX designer with a passion for creating 
                experiences that blend aesthetic elegance with functional brilliance. 
                As a fresher eager to launch my career, I bring fresh perspectives and a 
                keen eye for detail to every project.
              </p>
              <p>
                My design philosophy is rooted in continuous learning, user empathy, and 
                attention to detail. I believe that great design is not just about what 
                looks good, but what works seamlessly and creates meaningful connections 
                with users. Every project is an opportunity to grow and craft something 
                that makes a difference.
              </p>
              <p>
                I've gained hands-on experience through freelance projects, where I've 
                designed engaging visual content for e-commerce platforms. When I'm not 
                designing, you'll find me exploring the latest design trends, experimenting 
                with new tools, and seeking inspiration from art and digital innovation.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <motion.div 
              className="p-8 rounded-lg cursor-pointer transition-all duration-500"
              style={{
                background: theme === 'dark' 
                  ? 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), transparent)'
                  : 'linear-gradient(to bottom right, rgba(0, 0, 0, 0.05), transparent)',
                borderWidth: '2px',
                borderStyle: 'solid',
                borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
              }}
              whileHover={{
                borderColor: '#FF8C42',
                boxShadow: '0 0 30px rgba(255, 140, 66, 0.5)',
                y: -5,
              }}
            >
              <h3 
                className="text-2xl mb-6 tracking-wider heading-glow transition-colors duration-500"
                style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
              >
                Philosophy
              </h3>
              <p 
                className="leading-relaxed transition-colors duration-500"
                style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }}
              >
                "Design is not just what it looks like and feels like. Design is how it works. 
                My mission is to create experiences that are not only visually stunning but 
                also deeply meaningful and functionally exceptional."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-lg"
              style={{ isolation: 'isolate' }}
            >
              {/* Sunset Orange smoke effect - multiple layers for depth */}
              <div className="absolute -inset-8 -z-10">
                <div className="absolute inset-0 blur-3xl opacity-60"
                  style={{
                    background: 'radial-gradient(ellipse 80% 80% at 50% 50%, #662200 0%, #4d1a00 40%, transparent 70%)',
                  }}
                />
                <div className="absolute inset-0 blur-2xl opacity-50"
                  style={{
                    background: 'radial-gradient(ellipse 60% 60% at 50% 50%, #FF8C42 0%, #D84315 30%, transparent 60%)',
                  }}
                />
              </div>
              <img 
                src={profileImage} 
                alt="Vidyadhar Vanam" 
                className="w-full h-auto object-cover relative rounded-lg"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <h2 
            className="text-4xl md:text-5xl mb-16 tracking-wider text-center heading-glow transition-colors duration-500"
            style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
          >
            Skills & Expertise
          </h2>
          <div className="space-y-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="flex items-center gap-4 mb-3">
                  <skill.icon 
                    size={24}
                    className="transition-colors duration-500"
                    style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
                  />
                  <span 
                    className="text-xl transition-colors duration-500"
                    style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.8)' }}
                  >
                    {skill.name}
                  </span>
                  <span 
                    className="ml-auto transition-colors duration-500"
                    style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
                  >
                    {skill.level}%
                  </span>
                </div>
                <div 
                  className="h-2 rounded-full overflow-hidden transition-colors duration-500"
                  style={{ background: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' }}
                >
                  <motion.div
                    className="h-full"
                    style={{
                      background: 'linear-gradient(90deg, #FF6B35 0%, #FF8C42 50%, #D84315 100%)',
                      boxShadow: '0 0 10px rgba(255, 107, 53, 0.6)',
                    }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tools */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <h2 
            className="text-4xl md:text-5xl mb-16 tracking-wider text-center heading-glow transition-colors duration-500"
            style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
          >
            Tools I Use
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ 
                  scale: 1.1, 
                  y: -5,
                  borderColor: '#FF8C42',
                  boxShadow: '0 0 20px rgba(255, 140, 66, 0.6)',
                }}
                className="px-8 py-4 rounded-lg cursor-pointer transition-all duration-500"
                style={{
                  background: theme === 'dark'
                    ? 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), transparent)'
                    : 'linear-gradient(to bottom right, rgba(0, 0, 0, 0.05), transparent)',
                  borderWidth: '2px',
                  borderStyle: 'solid',
                  borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.2)',
                }}
              >
                <span 
                  className="tracking-wider transition-colors duration-500"
                  style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.8)' }}
                >
                  {tool}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Freelance Experience */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 
            className="text-4xl md:text-5xl mb-16 tracking-wider text-center heading-glow transition-colors duration-500"
            style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
          >
            Freelance Experience
          </h2>
          <div className="max-w-4xl mx-auto">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ 
                  y: -10,
                  borderColor: '#FF8C42',
                  boxShadow: '0 0 30px rgba(255, 140, 66, 0.5), 0 10px 40px rgba(0, 0, 0, 0.3)',
                }}
                className="p-10 rounded-lg transition-all cursor-pointer duration-500"
                style={{
                  background: theme === 'dark'
                    ? 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), transparent)'
                    : 'linear-gradient(to bottom right, rgba(0, 0, 0, 0.05), transparent)',
                  borderWidth: '2px',
                  borderStyle: 'solid',
                  borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
                }}
                onClick={() => onNavigate('maxpot-showcase')}
              >
                <div className="flex items-start gap-6">
                  <experience.icon 
                    className="mt-1 transition-colors duration-500" 
                    size={48}
                    style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 
                          className="text-3xl mb-2 tracking-wide heading-glow transition-colors duration-500"
                          style={{ color: theme === 'dark' ? '#FFFFFF' : '#1a1a1a' }}
                        >
                          {experience.company}
                        </h3>
                        <p 
                          className="text-xl mb-1 transition-colors duration-500"
                          style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.8)' }}
                        >
                          {experience.role}
                        </p>
                        <p 
                          className="text-sm tracking-wider uppercase transition-colors duration-500"
                          style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)' }}
                        >
                          {experience.period}
                        </p>
                      </div>
                    </div>
                    <p 
                      className="leading-relaxed text-lg transition-colors duration-500"
                      style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' }}
                    >
                      {experience.description}
                    </p>
                    
                    {/* Project Preview Images */}
                    {experience.company === 'Maxpot' && (
                      <div className="mt-6">
                        <p 
                          className="text-sm tracking-wider uppercase mb-4 transition-colors duration-500"
                          style={{ color: theme === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)' }}
                        >
                          Project Preview
                        </p>
                        <div className="grid grid-cols-3 gap-4">
                          <motion.div 
                            className="relative aspect-[3/4] rounded-lg overflow-hidden"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          >
                            <img 
                              src={maxpotImg1} 
                              alt="Maxpot Project 1" 
                              className="w-full h-full object-cover"
                            />
                          </motion.div>
                          <motion.div 
                            className="relative aspect-[3/4] rounded-lg overflow-hidden"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          >
                            <img 
                              src={maxpotImg2} 
                              alt="Maxpot Project 2" 
                              className="w-full h-full object-cover"
                            />
                          </motion.div>
                          <motion.div 
                            className="relative aspect-[3/4] rounded-lg overflow-hidden"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          >
                            <img 
                              src={maxpotImg3} 
                              alt="Maxpot Project 3" 
                              className="w-full h-full object-cover"
                            />
                            <div 
                              className="absolute inset-0 flex items-center justify-center"
                              style={{
                                background: 'rgba(0, 0, 0, 0.5)',
                                backdropFilter: 'blur(2px)',
                              }}
                            >
                              <span 
                                className="text-3xl tracking-wider"
                                style={{ color: '#FFFFFF' }}
                              >
                                +1
                              </span>
                            </div>
                          </motion.div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
