import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Careers from './pages/Careers.jsx';
import Contact from './pages/Contact.jsx';

import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
    return (
        <div className="d-flex flex-column min-vh-100">

            <Navbar />

            <main className="flex-grow-1">
                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route path="/about" element={<About />} />

                    <Route path="/services" element={<Services />} />

                    <Route path="/portfolio" element={<Portfolio />} />

                    <Route path="/careers" element={<Careers />} />

                    <Route path="/contact" element={<Contact />} />

                    <Route path="/admin/login" element={<AdminLogin />} />

                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="*" element={<NotFound />} />

                </Routes>
            </main>

            <Footer />

        </div>
    );
}

export default App;