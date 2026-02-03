import { motion } from 'framer-motion'
import Timeline from '../components/Timeline'
import SectionDivider from '../components/SectionDivider'
import { portfolioData } from '../data/portfolioData'

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <div className="min-h-screen py-20 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              About Me
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </motion.div>

          {/* Career Objective */}
          <motion.div
            variants={itemVariants}
            className="glass-light dark:bg-gray-900/60 dark:border-gray-700 dark:backdrop-blur-xl rounded-2xl p-8 mb-12 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
          >
            {/* Animated gradient background */}
            <motion.div
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                repeatType: 'loop',
              }}
              className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[length:200%_auto]"
            />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3 text-gray-900 dark:text-gray-100">
                <motion.span
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  className="text-4xl"
                >
                  🎯
                </motion.span>
                Career Objective
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {portfolioData.about.objective}
              </p>
            </div>
          </motion.div>

          <SectionDivider />

          {/* Education Timeline */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-12 text-center">
              🎓 Education
            </h2>
            <Timeline items={portfolioData.about.education} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default About
