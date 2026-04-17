import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import HomeVariant2 from './pages/HomeVariant2';
import HomeVariant3 from './pages/HomeVariant3';
import Destinations from './pages/Destinations';
import Gallery from './pages/Gallery';
import GalleryVariant2 from './pages/GalleryVariant2';
import GalleryVariant3 from './pages/GalleryVariant3';
import About from './pages/About';
import Contact from './pages/Contact';
import Journal from './pages/Journal';
import JournalPost from './pages/JournalPost';
import Services from './pages/Services';
import Prints from './pages/Prints';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home-2" element={<HomeVariant2 />} />
          <Route path="/home-3" element={<HomeVariant3 />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/gallery-2" element={<GalleryVariant2 />} />
          <Route path="/gallery-3" element={<GalleryVariant3 />} />
          <Route path="/about" element={<About />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:id" element={<JournalPost />} />
          <Route path="/services" element={<Services />} />
          <Route path="/prints" element={<Prints />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}
