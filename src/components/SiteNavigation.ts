const navigationItems = [
  { href: '/', label: 'Home' },
  { href: '/projects/', label: 'Projects' },
  { href: '/workflows/', label: 'AI Workflows' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export function renderSiteNavigation(currentPath: string): string {
  return `
    <nav class="site-nav" aria-label="Main navigation">
      <div class="container site-nav__inner">
        <a class="site-nav__brand" href="/" aria-label="AI-Techart & Dynamics home">
          <span class="site-nav__mark" aria-hidden="true">A</span>
          <span>AI-Techart <span class="text-info">&</span> Dynamics</span>
        </a>
        <div class="site-nav__links">
          ${navigationItems.map((item) => `
            <a href="${item.href}"${currentPath === item.href ? ' aria-current="page"' : ''}>
              ${item.label}
            </a>
          `).join('')}
        </div>
      </div>
    </nav>
  `;
}

export function renderSiteFooter(): string {
  return `
    <footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__brand">
          <p class="site-footer__title">AI-Techart & Dynamics</p>
          <p class="site-footer__text">
            Portfolio, technical systems, AI workflows and creative technology by Demian Lienert.
          </p>
        </div>
        <nav class="site-footer__nav" aria-label="Legal links">
          <a href="/privacy.html">Privacy Policy</a>
          <a href="/terms.html">Terms of Service</a>
          <a href="/imprint.html">Imprint</a>
        </nav>
        <a class="smd-footer-source" href="https://github.com/BlockShield-Systems/github.io" target="_blank" rel="noopener noreferrer">
          Website Source
        </a>
      </div>
    </footer>
  `;
}
