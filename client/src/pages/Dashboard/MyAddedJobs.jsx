import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiEdit, FiTrash2 } from 'react-icons/fi';
import useAxios from '../../hooks/useAxios';
import LoadingSpinner from '../../components/LoadingSpinner';
import { formatDate, formatSummary } from '../../utils/formatters';
import './Dashboard.css';

function MyAddedJobs() {
  const axios = useAxios();
  const queryClient = useQueryClient();

  const {
    data: jobs = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['jobs', 'mine'],
    queryFn: async () => {
      const response = await axios.get('/jobs/mine');
      return response.data.data ?? [];
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (jobId) => {
      await axios.delete(`/jobs/${jobId}`);
      return jobId;
    },
    onMutate: async (jobId) => {
      await queryClient.cancelQueries({ queryKey: ['jobs', 'mine'] });
      const previousJobs = queryClient.getQueryData(['jobs', 'mine']);
      queryClient.setQueryData(['jobs', 'mine'], (old = []) =>
        old.filter((job) => job._id !== jobId),
      );
      return { previousJobs };
    },
    onError: (error, jobId, context) => {
      if (context?.previousJobs) {
        queryClient.setQueryData(['jobs', 'mine'], context.previousJobs);
      }
      const message =
        error?.response?.data?.message ??
        'Something went wrong while removing the job. Please try again.';
      toast.error(message);
    },
    onSuccess: () => {
      toast.success('Job removed successfully.');
      queryClient.invalidateQueries({ queryKey: ['jobs', 'all'] });
      queryClient.invalidateQueries({ queryKey: ['jobs', 'latest'] });
    },
  });

  if (isLoading) {
    return (
      <div className="container">
        <LoadingSpinner label="Loading your jobs" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container dashboard-empty">
        We couldn&apos;t fetch your jobs right now. Please refresh and try again.
      </div>
    );
  }

  return (
    <div className="container dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1 className="section-heading">My added jobs</h1>
          <p className="section-subheading">
            Manage every brief you&apos;ve shared with the community. Update details or free up the
            board when roles are filled.
          </p>
        </div>
        <Link to="/add-job" className="btn">
          Post another job
        </Link>
      </header>

      {jobs.length === 0 ? (
        <div className="dashboard-empty">
          You haven&apos;t added any jobs yet. Click &ldquo;Post another job&rdquo; to create one.
        </div>
      ) : (
        <div className="dashboard-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Job</th>
                <th>Summary</th>
                <th>Posted on</th>
                <th style={{ width: '160px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id}>
                  <td>
                    <div className="dashboard-job-info">
                      {job.coverImage ? (
                        <img src={job.coverImage} alt={job.title} />
                      ) : null}
                      <div>
                        <strong>{job.title}</strong>
                        <p>{job.category}</p>
                      </div>
                    </div>
                  </td>
                  <td>{formatSummary(job.summary, 140)}</td>
                  <td>{formatDate(job.postedAt)}</td>
                  <td>
                    <div className="dashboard-actions">
                      <Link to={`/update-job/${job._id}`} className="btn btn-secondary">
                        <FiEdit /> Edit
                      </Link>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => deleteMutation.mutate(job._id)}
                        disabled={deleteMutation.isPending}
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyAddedJobs;


