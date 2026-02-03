import { motion } from 'framer-motion'
import Timeline from '../components/Timeline'
import SectionDivider from '../components/SectionDivider'
import { portfolioData } from '../data/portfolioData'

const Experience = () => {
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
              Experience & Activities
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </motion.div>

          {/* Experience Timeline */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-12 text-center">
              💼 Professional Experience
            </h2>
            <Timeline items={portfolioData.experience} />
          </motion.div>

          <SectionDivider />

          {/* Extracurricular Activities */}
          <motion.div variants={itemVariants} className="mt-16">
            <h2 className="text-3xl font-bold mb-12 text-center">
              🏆 Extracurricular Activities
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {portfolioData.extracurricular.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="glass-light dark:bg-gray-900/60 dark:border-gray-700 dark:backdrop-blur-xl rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 relative group"
                >
                  {/* Activity Image */}
                  {activity.image && (
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={activity.image} 
                        alt={activity.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                  )}
                  
                  {/* Activity Details */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-3xl">{activity.icon}</span>
                      <h3 className="text-xl font-bold">{activity.title}</h3>
                    </div>
                    {activity.subtitle && (
                      <p className="text-primary font-semibold mb-2">{activity.subtitle}</p>
                    )}
                    {activity.date && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{activity.date}</p>
                    )}
                    {activity.description && (
                      <p className="text-gray-600 dark:text-gray-400">{activity.description}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Experience
