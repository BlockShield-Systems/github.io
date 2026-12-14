import { renderLogoCard } from '../components/LogoCard';

export function renderHeroSection(): string {
  return `
    <header id="top" class="hero hero--home min-vh-100 d-flex align-items-center">
      <div class="container">
        <div class="row justify-content-center text-center">
          <div class="col-xl-10">
            <p class="text-uppercase text-info fw-semibold letter-spacing mb-3">
              AI-Techart & Dynamics
            </p>

            <h1 class="display-2 fw-bold mb-4 text-white">
              From Legacy to Intelligent
            </h1>

            <p class="lead text-light mb-4">
              Built on 25+ years of deep hands-on involvement across IT, software, automation, AI and creative technology. I design production-ready workflows, modern digital solutions and visually distinctive AI-driven systems.
            </p>

                        <p class="fs-5 text-secondary mb-5">
              Demian Lienert · Full-Stack Developer & Creative Technologist · AI Workflows · Web & Game Dev · Sound, Graphic & Video Design
            </p>

            <div class="d-flex flex-column flex-sm-row justify-content-center gap-3 mb-5">
              <a href="/projects/" class="btn btn-primary btn-lg px-5">
                Explore My Projects
              </a>
              <a href="/workflows/" class="btn btn-outline-light btn-lg px-5">
                Skills & AI Workflows
              </a>
            </div>

            <div class="row g-4 justify-content-center">
              ${renderLogoCard({
    image: '/images/logos/twisted4chaos.jpg',
    title: 'Twisted_4_Chaos',
    url: 'https://www.artstation.com/twisted_4_chaos',
    linkLabel: 'View ArtStation',
    description: 'Creative AI visuals, cyberpunk aesthetics, and generative art pipelines.'
  })}
              ${renderLogoCard({
    image: '/images/logos/ai-techart.webp',
    title: 'AI-Techart & Dynamics',
    url: 'https://ai-techart.com',
    linkLabel: 'Visit AI-Techart',
    description: 'Production-ready AI workflows, modern development, and intelligent digital solutions.'
  })}
              ${renderLogoCard({
    image: '/images/logos/blockshield.webp',
    title: 'BlockShield Systems',
    url: 'https://github.com/BlockShield-Systems',
    linkLabel: 'View GitHub',
    description: 'Secure smart-tech thinking, resilient system design, and technical depth with enterprise roots.'
  })}
            </div>
          </div>
        </div>
      </div>
    </header>
  `;
}
