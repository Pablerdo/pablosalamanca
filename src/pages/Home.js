import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import SchoolIcon from '@mui/icons-material/School';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import profilePhoto from '../assets/chillaxedPablo.JPG';
import Nav from '../components/Nav';

export default function Home() {
  return (
      <div className="Page-wrapper">
        <Nav />
        <div className="Bio-container">
          <h1 className="App-title">Pablo Salamanca</h1>

          <div className="Bio-row">
            <div className="Bio-left">
              <p className="Bio-text">
                I am a machine learning engineer at{' '}
                <a
                    className="Bio-inline-link"
                    href="https://research.netflix.com/"
                    target="_blank"
                    rel="noreferrer"
                >
                  Netflix
                </a>
                , where I work on video models. I am passionate about their applications in film, robotics, and media. Following{' '}
                <a
                    className="Bio-inline-link"
                    href="https://www.inc.com/leila-sheridan/ben-affleck-just-sold-his-stealth-ai-startup-to-netflix-for-600-million-heres-what-it-actually-does/91315812"
                    target="_blank"
                    rel="noreferrer"
                >
                  Netflix's acquisition
                </a>{' '}
                of InterPositive, I was brought on to be part of the team.
              </p>

              <p className="Bio-text">
                Previously, I was an undergraduate in Computer Science at the{' '}
                <a
                    className="Bio-inline-link"
                    href="https://www.upenn.edu"
                    target="_blank"
                    rel="noreferrer"
                >
                  University of Pennsylvania
                </a>
                , within the{' '}
                <a
                    className="Bio-inline-link"
                    href="https://www.seas.upenn.edu"
                    target="_blank"
                    rel="noreferrer"
                >
                  School of Engineering and Applied Science
                </a>
                , with a minor in Engineering Entrepreneurship.
              </p>

              <div className="Button-row">
                <a
                    className="Scholar-button"
                    href="/resume.html"
                    target="_blank"
                    rel="noreferrer"
                >
                  <PictureAsPdfIcon fontSize="small" />
                  Resume
                </a>
                <a
                    className="Scholar-button"
                    href="https://scholar.google.com/citations?user=_OBxZAEAAAAJ&hl=en"
                    target="_blank"
                    rel="noreferrer"
                >
                  <SchoolIcon fontSize="small" />
                  Google Scholar
                </a>
              </div>

              <div className="App-icon-bar">
                <a className='App-icon-link' target='_blank' href='https://github.com/Pablerdo' rel='noreferrer'>
                  <GitHubIcon fontSize={"large"} />
                </a>
                <a className='App-icon-link' target='_blank' href='https://www.linkedin.com/in/pablo-salamanca-97a848134/' rel='noreferrer'>
                  <LinkedInIcon fontSize={"large"} />
                </a>
                <a className="App-icon-link" target='_blank' href='https://www.youtube.com/channel/UC8zVlsl3olsvZrFF8P1vGkw' rel='noreferrer'>
                  <YouTubeIcon fontSize={"large"} />
                </a>
                <a className='App-icon-link' target='_blank' href='https://create.arduino.cc/projecthub/Pablerdo/wireless-laser-gate-timing-system-for-track-and-field-ba8cd9?ref=search&ref_id=track%20and%20field&offset=2' rel='noreferrer'>
                  <img src={require('../assets/arduino_logo.png')} alt="logo" height='28' />
                </a>
                <a className='App-icon-link' target='_blank' href='https://www.hackster.io/Pablerdo/wireless-laser-gate-timing-system-for-track-and-field-ba8cd9' rel='noreferrer'>
                  <img src={require('../assets/hackster_logo.png')} alt="logo" height='28' />
                </a>
                <a className='App-icon-link' target='_blank' href='https://twitter.com/pablosalaman' rel='noreferrer'>
                  <TwitterIcon fontSize={"large"} />
                </a>
                <a className='App-icon-link' target='_blank' href='https://www.imdb.com/name/nm19158217/' rel='noreferrer' aria-label='IMDb'>
                  <svg className="App-imdb-icon" viewBox="0 0 56 28" height="28" role="img" aria-hidden="true">
                    <rect width="56" height="28" rx="4" fill="currentColor" />
                    <text x="28" y="20" textAnchor="middle" fill="#faf9f6" fontFamily="Impact, 'Arial Black', Arial, sans-serif" fontSize="17" fontWeight="900" letterSpacing="-0.3">IMDb</text>
                  </svg>
                </a>
              </div>
            </div>

            <div className="profile-image-frame">
              <img src={profilePhoto} alt="Pablo Salamanca" className="profile-image" />
            </div>
          </div>

          <div className="Papers-section">
            <h2 className="Papers-title">Papers</h2>

            <div className="Paper-item">
              <p className="Paper-title-text">
                <a className="Bio-inline-link" href="https://arxiv.org/abs/2607.22830" target="_blank" rel="noreferrer">
                  ID-V2V: Identity-Preserving Video Restylization
                </a>
              </p>
              <p className="Paper-meta">Y. Xu, M. He, P. Salamanca, L. Ma, Y. Kant, E. Steven, P. Debevec, N. Yu — SIGGRAPH Asia 2026</p>
            </div>

            <div className="Paper-item">
              <p className="Paper-title-text">
                <a className="Bio-inline-link" href="https://arxiv.org/abs/2604.06161" target="_blank" rel="noreferrer">
                  DiffHDR: Re-Exposing LDR Videos with Video Diffusion Models
                </a>
              </p>
              <p className="Paper-meta">Z. Yu, L. Ma, M. He, L. Isikdogan, Y. Xu, D. Smirnov, P. Salamanca, D. Mi, et al. — ECCV 2026</p>
            </div>

            <div className="Paper-item">
              <p className="Paper-title-text">
                <a className="Bio-inline-link" href="https://arxiv.org/abs/2604.21915" target="_blank" rel="noreferrer">
                  Vista4D: Video Reshooting with 4D Point Clouds
                </a>
              </p>
              <p className="Paper-meta">K.H. Lin, Z. Liu, P. Salamanca, Y. Kant, R. Burgert, Y. Xu, K. Namekata, Y. Zhao, et al. — CVPR 2026</p>
            </div>
          </div>

          <div className="Papers-section">
            <h2 className="Papers-title">Press</h2>

            <div className="Paper-item">
              <p className="Paper-title-text">
                <a className="Bio-inline-link" href="https://thelaglobe.com/future-gen-2026" target="_blank" rel="noreferrer">
                  Future-Gen 2026: The 10 Names Shaping AI Filmmaking
                </a>
              </p>
              <p className="Paper-meta">The LA Globe — November 2026</p>
            </div>

            <div className="Paper-item">
              <p className="Paper-title-text">
                <a className="Bio-inline-link" href="https://www.infinita.cl/programas/planeta-infinita/2026/09/09/planeta-infinita-22-de-agosto-del-2026.html" target="_blank" rel="noreferrer">
                  Interview on Planeta Infinita
                </a>
              </p>
              <p className="Paper-meta">Radio Infinita (Chile) — August 2026 · starts at 35:33</p>
            </div>

            <div className="Paper-item">
              <p className="Paper-title-text">
                <a className="Bio-inline-link" href="https://digital.elmercurio.com/2026/08/12/C/BV4LTNE4" target="_blank" rel="noreferrer">
                  El Mercurio
                </a>
              </p>
              <p className="Paper-meta">El Mercurio (Chile), front page and Espectáculos — August 2026</p>
            </div>
          </div>
        </div>
      </div>
  );
}
