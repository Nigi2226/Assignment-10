import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { FiArrowRightCircle, FiCode, FiTrendingUp, FiUsers } from 'react-icons/fi';
import useAxios from '../../hooks/useAxios';
import LoadingSpinner from '../../components/LoadingSpinner';
import { formatDate, formatSummary } from '../../utils/formatters';
import './Home.css';

const categories = [
  {
    icon: <FiCode />,
    title: 'Web & App Development',
    description:
      'Build modern experiences with specialists in React, Next.js, mobile, and backend engineering.',
  },
  {
    icon: <FiTrendingUp />,
    title: 'Digital Marketing',
    description:
      'Scale visibility with performance marketers proficient in SEO, social ads, and growth funnels.',
  },
  {
    icon: <FiUsers />,
    title: 'Creative & Brand Strategy',
    description:
      'Collaborate with visual storytellers for brand identity, motion graphics, and UI design systems.',
  },
];

const aboutHighlights = [
  {
    title: 'Trusted by startups & enterprises',
    copy: 'Every talent profile is reviewed by our success team, ensuring you collaborate with professionals who deliver on time and exceed expectations.',
  },
  {
    title: 'Real-time collaboration workflow',
    copy: 'Keep conversations, project milestones, and deliverables in sync through intuitive dashboards crafted for remote-first teams.',
  },
  {
    title: 'Built for flexible teams',
    copy: 'Scale your capacity without the overhead. Invite collaborators, share briefs, and onboard experts in minutes.',
  },
];

function Home() {
  const axios = useAxios();
  const {
    data: latestJobs,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['jobs', 'latest'],
    queryFn: async () => {
      const response = await axios.get('/jobs/latest', {
        params: { limit: 6 },
      });
      return response.data.data ?? [];
    },
  });

  return (
    <div className="home-page">
      <section className="home-hero container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-badge"
          >
            Your marketplace for reliable on-demand expertise
          </motion.div>
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
          >
            Hire smarter, deliver faster, scale with confidence.
          </motion.h1>
          <motion.p
            className="hero-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Freelance MarketPlace is where product leaders, agencies, and
            founders connect with trusted specialists. Post a job, discover
            curated talent, and align on deliverables with a workflow designed
            for clarity.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <Link to="/all-jobs" className="btn">
              Explore opportunities
            </Link>
            <Link to="/add-job" className="btn btn-secondary">
              Create a job brief
            </Link>
          </motion.div>
        </div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          <motion.div
            animate={{ rotate: [0, 2, -2, 0] }}
            transition={{ repeat: Infinity, duration: 6 }}
          >
            <svg
              width="220"
              height="160"
              viewBox="0 0 220 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="10"
                y="10"
                width="200"
                height="120"
                rx="22"
                fill="rgba(255,255,255,0.08)"
              />
              <rect
                x="24"
                y="26"
                width="172"
                height="20"
                rx="8"
                fill="rgba(255,255,255,0.16)"
              />
              <rect
                x="24"
                y="62"
                width="120"
                height="12"
                rx="6"
                fill="rgba(255,255,255,0.3)"
              />
              <rect
                x="24"
                y="82"
                width="148"
                height="12"
                rx="6"
                fill="rgba(255,255,255,0.22)"
              />
              <rect
                x="24"
                y="102"
                width="94"
                height="12"
                rx="6"
                fill="rgba(255,255,255,0.22)"
              />
            </svg>
          </motion.div>
          <div className="hero-statistics">
            <motion.div
              className="hero-stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <strong>12k+</strong>
              Projects delivered
            </motion.div>
            <motion.div
              className="hero-stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              <strong>4.9★</strong>
              Average review
            </motion.div>
            <motion.div
              className="hero-stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
            >
              <strong>48hr</strong>
              Matchmaking speed
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="container home-section" aria-label="Latest jobs">
        <div className="home-section-header">
          <div>
            <h2 className="section-heading">Fresh opportunities</h2>
            <p className="section-subheading">
              Discover the most recent briefs shared by teams ready to collaborate.
            </p>
          </div>
          <div className="home-section-actions">
            <Link to="/all-jobs" className="btn btn-secondary">
              View all jobs
            </Link>
          </div>
        </div>
        {isLoading ? (
          <LoadingSpinner label="Loading latest jobs" />
        ) : isError ? (
          <div className="empty-state">
            We couldn&apos;t load the latest jobs right now. Please try again shortly.
          </div>
        ) : latestJobs?.length ? (
          <div className="grid grid-3">
            {latestJobs.map((job) => (
              <motion.article
                key={job._id}
                className="card job-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="job-card-header">
                  <h3 className="job-card-title">{job.title}</h3>
                  <span className="badge">{job.category}</span>
                </div>
                <p className="job-card-meta">
                  Posted by <strong>{job.postedBy}</strong> on {formatDate(job.postedAt)}
                </p>
                <p className="job-card-summary">{formatSummary(job.summary, 160)}</p>
                <Link
                  to={`/all-jobs/${job._id}`}
                  className="btn btn-secondary"
                  aria-label="View job details"
                >
                  View details
                </Link>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            No jobs have been posted yet. Be the first to share an opportunity!
          </div>
        )}
      </section>

      <section className="container home-section" aria-label="Top categories">
        <div>
          <h2 className="section-heading">Top categories</h2>
          <p className="section-subheading">
            Specialised squads ready to join your roadmap. Unified button styling, consistent
            layout, remarkable outcomes.
          </p>
        </div>
        <div className="categories-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.title}>
              <div className="category-card-icon">{category.icon}</div>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <Link to="/all-jobs" className="btn btn-secondary">
                Browse talent <FiArrowRightCircle />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="container home-section" aria-label="About the platform">
        <div>
          <h2 className="section-heading">Why Freelance MarketPlace</h2>
          <p className="section-subheading">
            We combine curated talent with streamlined collaboration tools so teams can deliver
            their boldest ideas without friction.
          </p>
        </div>
        <div className="about-grid">
          {aboutHighlights.map((item) => (
            <article className="about-card" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;


