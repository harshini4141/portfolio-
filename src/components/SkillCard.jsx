import { motion } from 'framer-motion'
import ProgressBar from './ProgressBar'

const SkillCard = ({ category, icon, items, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.43, 0.13, 0.23, 0.96]
      }}
      whileHover={{ 
        y: -8,
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      className="group relative"
    >
      {/* Glass Card */}
      <div className="relative h-full backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 rounded-2xl p-6 md:p-8 border border-white/20 dark:border-gray-700/30 shadow-xl hover:shadow-2xl transition-all duration-300">
        
        {/* Gradient Border Effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 via-purple-500/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
        
        {/* Header */}
        <motion.div 
          className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200/50 dark:border-gray-700/50"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
        >
          {/* Icon with Animation */}
          <motion.div
            whileHover={{ 
              rotate: [0, -10, 10, -10, 0],
              scale: 1.2
            }}
            transition={{ duration: 0.5 }}
            className="text-4xl filter drop-shadow-lg"
          >
            {icon}
          </motion.div>
          
          {/* Category Title */}
          <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent">
            {category}
          </h3>
        </motion.div>

        {/* Skills List */}
        <div className="space-y-1">
          {items.map((skill, idx) => (
            <ProgressBar
              key={skill.name}
              name={skill.name}
              level={skill.level}
              delay={index * 0.15 + idx * 0.1 + 0.3}
            />
          ))}
        </div>

        {/* Decorative Corner Gradient */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-2xl blur-2xl -z-10 opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-secondary/10 to-transparent rounded-2xl blur-2xl -z-10 opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </motion.div>
  )
}

export default SkillCard
