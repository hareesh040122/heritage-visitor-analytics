import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import GalleryUpload from './components/GalleryUpload';
import GoogleSuccess from './GoogleSuccess';
import AIGalleryCreator from './components/AIGalleryCreator';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/gallery-upload" element={<GalleryUpload />} />
        <Route path="/ai-gallery-creator" element={<AIGalleryCreator />} />
        <Route path="/google-success" element={<GoogleSuccess />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;