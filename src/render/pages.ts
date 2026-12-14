import { renderHeroSection } from '../sections/HeroSection';
import { renderWorkflowsSection } from '../sections/WorkflowsSection';
import { renderSkillsSection } from '../sections/SkillsSection';
import { renderFeaturedProjectSection } from '../sections/FeaturedProjectSection';
import { renderProjectsSection } from '../sections/ProjectsSection';
import { renderRecognitionSection } from '../sections/RecognitionSection';
import { renderServicesSection } from '../sections/ServicesSection';
import { renderGallerySection } from '../sections/GallerySection';
import { renderAboutSection } from '../sections/AboutSection';
import { renderContactSection } from '../sections/ContactSection';
import { renderSiteFooter, renderSiteNavigation } from '../components/SiteNavigation';
import { renderPageHubSection, renderPageIntro } from '../sections/PageHubSection';

export const pageIds = ['home', 'projects', 'workflows', 'about', 'contact'] as const;

export function renderPage(page: string): string {
  switch (page) {
    case 'projects':
      return `${renderPageIntro('Selected Projects & Proof', 'Projects, games & creative work', 'Explore playable worlds, an AI feature film in production, a live dashboard and visual concepts.')}${renderFeaturedProjectSection()}${renderProjectsSection()}${renderGallerySection()}`;
    case 'workflows':
      return `${renderPageIntro('Skills & AI Workflows', 'Skills, services and workflow engineering', 'Technical range, what I deliver, and archived multi-stage AI workflow case studies.')}${renderSkillsSection()}${renderServicesSection()}${renderWorkflowsSection()}`;
    case 'about':
      return `${renderPageIntro('About Demian', 'Technical depth meets creative AI', 'A hands-on path across IT, modern software, AI workflows and original creative technology.')}${renderAboutSection()}${renderRecognitionSection()}`;
    case 'contact':
      return `${renderPageIntro('Contact', 'Let’s build something meaningful', 'Share your idea, project or collaboration request and start a focused conversation.')}${renderContactSection()}`;
    default:
      return `${renderHeroSection()}${renderPageHubSection()}${renderFeaturedProjectSection()}`;
  }
}

export function renderDocument(page: string): string {
  const path = `/${page === 'home' ? '' : `${page}/`}`;
  return `${renderSiteNavigation(path)}${renderPage(page)}${renderSiteFooter()}`;
}
