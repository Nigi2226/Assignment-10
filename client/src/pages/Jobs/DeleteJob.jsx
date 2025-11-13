import { useNavigate, useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiAlertTriangle } from 'react-icons/fi';
import useAxios from '../../hooks/useAxios';
import LoadingSpinner from '../../components/LoadingSpinner';
import { formatDate } from '../../utils/formatters';
import './Jobs.css';

function DeleteJob() {
  const { jobId } = useParams();
  const axios = useAxios();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: job,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['job', jobId],
    queryFn: async () => {
      const response = await axios.get(`/jobs/${jobId}`);
      return response.data.data;
    },
  });

  const mutation = useMutation({
    mutationFn: async () => {
      await axios.delete(`/jobs/${jobId}`);
    },
    onSuccess: () => {
      toast.success('Job removed successfully.');
      queryClient.invalidateQueries({ queryKey: ['jobs', 'all'] });
      queryClient.invalidateQueries({ queryKey: ['jobs', 'latest'] });
      queryClient.invalidateQueries({ queryKey: ['jobs', 'mine'] });
      navigate('/my-added-jobs', { replace: true });
    },
    onError: (error) => {
      const message =
        error?.response?.data?.message ??
        'We could not delete this job at the moment. Please try again.';
      toast.error(message);
    },
  });

  if (isLoading) {
    return (
      <div className="container">
        <LoadingSpinner label="Loading job" />
      </div>
    );
  }

  if (isError || !job) {
    return (
      <div className="container jobs-empty">
        We couldn&apos;t locate this job. It may have already been removed.
      </div>
    );
  }

  return (
    <div className="container jobs-page">
      <header className="jobs-header">
        <div>
          <h1 className="section-heading">Delete job</h1>
          <p className="section-subheading">
            This action is irreversible. Accepted tasks associated with this job will also be
            removed.
          </p>
        </div>
      </header>

      <div className="card" style={{ gap: '1.5rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            color: 'var(--color-accent)',
          }}
        >
          <FiAlertTriangle size={24} />
          <span>
            You are about to permanently delete{' '}
            <strong style={{ color: 'var(--color-text)' }}>{job.title}</strong>.
          </span>
        </div>
        <p style={{ color: 'var(--color-muted)' }}>
          Posted by {job.postedBy} on {formatDate(job.postedAt)}
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn"
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? 'Deleting…' : 'Confirm delete'}
          </button>
          <Link to={`/update-job/${job._id}`} className="btn btn-secondary">
            Go back to editing
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DeleteJob;


