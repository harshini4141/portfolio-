import { Helmet } from 'react-helmet-async'
import PropTypes from 'prop-types'

const SEO = ({ 
  title = "Nitturi Harshini - AI Enthusiast & Full Stack Developer",
  description = "Computer Science student passionate about AI, Python programming, and web development. Specialized in prompt engineering, React, and building innovative solutions.",
  keywords = "Nitturi Harshini, AI Enthusiast, Python Developer, React Developer, Prompt Engineering, Web Development, Computer Science, TKR Engineering College",
  ogImage = "/og-image.jpg",
  pathname = ""
}) => {
  const siteUrl = "https://harshini-nitturi-portfolio.vercel.app"
  const fullUrl = `${siteUrl}${pathname}`

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Nitturi Harshini",
    "url": siteUrl,
    "image": `${siteUrl}/profile.jpg`,
    "sameAs": [
      "https://www.linkedin.com/in/harshini-nitturi/",
      "https://github.com/harshini4141",
      "https://www.hackerrank.com/profile/nitturiharshini"
    ],
    "jobTitle": "Python Developer Intern",
    "worksFor": {
      "@type": "Organization",
      "name": "Dabler Company"
    },
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Teegala Krishna Reddy Engineering College"
    },
    "knowsAbout": [
      "Artificial Intelligence",
      "Python Programming",
      "Prompt Engineering",
      "React Development",
      "Web Development",
      "Machine Learning",
      "Full Stack Development"
    ]
  }

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${siteUrl}${ogImage}`} />
      <meta property="og:site_name" content="Nitturi Harshini Portfolio" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={`${siteUrl}${ogImage}`} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  )
}

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
  ogImage: PropTypes.string,
  pathname: PropTypes.string
}

export default SEO
