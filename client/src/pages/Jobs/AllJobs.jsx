import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { FiExternalLink } from 'react-icons/fi';
import useAxios from '../../hooks/useAxios';
import LoadingSpinner from '../../components/LoadingSpinner';
import './Jobs.css';  // Assuming shared styles

const AllJobs = () => {
  const [filters, setFilters] = useState({ category: '', search: '', page: 1, limit: 6 });
  const axios = useAxios();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['jobs', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.search) params.append('title', filters.search);  // Assuming backend supports title search; adjust if needed
      params.append('page', filters.page.toString());
      params.append('limit', filters.limit.toString());
      params.append('sort', 'desc');

      const response = await axios.get(`/api/jobs?${params}`);
      return response.data;
    },
    keepPreviousData: true,
  });

  const jobs = data?.data || [];
  const { total = 0, page = 1, limit = 0 } = data?.pagination || {};
  const totalPages = Math.ceil(total / limit);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));  // Reset to page 1 on filter
  };

  const handlePageChange = (newPage) => {
    setFilters(prev => ({ ...prev, page: newPage }));
  };

  if (isLoading && !data) {
    return (
      <div className="container jobs-page">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container jobs-page text-center py-12">
        <p className="text-red-500 mb-4">Error loading jobs: {error.message}</p>
        <button onClick={() => refetch()} className="btn">Retry</button>
      </div>
    );
  }

  return (
    <div className="container jobs-page">
      <header className="jobs-header">
        <div>
          <h1 className="section-heading">All Jobs ({total})</h1>
          <p className="section-subheading">Browse opportunities across categories.</p>
        </div>
        <Link to="/add-job" className="btn">Post a Job</Link>
      </header>

      {/* Filters */}
      <div className="card mb-6 p-4">
        <div className="form-grid">
          <input
            type="text"
            placeholder="Search jobs by title..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="input"
          />
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="select"
          >
            <option value="">All Categories</option>
            <option value="Web Development">Web Development</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Graphics Designing">Graphics Designing</option>
            <option value="Content Strategy">Content Strategy</option>
            <option value="Data & Analytics">Data & Analytics</option>
          </select>
        </div>
        <button onClick={() => refetch()} className="btn mt-2">Apply Filters</button>
      </div>

      {/* Jobs Grid */}
      {jobs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No jobs found. {filters.search || filters.category ? 'Try adjusting filters.' : 'Be the first to post one!'}</p>
          <Link to="/add-job" className="btn">Post a Job</Link>
        </div>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <div key={job._id} className="job-card card">
              <img
                src={job.coverImage}
                alt={job.title}
                className="job-cover"
                onError={(e) => { e.target.src = '/placeholder-job-image.jpg'; }}  // Fallback image
              />
              <div className="job-content">
                <span className="category-badge">{job.category}</span>
                <h3 className="job-title">{job.title}</h3>
                <p className="job-summary">{job.summary.substring(0, 150)}...</p>
                {job.budget && <p className="job-budget">Budget: ${job.budget}</p>}
                {job.location && <p className="job-location">Location: {job.location}</p>}
                <p className="job-meta">
                  Posted by {job.postedBy} on {new Date(job.postedAt).toLocaleDateString()}
                </p>
                <Link to={`/job-details/${job._id}`} className="btn btn-secondary">
                  View Details <FiExternalLink className="ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination card p-4 mt-6">
          <button
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className="btn mr-2"
          >
            Previous
          </button>
          <span className="mx-4">Page {page} of {totalPages}</span>
          <button
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPages}
            className="btn ml-2"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AllJobs; 