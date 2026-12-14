const destinations = [
  {
    href: '/projects/',
    icon: 'bi-controller',
    eyebrow: 'Selected work',
    title: 'Projects & Creative Work',
    description: 'Explore the award-winning browser game, AI film production, live dashboard and visual concepts.',
    action: 'Explore projects',
  },
  {
    href: '/workflows/',
    icon: 'bi-diagram-3',
    eyebrow: 'Skills & systems thinking',
    title: 'Skills & AI Workflows',
    description: 'Technical range, services and archived multi-stage AI workflow case studies.',
    action: 'Explore skills & workflows',
  },
  {
    href: '/about/',
    icon: 'bi-person-badge',
    eyebrow: 'Background & recognition',
    title: 'About Demian',
    description: 'Learn about my technical background, AI practice and Genspark Genius Ambassador role.',
    action: 'Get to know me',
  },
  {
    href: '/contact/',
    icon: 'bi-chat-dots',
    eyebrow: 'Start a conversation',
    title: 'Contact',
    description: 'Have a project, workflow idea or collaboration in mind? Let’s discuss a clear next step.',
    action: 'Get in touch',
  },
];

export function renderPageHubSection(): string {
  return `
    <section class="page-hub py-5" aria-labelledby="page-hub-title">
      <div class="container">
        <div class="text-center mb-5">
          <p class="text-uppercase text-info fw-semibold letter-spacing mb-2">Explore</p>
          <h2 id="page-hub-title" class="display-5 fw-bold text-white">Choose a direction</h2>
          <p class="lead text-light mx-auto" style="max-width: 760px;">
            A clearer way to explore the work: each area has its own space, while sharing one visual identity.
          </p>
        </div>
        <div class="row g-4">
          ${destinations.map((item) => `
            <div class="col-12 col-md-6">
              <a class="hub-card d-flex flex-column h-100 p-4 p-lg-5 text-decoration-none" href="${item.href}">
                <span class="hub-card__icon mb-4"><i class="bi ${item.icon}" aria-hidden="true"></i></span>
                <span class="text-uppercase text-info fw-semibold small letter-spacing mb-2">${item.eyebrow}</span>
                <h3 class="h2 text-white fw-bold">${item.title}</h3>
                <p class="text-light flex-grow-1">${item.description}</p>
                <span class="text-info fw-semibold">${item.action} <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
              </a>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderPageIntro(eyebrow: string, title: string, description: string): string {
  return `
    <header class="page-intro">
      <div class="container">
        <p class="text-uppercase text-info fw-semibold letter-spacing mb-3">${eyebrow}</p>
        <h1 class="display-3 fw-bold text-white mb-3">${title}</h1>
        <p class="lead text-light mb-0">${description}</p>
      </div>
    </header>
  `;
}
