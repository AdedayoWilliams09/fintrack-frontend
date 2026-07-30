// FILE: frontend/src/components/about/TeamMember.jsx

import { motion } from 'framer-motion';
import { FiTwitter, FiGithub, FiLinkedin } from 'react-icons/fi';

/**
 *  Team Member Component
 * 
 *  Child Explanation:
 * "This is like a baseball card for a person who works at the company.
 * It shows their face, name, job title, and links to their social media."
 * 
 *  Technical Explanation:
 * "A reusable team member card with avatar, name, role, bio, and social links."
 */
const TeamMember = ({ 
  name, 
  role, 
  bio, 
  avatar, 
  social = {}, 
  delay = 0 
}) => {
  // Social media icons mapping
  const socialIcons = {
    twitter: FiTwitter,
    github: FiGithub,
    linkedin: FiLinkedin,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700 text-center"
    >
      {/* Avatar */}
      <div className="relative w-24 h-24 mx-auto mb-4">
        <img
          src={avatar}
          alt={name}
          className="w-full h-full rounded-full object-cover border-4 border-blue-100 dark:border-blue-900/30"
          loading="lazy"
        />
      </div>

      {/* Name */}
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        {name}
      </h3>
      
      {/* Role */}
      <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-2">
        {role}
      </p>
      
      {/* Bio */}
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
        {bio}
      </p>

      {/* Social Links */}
      <div className="flex justify-center space-x-3">
        {Object.entries(social).map(([platform, url]) => {
          const Icon = socialIcons[platform];
          if (!Icon || !url) return null;
          
          return (
            <a
              key={platform}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              aria-label={`${name}'s ${platform}`}
            >
              <Icon className="w-5 h-5" />
            </a>
          );
        })}
      </div>
    </motion.div>
  );
};

export default TeamMember;