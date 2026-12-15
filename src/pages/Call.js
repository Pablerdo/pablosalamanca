import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { bookingUrl } from '../booking';

// pablosalaman.ca/call. On the live site Cloudflare redirects /call before
// the app loads (public/_redirects); this is the fallback, and what runs
// under npm start.
export default function Call() {
  useEffect(() => {
    if (bookingUrl) window.location.replace(bookingUrl);
  }, []);
  return bookingUrl ? null : <Navigate to="/" replace />;
}
