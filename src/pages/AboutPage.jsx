// FILE: frontend/src/pages/AboutPage.jsx

import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiHeart,
  FiShield,
  FiUsers,
  FiGlobe,
  FiTarget,
  FiTrendingUp,
  FiAward,
  FiClock,
  FiZap,
} from "react-icons/fi";
import Layout from "../components/layout/Layout";
import Button from "../components/common/Button";
import TeamMember from "../components/about/TeamMember";
import ValueCard from "../components/about/ValueCard";

/**
 *  Team Data
 */
const teamMembers = [
  {
    name: "Adedayo Williams",
    role: "Founder & CEO",
    bio: "Former finance professional with a passion for making financial management accessible to everyone.",
    avatar:
      "https://ui-avatars.com/api/?name=Adedayo+Williams&background=6366f1&color=fff&size=100",
    social: {
      twitter: "https://twitter.com",
      linkedin: "https://www.linkedin.com/in/adedayowilliams09/",
      github: "https://github.com/AdedayoWilliams09",
    },
  },
  {
    name: "Sarah Chen",
    role: "CTO",
    bio: "Full-stack developer with 10+ years of experience in fintech and a love for clean code.",
    avatar:
      "https://ui-avatars.com/api/?name=Sarah+Chen&background=14b8a6&color=fff&size=100",
    social: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
  },
  {
    name: "Michael Rodriguez",
    role: "Head of Product",
    bio: "Product strategist focused on creating intuitive experiences that solve real user problems.",
    avatar:
      "https://ui-avatars.com/api/?name=Michael+Rodriguez&background=f59e0b&color=fff&size=100",
    social: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    name: "Emily Park",
    role: "Lead Designer",
    bio: "Designer who believes that great design should be both beautiful and functional.",
    avatar:
      "https://ui-avatars.com/api/?name=Emily+Park&background=ec4899&color=fff&size=100",
    social: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
    },
  },
];

/**
 *  Values Data
 */
const values = [
  {
    icon: <FiHeart className="w-8 h-8" />,
    title: "Transparency",
    description:
      "We believe in complete transparency with our users. No hidden fees, no fine print, no surprises.",
  },
  {
    icon: <FiZap className="w-8 h-8" />,
    title: "Innovation",
    description:
      "We constantly push boundaries to create innovative solutions that make financial management easier.",
  },
  {
    icon: <FiUsers className="w-8 h-8" />,
    title: "Accessibility",
    description:
      "We believe everyone deserves access to great financial tools, regardless of their background or income.",
  },
  {
    icon: <FiShield className="w-8 h-8" />,
    title: "Security",
    description:
      "We treat your financial data with the same care we treat our own. Security is our top priority.",
  },
  {
    icon: <FiTarget className="w-8 h-8" />,
    title: "Empowerment",
    description:
      "We empower users to take control of their financial future through knowledge and tools.",
  },
  {
    icon: <FiAward className="w-8 h-8" />,
    title: "Excellence",
    description:
      "We strive for excellence in everything we do, from our product to our customer support.",
  },
];

/**
 *  AboutPage Component
 *
 *  Child Explanation:
 * "The About Page is like a storybook about the company.
 * It tells you who they are, what they believe in, why they started,
 * and who works there. It helps you trust them."
 *
 *  Technical Explanation:
 * "The main about page that builds trust by sharing the company's
 * mission, story, team, and values."
 */
const AboutPage = () => {
  return (
    <>
      {/*  SEO Meta Tags */}
      <Helmet>
        <title>About - FinTrack | Our Mission & Team</title>
        <meta
          name="description"
          content="Learn about FinTrack's mission to empower individuals with personal finance management tools. Meet our team and discover our core values."
        />
        <meta
          property="og:title"
          content="About - FinTrack | Our Mission & Team"
        />
        <meta
          property="og:description"
          content="Learn about FinTrack's mission to empower individuals with personal finance management tools."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <Layout>
        {/* ============ ABOUT HERO ============ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-full mb-4">
                About Us
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                About{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  FinTrack
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                We're on a mission to make personal finance accessible to
                everyone.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============ MISSION SECTION ============ */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission
              </h2>
              <div className="w-16 h-1 bg-blue-600 rounded mx-auto mb-8"></div>
              <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                To empower individuals to take control of their financial health
                through intuitive technology and data-driven insights.
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-100 dark:border-blue-800">
                <h3 className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                  Our Vision
                </h3>
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  A world where financial literacy and management is accessible
                  to all.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============ STORY SECTION ============ */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-6">
                Our Story
              </h2>
              <div className="w-16 h-1 bg-blue-600 rounded mx-auto mb-8"></div>

              <div className="space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed">
                <p>
                  FinTrack was founded in 2024 when our founder, Adedayo
                  Williams, realized that personal finance management was too
                  complicated for the average person. Despite working in finance
                  for years, Adedayo struggled to find a simple, intuitive tool
                  that could help track everyday spending and savings goals.
                </p>
                <p>
                  Determined to make a difference, Adedayo assembled a team of
                  passionate developers, designers, and financial experts to
                  build FinTrack. The goal was simple: create a tool that anyone
                  could use to understand and improve their financial health.
                </p>
                <div className="grid sm:grid-cols-3 gap-4 my-8">
                  {[
                    { number: "2024", label: "Founded" },
                    { number: "10K+", label: "Users" },
                    { number: "50M+", label: "Transactions Tracked" },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center border border-gray-200 dark:border-gray-700"
                    >
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {item.number}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {item.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
                <p>
                  Today, FinTrack helps thousands of users take control of their
                  finances. We continue to innovate and improve, always guided
                  by our mission to make financial management accessible to
                  everyone.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============ VALUES SECTION ============ */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Core Values
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                These are the principles that guide everything we do.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <ValueCard
                  key={index}
                  icon={value.icon}
                  title={value.title}
                  description={value.description}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============ TEAM SECTION ============ */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Meet the Team
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                The passionate people behind FinTrack.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member, index) => (
                <TeamMember
                  key={index}
                  name={member.name}
                  role={member.role}
                  bio={member.bio}
                  avatar={member.avatar}
                  social={member.social}
                  delay={index * 0.1}
                />
              ))}
            </div>

            {/* Join Us */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-12 text-center bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Join Our Team
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We're always looking for talented people to join our mission.
              </p>
              <Link to="/contact">
                <Button variant="outline">View Open Positions</Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ============ CTA SECTION ============ */}
        <section className="py-20 bg-blue-600 dark:bg-blue-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Ready to Take Control of Your Finances?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Join thousands of users already improving their financial health
                with FinTrack.
              </p>
              <Link to="/register">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100"
                >
                  Start Your Free Trial
                  <FiArrowRight className="ml-2 inline-block" />
                </Button>
              </Link>
              <p className="mt-4 text-blue-200 text-sm">
                No credit card required • Free forever plan available
              </p>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default AboutPage;
