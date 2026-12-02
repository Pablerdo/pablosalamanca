import { NavLink } from 'react-router-dom';
import './Nav.css';
import { posts } from '../posts';

export default function Nav() {
  return (
      <nav className="Site-nav">
        <NavLink to="/" end className={({ isActive }) => 'Site-nav-link' + (isActive ? ' active' : '')}>
          Home
        </NavLink>
        <NavLink to="/photos" className={({ isActive }) => 'Site-nav-link' + (isActive ? ' active' : '')}>
          Photos
        </NavLink>
        {posts.length > 0 && (
            <NavLink to="/blog" className={({ isActive }) => 'Site-nav-link' + (isActive ? ' active' : '')}>
              Blog
            </NavLink>
        )}
      </nav>
  );
}
