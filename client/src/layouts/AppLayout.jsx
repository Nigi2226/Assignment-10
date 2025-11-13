import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AppRoutes from '../routes/AppRoutes';
import ScrollToTop from '../routes/ScrollToTop';

function AppLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <ScrollToTop />
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}

export default AppLayout;

