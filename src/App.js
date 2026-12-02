import { HashRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Photos from './pages/Photos';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

function App() {
  return (
      <HashRouter>
        <div className="wrapper">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
          </Routes>
        </div>
      </HashRouter>
  );
}

export default App;
