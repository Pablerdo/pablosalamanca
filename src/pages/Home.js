import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import SchoolIcon from '@mui/icons-material/School';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import profilePhoto from '../assets/chillaxedPablo.JPG';
import arduinoLogo from '../assets/arduino_logo.png';
import hacksterLogo from '../assets/hackster_logo.png';
import Nav from '../components/Nav';

// Newest first. Papers are dated by their conference.
const news = [
  {
    title: 'ID-V2V: Identity-Preserving Video Restylization',
    href: 'https://arxiv.org/abs/2607.22830',
    meta: 'Y. Xu, M. He, P. Salamanca, L. Ma, Y. Kant, E. Steven, P. Debevec, N. Yu — SIGGRAPH Asia 2026',
  },
  {
    title: 'Future-Gen 2026: The 10 Names Shaping AI Filmmaking',
    href: 'https://thelaglobe.com/future-gen-2026',
    meta: 'The LA Globe — November 2026',
  },
  {
    title: 'DiffHDR: Re-Exposing LDR Videos with Video Diffusion Models',
    href: 'https://arxiv.org/abs/2604.06161',
    meta: 'Z. Yu, L. Ma, M. He, L. Isikdogan, Y. Xu, D. Smirnov, P. Salamanca, D. Mi, et al. — ECCV 2026',
  },
  {
    title: 'Interview on Planeta Infinita',
    href: 'https://www.infinita.cl/programas/planeta-infinita/2026/09/09/planeta-infinita-22-de-agosto-del-2026.html',
    meta: 'Radio Infinita (Chile) — August 2026 · starts at 35:33',
  },
  {
    title: 'El chileno que trabaja en Hollywood uniendo el cine con la inteligencia artificial',
    href: '/press/el-mercurio-2026-08-12-article.jpg',
    meta: 'El Mercurio (Chile), front page — August 2026',
    links: [
      { label: 'original', href: 'https://digital.elmercurio.com/2026/08/12/C/BV4LTNE4' },
    ],
    thumbs: [
      {
        src: '/press/el-mercurio-2026-08-12-front-page-thumb.jpg',
        href: '/press/el-mercurio-2026-08-12-front-page.jpg',
        alt: 'El Mercurio front page, August 12, 2026',
      },
      {
        src: '/press/el-mercurio-2026-08-12-article-thumb.jpg',
        href: '/press/el-mercurio-2026-08-12-article.jpg',
        alt: 'El Mercurio article, page C10',
      },
    ],
  },
  {
    title: 'Vista4D: Video Reshooting with 4D Point Clouds',
    href: 'https://arxiv.org/abs/2604.21915',
    meta: 'K.H. Lin, Z. Liu, P. Salamanca, Y. Kant, R. Burgert, Y. Xu, K. Namekata, Y. Zhao, et al. — CVPR 2026',
  },
];

function ExternalLink({ href, className = 'Bio-inline-link', children, ...rest }) {
  return (
      <a className={className} href={href} target="_blank" rel="noreferrer" {...rest}>
        {children}
      </a>
  );
}

function Item({ item }) {
  return (
      <div className="Home-list-item">
        <p className="Home-item-title">
          <ExternalLink href={item.href}>{item.title}</ExternalLink>
        </p>
        {item.thumbs && (
            <div className="Home-thumbs">
              {item.thumbs.map((thumb) => (
                  <ExternalLink className="Home-thumb" href={thumb.href} key={thumb.src}>
                    <img src={thumb.src} alt={thumb.alt} />
                  </ExternalLink>
              ))}
            </div>
        )}
        <p className="Home-item-meta">
          {item.meta}
          {item.links?.map((link) => (
              <span key={link.href}>
                {' · '}
                <ExternalLink className="Home-item-meta-link" href={link.href}>{link.label}</ExternalLink>
              </span>
          ))}
        </p>
      </div>
  );
}

// Newest first: the first half down the left column, the rest down the right.
function ItemList({ title, items }) {
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];
  return (
      <section className="Home-list">
        <h2 className="Home-list-title">{title}</h2>
        <div className="Home-list-items">
          {columns.map((column, i) => (
              <div className="Home-list-column" key={i}>
                {column.map((item) => <Item item={item} key={item.href} />)}
              </div>
          ))}
        </div>
      </section>
  );
}

export default function Home() {
  return (
      <div className="Home-page">
        <Nav />
        <main className="Home-main">
          <div className="Home-top">
            <div className="Home-bio">
              <h1 className="Home-title">Pablo Salamanca</h1>

              <p className="Home-text">
                I am a machine learning engineer at{' '}
                <ExternalLink href="https://research.netflix.com/">Netflix</ExternalLink>, where I work on video
                models. I am passionate about their applications in film, robotics, and media. Following{' '}
                <ExternalLink href="https://www.inc.com/leila-sheridan/ben-affleck-just-sold-his-stealth-ai-startup-to-netflix-for-600-million-heres-what-it-actually-does/91315812">
                  Netflix's acquisition
                </ExternalLink>{' '}
                of InterPositive, I was brought on to be part of the team.
              </p>

              <p className="Home-text">
                Previously, I was an undergraduate in Computer Science at the{' '}
                <ExternalLink href="https://www.upenn.edu">University of Pennsylvania</ExternalLink>, within the{' '}
                <ExternalLink href="https://www.seas.upenn.edu">School of Engineering and Applied Science</ExternalLink>,
                with a minor in Engineering Entrepreneurship.
              </p>

              <div className="Home-links">
                <ExternalLink className="Scholar-button" href="/resume.html">
                  <PictureAsPdfIcon fontSize="small" />
                  Resume
                </ExternalLink>

                <span className="Home-links-divider" aria-hidden="true" />

                <div className="Home-icons">
                  <ExternalLink className="App-icon-link" href="https://scholar.google.com/citations?user=_OBxZAEAAAAJ&hl=en" aria-label="Google Scholar">
                    <SchoolIcon />
                  </ExternalLink>
                  <ExternalLink className="App-icon-link" href="https://github.com/Pablerdo" aria-label="GitHub">
                    <GitHubIcon />
                  </ExternalLink>
                  <ExternalLink className="App-icon-link" href="https://www.linkedin.com/in/pablo-salamanca-97a848134/" aria-label="LinkedIn">
                    <LinkedInIcon />
                  </ExternalLink>
                  <ExternalLink className="App-icon-link" href="https://www.youtube.com/channel/UC8zVlsl3olsvZrFF8P1vGkw" aria-label="YouTube">
                    <YouTubeIcon />
                  </ExternalLink>
                  <ExternalLink className="App-icon-link" href="https://x.com/pablosalamancal" aria-label="X (Twitter)">
                    <TwitterIcon />
                  </ExternalLink>
                  <ExternalLink className="App-icon-link" href="https://www.imdb.com/name/nm19158217/" aria-label="IMDb">
                    <svg className="App-imdb-icon" viewBox="0 0 56 28" role="img" aria-hidden="true">
                      <rect width="56" height="28" rx="4" fill="currentColor" />
                      <text x="28" y="20" textAnchor="middle" fill="#faf9f6" fontFamily="Impact, 'Arial Black', Arial, sans-serif" fontSize="17" fontWeight="900" letterSpacing="-0.3">IMDb</text>
                    </svg>
                  </ExternalLink>
                  <ExternalLink className="App-icon-link" href="https://www.hackster.io/Pablerdo/wireless-laser-gate-timing-system-for-track-and-field-ba8cd9" aria-label="Hackster">
                    <img className="App-logo-icon" src={hacksterLogo} alt="" />
                  </ExternalLink>
                  <ExternalLink className="App-icon-link" href="https://create.arduino.cc/projecthub/Pablerdo/wireless-laser-gate-timing-system-for-track-and-field-ba8cd9?ref=search&ref_id=track%20and%20field&offset=2" aria-label="Arduino Project Hub">
                    <img className="App-logo-icon" src={arduinoLogo} alt="" />
                  </ExternalLink>
                </div>
              </div>
            </div>

            <div className="profile-image-frame">
              <img src={profilePhoto} alt="Pablo Salamanca" className="profile-image" />
            </div>
          </div>

          <div className="Home-bottom">
            <ItemList title="News" items={news} />
          </div>
        </main>
      </div>
  );
}
