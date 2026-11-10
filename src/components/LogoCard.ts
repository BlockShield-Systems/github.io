interface LogoCardProps {
  image: string;
  title: string;
  description: string;
  url: string;
  linkLabel: string;
}

export function renderLogoCard({ image, title, description, url, linkLabel }: LogoCardProps): string {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <a class="logo-card d-block p-4 h-100 text-center text-decoration-none" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${title}: ${linkLabel} (opens in a new tab)">
        <img
          src="${image}"
          alt="${title} logo"
          class="img-fluid brand-logo mb-3"
          loading="lazy"
          decoding="async"
        />
        <h2 class="h5 text-white fw-bold">${title}</h2>
        <p class="text-light mb-0">${description}</p>
        <span class="d-inline-block text-info mt-3">${linkLabel} <i class="bi bi-arrow-up-right" aria-hidden="true"></i></span>
      </a>
    </div>
  `;
}
