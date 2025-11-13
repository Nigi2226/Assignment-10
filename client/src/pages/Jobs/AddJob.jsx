

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import useAxios from '../../hooks/useAxios';
import useAuthContext from '../../hooks/useAuth';
import './Jobs.css';

const categoryOptions = [
  'Web Development',
  'UI/UX Design',
  'Digital Marketing',
  'Graphics Designing',
  'Content Strategy',
  'Data & Analytics',
];

const initialState = {
  title: '',
  category: categoryOptions[0],
  summary: '',
  coverImage: '',
};

function AddJob() {
  const axios = useAxios();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuthContext();
  const [formData, setFormData] = useState(initialState);

  const mutation = useMutation({
    mutationFn: async (payload) => {
      const response = await axios.post('/jobs', payload);
      return response.data.data;
    },
    onSuccess: (data) => {
      toast.success('Job posted successfully!');
      queryClient.invalidateQueries({ queryKey: ['jobs', 'all'] });
      queryClient.invalidateQueries({ queryKey: ['jobs', 'latest'] });
      queryClient.invalidateQueries({ queryKey: ['jobs', 'mine'] });
      setFormData(initialState);
      navigate(`/all-jobs/${data._id}`, { replace: true });
    },
    onError: (error) => {
      const message =
        error?.response?.data?.message ?? 'Unable to post job. Please try again.';
      toast.error(message);
    },
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.title.trim() || !formData.summary.trim() || !formData.coverImage.trim()) {
      toast.error('Please fill in all required fields.');
      return;
    }

    mutation.mutate({
      ...formData,
      postedBy: user?.displayName ?? user?.email ?? 'Anonymous creator',
      userEmail: user?.email,
    });
  };

  return (
    <div className="container jobs-page">
      <header className="jobs-header">
        <div>
          <h1 className="section-heading">Create a job</h1>
          <p className="section-subheading">
            Share a concise brief, showcase visuals, and connect with experts ready to execute.
          </p>
        </div>
      </header>

      <form className="card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Job title
            <input
              className="input"
              name="title"
              type="text"
              placeholder="Design a responsive SaaS marketing site"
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
        </div>
        <label>
          Summary
          <textarea
            className="input textarea"
            name="summary"
            placeholder="Outline the scope, deliverables, timeline expectations, and any references or tools required."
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
            placeholder="https://images.unsplash.com/..."
            value={formData.coverImage}
            onChange={handleChange}
            required
          />
        </label>
        <div className="form-grid">
          <label>
            Posted by
            <input
              className="input"
              type="text"
              value={user?.displayName ?? user?.email ?? ''}
              readOnly
            />
          </label>
          <label>
            User email
            <input className="input" type="email" value={user?.email ?? ''} readOnly />
          </label>
        </div>

        <button type="submit" className="btn" disabled={mutation.isPending}>
          {mutation.isPending ? 'Publishing…' : 'Publish job'}
        </button>
      </form>
    </div>
  );
}

export default AddJob;