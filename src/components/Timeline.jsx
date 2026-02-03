import { motion } from 'framer-motion'

const Timeline = ({ items }) => {
  return (
    <div className="relative">
      {/* Timeline Line with gradient */}
      <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-purple-500 to-secondary rounded-full" />

      {/* Timeline Items */}
      <div className="space-y-12">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className={`relative flex items-center ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            } flex-col`}
          >
            {/* Content */}
            <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-light dark:bg-gray-900/60 dark:border-gray-700 dark:backdrop-blur-xl p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
              >
                {/* Hover gradient effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="relative z-10">
                  <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'} justify-start`}>
                    {item.icon && <span className="text-2xl">{item.icon}</span>}
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                  {item.subtitle && (
                    <p className="text-primary font-semibold mb-2">{item.subtitle}</p>
                  )}
                  {item.date && (
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{item.date}</p>
                  )}
                  {(item.cgpa || item.percentage) && (
                    <div className={`flex ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'} justify-start mb-3`}>
                      <motion.div 
                        whileHover={{ scale: 1.05 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary/20 via-purple-500/20 to-secondary/20 border border-primary/30"
                      >
                        <span className="text-xl">🏆</span>
                        <span className="font-bold text-primary dark:text-primary-light">
                          {item.cgpa ? `CGPA: ${item.cgpa}` : `Percentage: ${item.percentage}`}
                        </span>
                      </motion.div>
                    </div>
                  )}
                  {item.description && (
                    <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
                  )}
                  {item.points && (
                    <ul className={`mt-3 space-y-1 ${index % 2 === 0 ? 'md:text-right' : 'text-left'}`}>
                      {item.points.map((point, idx) => (
                        <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Circle with pulse animation */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                boxShadow: [
                  '0 0 0 0 rgba(59, 130, 246, 0.7)',
                  '0 0 0 10px rgba(59, 130, 246, 0)',
                  '0 0 0 0 rgba(59, 130, 246, 0)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'loop',
              }}
              className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 bg-gradient-to-r from-primary to-secondary rounded-full border-4 border-white dark:border-gray-900 z-10"
            />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Timeline
