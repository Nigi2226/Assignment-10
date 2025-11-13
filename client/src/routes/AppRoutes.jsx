import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home';
import AllJobs from '../pages/Jobs/AllJobs';
import JobDetails from '../pages/Jobs/JobDetails';
import AddJob from '../pages/Jobs/AddJob';
import UpdateJob from '../pages/Jobs/UpdateJob';
import DeleteJob from '../pages/Jobs/DeleteJob';
import MyAddedJobs from '../pages/Dashboard/MyAddedJobs';
import MyAcceptedTasks from '../pages/Dashboard/MyAcceptedTasks';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import NotFound from '../pages/NotFound';
import PrivateRoute from './PrivateRoute';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/all-jobs" element={<AllJobs />} />
      <Route element={<PrivateRoute />}>
        <Route path="/add-job" element={<AddJob />} />
        <Route path="/my-added-jobs" element={<MyAddedJobs />} />
        <Route path="/my-accepted-tasks" element={<MyAcceptedTasks />} />
        <Route path="/all-jobs/:jobId" element={<JobDetails />} />
        <Route path="/update-job/:jobId" element={<UpdateJob />} />
        <Route path="/delete-job/:jobId" element={<DeleteJob />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;

