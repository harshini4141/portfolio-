import { motion } from 'framer-motion'
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa'
import { SiHackerrank } from 'react-icons/si'
import { portfolioData } from '../data/portfolioData'
import SEO from '../components/SEO'

const Contact = () => {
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

  const contactMethods = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: portfolioData.contact.email,
      href: `mailto:${portfolioData.contact.email}`,
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'Connect with me',
      href: portfolioData.contact.linkedin,
      color: 'from-blue-600 to-blue-700',
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: 'View my code',
      href: portfolioData.contact.github,
      color: 'from-gray-700 to-gray-900',
    },
    {
      icon: SiHackerrank,
      label: 'HackerRank',
      value: 'Check my profile',
      href: portfolioData.contact.hackerrank,
      color: 'from-green-600 to-green-700',
    },
  ]

  return (
    <>
      <SEO 
        title="Contact - Nitturi Harshini | Get In Touch"
        description="Get in touch with Nitturi Harshini for collaboration opportunities, projects, or just to connect. Available on LinkedIn, GitHub, and email."
        keywords="Contact Nitturi Harshini, AI Developer Contact, Python Developer, Collaboration"
        pathname="/#contact"
      />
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
              Get In Touch
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Feel free to reach out to me for collaboration, opportunities, or just to say hello!
            </p>
          </motion.div>

          {/* Contact Methods Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                whileTap={{ scale: 0.95 }}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Contact via ${method.label}`}
                className="glass-light dark:bg-gray-900/60 dark:border-gray-700 dark:backdrop-blur-xl rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${method.color.replace('from-', 'from-').replace('to-', 'to-')})`,
                    opacity: 0.1,
                  }}
                />
                <div className="relative z-10 flex items-center gap-6">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className={`p-4 rounded-lg bg-gradient-to-br ${method.color}`}
                  >
                    <method.icon className="text-3xl text-white" />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="font-bold text-xl mb-1">{method.label}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {method.value}
                    </p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Additional Message */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center glass-light dark:bg-gray-900/60 dark:border-gray-700 dark:backdrop-blur-xl rounded-2xl p-8 max-w-2xl mx-auto"
          >
            <p className="text-lg text-gray-600 dark:text-gray-400">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Let's create something amazing together!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
    </>
  )
}

export default Contact
