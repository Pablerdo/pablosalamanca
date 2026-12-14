import Nav from '../components/Nav';
import { photos } from '../photos';

export default function Photos() {
  return (
      <div className="Page-wrapper">
        <Nav />
        <div className="Photos-container">
          <div className="Photos-grid">
            {photos.map((photo) => (
                <div className="Photos-item" key={photo.src}>
                  <img src={photo.src} alt={photo.caption} decoding="async" />
                  <p className="Photos-caption">{photo.caption}</p>
                </div>
            ))}
          </div>
        </div>
      </div>
  );
}
