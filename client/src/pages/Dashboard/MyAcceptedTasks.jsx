import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiCheck, FiXCircle } from 'react-icons/fi';
import useAxios from '../../hooks/useAxios';
import useAuthContext from '../../hooks/useAuth';
import LoadingSpinner from '../../components/LoadingSpinner';
import { formatDate, formatSummary } from '../../utils/formatters';
import './Dashboard.css';

function MyAcceptedTasks() {
  const axios = useAxios();
  const queryClient = useQueryClient();
  const { user } = useAuthContext();

  const {
    data: tasks = [],
    isLoading,
    isError,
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

  const removeMutation = useMutation({
    mutationFn: async ({ taskId }) => {
      await axios.delete(`/accepted-tasks/${taskId}`);
      return taskId;
    },
    onMutate: async ({ taskId }) => {
      await queryClient.cancelQueries({ queryKey: ['acceptedTasks', user?.email] });
      const previousTasks = queryClient.getQueryData(['acceptedTasks', user?.email]);
      queryClient.setQueryData(['acceptedTasks', user?.email], (old = []) =>
        old.filter((task) => task._id !== taskId),
      );
      return { previousTasks };
    },
    onError: (error, variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(['acceptedTasks', user?.email], context.previousTasks);
      }
      const message =
        error?.response?.data?.message ??
        'We could not update this task right now. Please try again.';
      toast.error(message);
    },
    onSuccess: (_, variables) => {
      const { reason } = variables;
      toast.success(
        reason === 'done'
          ? 'Great work! The task is marked as done.'
          : 'The task has been removed from your list.',
      );
      queryClient.invalidateQueries({ queryKey: ['jobs', 'all'] });
    },
  });

  if (isLoading) {
    return (
      <div className="container">
        <LoadingSpinner label="Loading accepted tasks" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container dashboard-empty">
        We couldn&apos;t load your accepted tasks. Please refresh and try again.
      </div>
    );
  }

  return (
    <div className="container dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1 className="section-heading">My accepted tasks</h1>
          <p className="section-subheading">
            Track the jobs you&apos;ve agreed to deliver. Update their status once done or cancel if
            plans change.
          </p>
        </div>
      </header>

      {tasks.length === 0 ? (
        <div className="dashboard-empty">
          You haven&apos;t accepted any jobs yet. Visit the All Jobs page to get started.
        </div>
      ) : (
        <>
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Job</th>
                  <th>Summary</th>
                  <th>Accepted on</th>
                  <th style={{ width: '220px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task._id}>
                    <td>
                      <div className="dashboard-job-info">
                        {task.coverImage ? (
                          <img src={task.coverImage} alt={task.jobTitle} />
                        ) : null}
                        <div>
                          <strong>{task.jobTitle}</strong>
                          <p>{task.jobOwnerName}</p>
                        </div>
                      </div>
                    </td>
                    <td>{formatSummary(task.summary, 130)}</td>
                    <td>{formatDate(task.acceptedAt)}</td>
                    <td>
                      <div className="dashboard-actions">
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() =>
                            removeMutation.mutate({ taskId: task._id, reason: 'done' })
                          }
                          disabled={removeMutation.isPending}
                        >
                          <FiCheck /> Done
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() =>
                            removeMutation.mutate({ taskId: task._id, reason: 'cancel' })
                          }
                          disabled={removeMutation.isPending}
                        >
                          <FiXCircle /> Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="dashboard-task-grid">
            {tasks.map((task) => (
              <article className="card task-card" key={task._id}>
                {task.coverImage ? (
                  <img
                    src={task.coverImage}
                    alt={task.jobTitle}
                    style={{
                      width: '100%',
                      height: '160px',
                      objectFit: 'cover',
                      borderRadius: '14px',
                    }}
                  />
                ) : null}
                <h3>{task.jobTitle}</h3>
                <p className="badge">{task.category}</p>
                <p className="job-card-summary">{formatSummary(task.summary)}</p>
                <p className="job-card-meta">Accepted on {formatDate(task.acceptedAt)}</p>
                <div className="task-card-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      removeMutation.mutate({ taskId: task._id, reason: 'done' })
                    }
                    disabled={removeMutation.isPending}
                  >
                    <FiCheck /> Done
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      removeMutation.mutate({ taskId: task._id, reason: 'cancel' })
                    }
                    disabled={removeMutation.isPending}
                  >
                    <FiXCircle /> Cancel
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default MyAcceptedTasks;


