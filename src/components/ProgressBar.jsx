import { motion } from 'framer-motion'

const ProgressBar = ({ name, level, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="mb-4 last:mb-0"
    >
      {/* Skill Name and Percentage */}
      <div className="flex justify-between items-center mb-2">
        <motion.span 
          className="text-sm font-semibold text-gray-700 dark:text-gray-300"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: delay + 0.1 }}
        >
          {name}
        </motion.span>
        <motion.span 
          className="text-sm font-bold text-primary dark:text-primary-light"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.4, 
            delay: delay + 0.3,
            type: "spring",
            stiffness: 200
          }}
        >
          {level}%
        </motion.span>
      </div>

      {/* Progress Bar Container */}
      <div className="relative h-3 bg-gray-200/50 dark:bg-gray-700/50 rounded-full overflow-hidden backdrop-blur-sm">
        {/* Animated Fill */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{
            duration: 1.5,
            delay: delay + 0.2,
            ease: [0.43, 0.13, 0.23, 0.96]
          }}
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary via-purple-500 to-secondary rounded-full"
          style={{
            boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)'
          }}
        >
          {/* Shimmer Effect */}
          <motion.div
            animate={{
              x: ['-100%', '200%']
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              delay: delay + 1.5
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            style={{ width: '50%' }}
          />
        </motion.div>

        {/* Glow Effect */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: delay + 0.5 }}
          className="absolute top-0 left-0 h-full blur-sm opacity-50"
          style={{
            width: `${level}%`,
            background: 'linear-gradient(to right, rgb(139, 92, 246), rgb(236, 72, 153))'
          }}
        />
      </div>
    </motion.div>
  )
}

export default ProgressBar
