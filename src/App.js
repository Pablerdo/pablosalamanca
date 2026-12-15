import { useEffect } from 'react';
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Photos from './pages/Photos';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Call from './pages/Call';
import { preloadPhotos } from './photos';

function App() {
  useEffect(() => {
    preloadPhotos();
  }, []);

  return (
      <BrowserRouter>
        <div className="wrapper">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/call" element={<Call />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
  );
}

export default App;
