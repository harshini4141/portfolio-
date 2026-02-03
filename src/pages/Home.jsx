import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa'
import ParticleBackground from '../components/ParticleBackground'
import ProfileImg from '../data/Images/Profile.jpeg'
import SEO from '../components/SEO'

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <>
      <SEO 
        title="Nitturi Harshini - AI Enthusiast & Full Stack Developer"
        description="Computer Science student specializing in AI, Python development, and React. Passionate about prompt engineering and building innovative solutions."
        keywords="Nitturi Harshini, AI Developer, Python Developer, React Developer, Prompt Engineering, Full Stack Developer"
        pathname="/"
      />
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-950">
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Dark Mode Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 dark:block hidden pointer-events-none" />
      
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center"
      >
        {/* Profile Image */}
        <motion.div
          variants={itemVariants}
          className="mb-8 flex justify-center"
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            className="relative"
          >
            {/* Glowing ring animation */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-purple-500 to-secondary blur-xl"
            />
            <div className="relative w-48 h-48 rounded-full bg-gradient-to-br from-primary via-purple-500 to-secondary p-1 shadow-2xl">
              <img 
                src={ProfileImg} 
                alt="Nitturi Harshini" 
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold mb-4"
        >
          <motion.span
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            className="bg-gradient-to-r from-primary via-purple-500 to-secondary dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent bg-[length:200%_auto] drop-shadow-md"
          >
            Nitturi Harshini
          </motion.span>
        </motion.h1>

        {/* Typing Animation */}
        <motion.div
          variants={itemVariants}
          className="text-2xl md:text-3xl font-semibold mb-6 h-12"
        >
          <TypeAnimation
            sequence={[
              'AI Enthusiast',
              2000,
              'Python Developer',
              2000,
              'Frontend Developer',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-primary dark:text-indigo-400"
          />
        </motion.div>

        {/* Introduction */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto drop-shadow-md"
        >
          Computer Science student passionate about artificial intelligence, prompt engineering, and building innovative web applications.
        </motion.p>

        {/* Social Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          <motion.a
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            href="https://www.linkedin.com/in/harshini-nitturi"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors shadow-md focus:ring-2 focus:ring-blue-400"
          >
            <FaLinkedin size={20} />
            <span>LinkedIn</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/harshini4141"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gray-800 dark:bg-gray-700 text-white hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors shadow-md border border-gray-700 focus:ring-2 focus:ring-gray-400"
          >
            <FaGithub size={20} />
            <span>GitHub</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            href="/src/data/resume.pdf"
            download="Nitturi_Harshini_Resume.pdf"
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 text-white hover:shadow-xl transition-all shadow-md focus:ring-2 focus:ring-indigo-400"
          >
            <FaDownload size={20} />
            <span>Download Resume</span>
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="mt-12"
        >
          <div className="w-6 h-10 border-2 border-primary rounded-full mx-auto flex justify-center">
            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              className="w-1 h-3 bg-primary rounded-full mt-2"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
    </>
  )
}

export default Home
