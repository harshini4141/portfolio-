import { motion } from 'framer-motion'

const SectionDivider = () => {
  return (
    <div className="flex items-center justify-center my-12">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="h-1 w-32 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: 'loop',
        }}
        className="mx-4 w-3 h-3 bg-gradient-to-r from-primary to-secondary rounded-full"
      />
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="h-1 w-32 bg-gradient-to-r from-transparent via-secondary to-transparent rounded-full"
      />
    </div>
  )
}

export default SectionDivider
