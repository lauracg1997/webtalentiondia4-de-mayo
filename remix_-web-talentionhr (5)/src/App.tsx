import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Resources from './pages/Resources';
import Pricing from './pages/Pricing';
import Demo from './pages/Demo';
import Contact from './pages/Contact';
import PortalEmpleado from './pages/PortalEmpleado';
import Marketplace from './pages/Marketplace';
import Careers from './pages/Careers';
import Partners from './pages/Partners';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/funcionalidades" element={<PortalEmpleado />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/nosotros" element={<AboutUs />} />
          <Route path="/trabaja-con-nosotros" element={<Careers />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/recursos" element={<Resources />} />
          <Route path="/precios" element={<Pricing />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/contacto" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}

