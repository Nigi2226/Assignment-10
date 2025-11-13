import { useMemo } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiCheckCircle, FiExternalLink, FiShield } from 'react-icons/fi';
import useAxios from '../../hooks/useAxios';
import LoadingSpinner from '../../components/LoadingSpinner';
import useAuthContext from '../../hooks/useAuth';
import { formatDate } from '../../utils/formatters';
import './Jobs.css';

function JobDetails() {
  const { jobId } = useParams();
  const axios = useAxios();
  const { user } = useAuthContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const {
    data: job,
    isLoading: jobLoading,
    isError: jobError,
  } = useQuery({
    queryKey: ['job', jobId],
    queryFn: async () => {
      const response = await axios.get(`/jobs/${jobId}`);
      return response.data.data;
    },
  });

  const {
    data: acceptedTasks = [],
    isLoading: acceptedLoading,
  } = useQuery({
    queryKey: ['acceptedTasks', user?.email],
    queryFn: async () => {
      const response = await axios.get('/accepted-tasks', {
        params: { workerEmail: user?.email },
      });
      return response.data.data ?? [];
    },
    enabled: Boolean(user?.email),
  });

  const hasAccepted = useMemo(
    () => acceptedTasks.some((task) => task.jobId === jobId),
    [acceptedTasks, jobId],
  );

  const acceptMutation = useMutation({
    mutationFn: async () => {
      const response = await axios.post(`/jobs/${jobId}/accept`);
      return response.data.data;
    },
    onSuccess: (data) => {
      toast.success('Job added to your accepted tasks.');
      queryClient.invalidateQueries({ queryKey: ['acceptedTasks', user?.email] });
      queryClient.invalidateQueries({ queryKey: ['job', jobId] });
      if (data?._id) {
        navigate('/my-accepted-tasks', { replace: false });
      }
    },
    onError: (error) => {
      const message =
        error?.response?.data?.message ??
        'We could not accept this job at the moment. Please try again.';
      toast.error(message);
    },
  });

  if (jobLoading || acceptedLoading) {
    return (
      <div className="container">
        <LoadingSpinner label="Loading job details" />
      </div>
    );
  }

  if (jobError || !job) {
    return (
      <div className="container jobs-empty">
        We couldn&apos;t find this job. It might have been removed.
      </div>
    );
  }

  const isOwner = job.userEmail === user?.email;

  return (
    <div className="container jobs-page">
      <header className="jobs-header">
        <div>
          <h1 className="section-heading">{job.title}</h1>
          <p className="section-subheading">
            Published by <strong>{job.postedBy}</strong> on {formatDate(job.postedAt)}
          </p>
        </div>
        <div className="jobs-filters">
          {isOwner ? (
            <span className="badge">
              <FiShield /> You posted this job
            </span>
          ) : null}
          <Link to="/all-jobs" className="btn btn-secondary">
            Back to listings
          </Link>
        </div>
      </header>

      <article className="card" style={{ gap: '2rem' }}>
        {job.coverImage ? (
          <img
            src={job.coverImage}
            alt={job.title}
            style={{ width: '100%', maxHeight: '360px', objectFit: 'cover', borderRadius: '18px' }}
          />
        ) : null}
        <div className="job-card-meta">
          <span className="badge">{job.category}</span>
        </div>
        <div>
          <h2>Brief</h2>
          <p style={{ lineHeight: 1.8, color: 'var(--color-text)' }}>{job.summary}</p>
        </div>
        <div
          style={{
            display: 'grid',
            gap: '1.25rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          }}
        >
          <div className="about-card">
            <h4>Client</h4>
            <p>{job.postedBy}</p>
          </div>
          <div className="about-card">
            <h4>Contact Email</h4>
            <p>{job.userEmail}</p>
          </div>
          <div className="about-card">
            <h4>Published</h4>
            <p>{formatDate(job.postedAt)}</p>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ color: 'var(--color-muted)' }}>
            Secure acceptance ensures the owner is notified instantly and your dashboard updates in
            real time.
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {isOwner ? (
              <>
                <Link to={`/update-job/${job._id}`} className="btn btn-secondary">
                  Edit job <FiExternalLink />
                </Link>
                <Link to={`/delete-job/${job._id}`} className="btn btn-secondary">
                  Remove job
                </Link>
              </>
            ) : (
              <button
                type="button"
                className="btn"
                onClick={() => acceptMutation.mutate()}
                disabled={hasAccepted || acceptMutation.isPending}
              >
                <FiCheckCircle />
                {hasAccepted ? 'Already accepted' : 'Accept this job'}
              </button>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export default JobDetails;


