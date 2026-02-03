import { motion } from 'framer-motion'
import { HiAcademicCap } from 'react-icons/hi'
import { portfolioData } from '../data/portfolioData'
import { useState } from 'react'

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null)
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <div className="min-h-screen py-20 relative overflow-hidden bg-gray-50 dark:bg-gray-950">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Certifications
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Professional certifications and achievements that validate my skills and expertise.
            </p>
          </motion.div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioData.certifications.map((cert, index) => (
              <motion.div
                key={index}
                onClick={() => cert.image && setSelectedCert(cert)}
                className={`glass-light dark:bg-gray-900/60 dark:border-gray-700 dark:backdrop-blur-xl rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group ${cert.image ? 'cursor-pointer' : ''}`}
              >
                {/* Certificate Image */}
                {cert.image && (
                  <div className="mb-4 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <img 
                      src={cert.image} 
                      alt={cert.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                )}
                
                {/* Gradient border effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                />
                <div className="relative z-10 flex items-start gap-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="p-3 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20"
                  >
                    <HiAcademicCap className="text-3xl text-primary" />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2 leading-tight">
                      {cert.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {cert.issuer}
                    </p>
                    {cert.date && (
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {cert.date}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Certificate Modal */}
      {selectedCert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full"
          >
            <div className="relative">
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 text-2xl font-bold"
              >
                ✕
              </button>
              <img
                src={selectedCert.image}
                alt={selectedCert.name}
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="mt-4 text-center text-white">
                <h3 className="text-2xl font-bold mb-2">{selectedCert.name}</h3>
                <p className="text-lg text-gray-300">{selectedCert.issuer}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default Certifications
