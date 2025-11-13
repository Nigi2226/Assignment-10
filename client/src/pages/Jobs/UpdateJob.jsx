import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import useAxios from '../../hooks/useAxios';
import LoadingSpinner from '../../components/LoadingSpinner';
import './Jobs.css';

const categoryOptions = [
  'Web Development',
  'UI/UX Design',
  'Digital Marketing',
  'Graphics Designing',
  'Content Strategy',
  'Data & Analytics',
];

function UpdateJob() {
  const { jobId } = useParams();
  const axios = useAxios();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: '',
    category: categoryOptions[0],
    summary: '',
    coverImage: '',
  });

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

  useEffect(() => {
    if (job) {
      setFormData({
        title: job.title ?? '',
        category: job.category ?? categoryOptions[0],
        summary: job.summary ?? '',
        coverImage: job.coverImage ?? '',
      });
    }
  }, [job]);

  const mutation = useMutation({
    mutationFn: async (payload) => {
      const response = await axios.put(`/jobs/${jobId}`, payload);
      return response.data.data;
    },
    onSuccess: (data) => {
      toast.success('Job updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['job', jobId] });
      queryClient.invalidateQueries({ queryKey: ['jobs', 'all'] });
      queryClient.invalidateQueries({ queryKey: ['jobs', 'latest'] });
      queryClient.invalidateQueries({ queryKey: ['jobs', 'mine'] });
      navigate(`/all-jobs/${data._id}`, { replace: true });
    },
    onError: (error) => {
      const message =
        error?.response?.data?.message ??
        'We could not update this job. Please review the fields and try again.';
      toast.error(message);
    },
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    mutation.mutate(formData);
  };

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
        We couldn&apos;t locate this job for editing. It might have been removed.
      </div>
    );
  }

  return (
    <div className="container jobs-page">
      <header className="jobs-header">
        <div>
          <h1 className="section-heading">Update job</h1>
          <p className="section-subheading">
            Refine the scope, adjust visuals, or clarify the deliverables so freelancers can respond
            with confidence.
          </p>
        </div>
      </header>

      <form className="card" onSubmit={handleSubmit}>
        <label>
          Job title
          <input
            className="input"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Category
          <select
            className="select"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {categoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label>
          Summary
          <textarea
            className="input textarea"
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Cover image URL
          <input
            className="input"
            name="coverImage"
            type="url"
            value={formData.coverImage}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit" className="btn" disabled={mutation.isPending}>
          {mutation.isPending ? 'Saving changes…' : 'Save changes'}
        </button>
      </form>
    </div>
  );
}

export default UpdateJob;


