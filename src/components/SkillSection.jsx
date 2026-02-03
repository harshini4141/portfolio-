import { motion } from 'framer-motion'
import SkillCard from './SkillCard'

const SkillSection = ({ skills }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
      role="region"
      aria-label="Skills and expertise"
    >
      {skills.map((skillCategory, index) => (
        <SkillCard
          key={skillCategory.category}
          category={skillCategory.category}
          icon={skillCategory.icon}
          items={skillCategory.items}
          index={index}
        />
      ))}
    </motion.div>
  )
}

export default SkillSection
