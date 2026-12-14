// Photos shown on the Photos page, newest first.
import pabloAndNing from './assets/photos/PabloAndNing.jpg';
import pikesPeak from './assets/photos/PikesPeak.jpg';
import graduation from './assets/photos/Graduation.jpg';
import freshmanYear from './assets/photos/FreshmanYear.jpg';
import pabloAtNurburgring from './assets/photos/PabloAtNurburgring.jpg';
import interPositiveCliffBooth from './assets/photos/InterPositiveCliffBoothPremiere.jpg';

export const photos = [
  {
    src: interPositiveCliffBooth,
    caption: 'The InterPositive team at the TCL Chinese Theatre for The Further Mis-Adventures of Cliff Booth.',
  },
  {
    src: pabloAndNing,
    caption: 'Ning and me at CVPR.',
  },
  {
    src: pikesPeak,
    caption: 'Pikes Peak, Philadelphia to Los Angeles in a summer.',
  },
  {
    src: graduation,
    caption: 'Graduation.',
  },
  {
    src: pabloAtNurburgring,
    caption: 'BMW M2 competition at the Nürburgring.',
  },
  {
    src: freshmanYear,
    caption: 'Freshman year.',
  },
];

// Download the photos in the background once the current page has loaded,
// so the Photos tab opens instantly. Called once from App.
export function preloadPhotos() {
  const start = () => {
    photos.forEach(({ src }) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
  };
  const whenIdle = () => (window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 3000 }) : setTimeout(start, 1000));
  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle, { once: true });
}
