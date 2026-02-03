import { motion } from 'framer-motion'
import { useEffect, useState, memo } from 'react'
import PropTypes from 'prop-types'

const SkillBar = memo(({ skill, level, delay = 0 }) => {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(level)
    }, delay)
    return () => clearTimeout(timer)
  }, [level, delay])

  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="font-medium">{skill}</span>
        <span className="text-gray-600 dark:text-gray-400" aria-label={`Skill level: ${level}%`}>{level}%</span>
      </div>
      <div 
        className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden relative"
        role="progressbar"
        aria-valuenow={level}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label={`${skill} proficiency`}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${width}%` }}
          transition={{ duration: 1, delay: delay / 1000, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-primary via-purple-500 to-secondary rounded-full relative overflow-hidden"
        >
          {/* Shimmer effect */}
          <motion.div
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
        </motion.div>
      </div>
    </div>
  )
})

SkillBar.displayName = 'SkillBar'

SkillBar.propTypes = {
  skill: PropTypes.string.isRequired,
  level: PropTypes.number.isRequired,
  delay: PropTypes.number
}

export default SkillBar
