import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { memo } from 'react'
import PropTypes from 'prop-types'

const ProjectCard = memo(({ project, onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="glass-light dark:bg-gray-900/60 dark:border-gray-700 dark:backdrop-blur-xl rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
      onClick={onClick}
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden">
        {project.images && project.images.length > 0 ? (
          <img 
            src={project.images[0]} 
            alt={`Screenshot of ${project.title} project`}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="h-full bg-gradient-to-br from-primary via-purple-500 to-secondary flex items-center justify-center">
            <motion.div
              className="text-white text-6xl"
              whileHover={{ scale: 1.2, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              {project.icon || '🚀'}
            </motion.div>
          </div>
        )}
        <motion.div
          className="absolute inset-0 bg-black/20"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Project Details */}
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">
          {project.title}
        </h3>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Buttons */}
        <div className="flex gap-3">
          {project.github && (
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-200 dark:border dark:border-gray-700 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
            >
              <FaGithub />
              <span>GitHub</span>
            </motion.a>
          )}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 dark:bg-indigo-500 text-white hover:bg-indigo-500 dark:hover:bg-indigo-400 transition-colors shadow-md"
            aria-label={`View details for ${project.title}`}
          >
            <FaExternalLinkAlt aria-hidden="true" />
            <span>View Details</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
})

ProjectCard.displayName = 'ProjectCard'

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    icon: PropTypes.string,
    tech: PropTypes.arrayOf(PropTypes.string).isRequired,
    description: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(PropTypes.string),
    github: PropTypes.string,
  }).isRequired,
  onClick: PropTypes.func.isRequired,
}

export default ProjectCard
