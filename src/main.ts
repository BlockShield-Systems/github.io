import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './css/main.css';
import '../assets/css/swiss-market-dashboard-showcase.css';
import '../assets/js/swiss-market-dashboard-showcase.js';

import { renderHeroSection } from './sections/HeroSection';
import { renderWorkflowsSection } from './sections/WorkflowsSection';
import { renderSkillsSection } from './sections/SkillsSection';
import { renderFeaturedProjectSection } from './sections/FeaturedProjectSection';
import { renderProjectsSection } from './sections/ProjectsSection';
import { renderRecognitionSection } from './sections/RecognitionSection';
import { renderServicesSection } from './sections/ServicesSection';
import { renderGallerySection } from './sections/GallerySection';
import { renderAboutSection } from './sections/AboutSection';
import { renderContactSection } from './sections/ContactSection';
import { renderSiteFooter, renderSiteNavigation } from './components/SiteNavigation';
import { renderPageHubSection, renderPageIntro } from './sections/PageHubSection';

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;

if (!CONTACT_ENDPOINT) {
  throw new Error('Missing VITE_CONTACT_ENDPOINT environment variable.');
}

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');

  if (!app) {
    console.error('App root #app not found.');
    return;
  }

  const page = app.dataset.page ?? 'home';
  const pageContent = renderPage(page);
  app.innerHTML = `${renderSiteNavigation(`/${page === 'home' ? '' : `${page}/`}`)}${pageContent}${renderSiteFooter()}`;

  document.dispatchEvent(new CustomEvent('smd-showcase:ready'));

  attachSmoothScrolling();
  if (page === 'projects') initializeTransformationToggles();
  if (page === 'contact') void initializeContactForm();
});

function renderPage(page: string): string {
  switch (page) {
    case 'projects':
      return `${renderPageIntro('Selected Projects & Proof', 'Projects, games & creative work', 'Explore playable worlds, an AI film in production, a live dashboard and visual concepts.')}${renderFeaturedProjectSection()}${renderProjectsSection()}${renderGallerySection()}`;
    case 'workflows':
      return `${renderPageIntro('Agentic Workflows Hub', 'Structured AI workflows', 'Multi-stage systems, retrieval, automation and practical platform-independent workflow engineering.')}${renderWorkflowsSection()}${renderSkillsSection()}${renderServicesSection()}`;
    case 'about':
      return `${renderPageIntro('About Demian', 'Technical depth meets creative AI', 'A hands-on path across IT, modern software, AI workflows and original creative technology.')}${renderAboutSection()}${renderRecognitionSection()}`;
    case 'contact':
      return `${renderPageIntro('Contact', 'Let’s build something meaningful', 'Share your idea, project or collaboration request and start a focused conversation.')}${renderContactSection()}`;
    default:
      return `${renderHeroSection()}${renderPageHubSection()}${renderFeaturedProjectSection()}`;
  }
}

function attachSmoothScrolling(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');

      if (!href || href === '#') return;

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });
}

function initializeTransformationToggles(): void {
  const cards = document.querySelectorAll<HTMLElement>('[data-transformation-card]');

  cards.forEach((card) => {
    const buttons = card.querySelectorAll<HTMLButtonElement>('.transformation-toggle-btn');
    const stateBadge = card.querySelector<HTMLElement>('[data-transformation-state]');

    if (!buttons.length) return;

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const nextView = button.dataset.view;

        if (nextView !== 'before' && nextView !== 'after') {
          return;
        }

        card.setAttribute('data-view', nextView);

        if (stateBadge) {
          stateBadge.dataset.state = nextView;
          stateBadge.textContent = nextView === 'before' ? 'Before' : 'After';
        }

        buttons.forEach((btn) => {
          const isActive = btn.dataset.view === nextView;
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });
      });
    });
  });
}

async function initializeContactForm(): Promise<void> {
  const form = document.querySelector<HTMLFormElement>('#contact-form');
  const statusElement = document.querySelector<HTMLDivElement>('#contact-form-status');

  if (!form || !statusElement) return;

  const nameInput = form.querySelector<HTMLInputElement>('#contact-name');
  const emailInput = form.querySelector<HTMLInputElement>('#contact-email');
  const topicInput = form.querySelector<HTMLSelectElement>('#contact-topic');
  const stageInput = form.querySelector<HTMLSelectElement>('#contact-stage');
  const messageInput = form.querySelector<HTMLTextAreaElement>('#contact-message');
  const privacyCheckbox = form.querySelector<HTMLInputElement>('#contact-privacy');
  const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const websiteInput = form.querySelector<HTMLInputElement>('#website');
  const privacyFeedback = form.querySelector<HTMLElement>('.contact-check-feedback');

  if (
    !nameInput ||
    !emailInput ||
    !topicInput ||
    !stageInput ||
    !messageInput ||
    !privacyCheckbox ||
    !submitButton
  ) {
    console.error('Contact form fields are incomplete.');
    return;
  }

  const fields = [nameInput, emailInput, topicInput, stageInput, messageInput];

  fields.forEach((field) => {
    field.addEventListener('input', () => clearFieldState(field));
    field.addEventListener('change', () => clearFieldState(field));
  });

  privacyCheckbox.addEventListener('change', () => {
    clearPrivacyState(privacyCheckbox, privacyFeedback);
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    let isValid = true;

    clearStatus(statusElement);
    fields.forEach((field) => clearFieldState(field));
    clearPrivacyState(privacyCheckbox, privacyFeedback);

    if (!nameInput.value.trim()) {
      markInvalid(nameInput);
      isValid = false;
    }

    if (!emailInput.value.trim() || !isValidEmail(emailInput.value.trim())) {
      markInvalid(emailInput);
      isValid = false;
    }

    if (!topicInput.value.trim()) {
      markInvalid(topicInput);
      isValid = false;
    }

    if (!stageInput.value.trim()) {
      markInvalid(stageInput);
      isValid = false;
    }

    if (!messageInput.value.trim()) {
      markInvalid(messageInput);
      isValid = false;
    }

    if (!privacyCheckbox.checked) {
      markPrivacyInvalid(privacyCheckbox, privacyFeedback);
      isValid = false;
    }

    if (!isValid) {
      setStatusError(statusElement, 'Please complete all required fields correctly.');
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    resetStatus(statusElement);
    statusElement.textContent = 'Submitting your inquiry...';

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          topic: topicInput.value.trim(),
          stage: stageInput.value.trim(),
          message: messageInput.value.trim(),
          privacyAccepted: privacyCheckbox.checked,
          honeypot: websiteInput?.value.trim() ?? ''
        })
      });

      let result: { ok?: boolean; error?: string; message?: string } = {};

      try {
        result = (await response.json()) as {
          ok?: boolean;
          error?: string;
          message?: string;
        };
      } catch {
        result = {};
      }

      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'Submission failed.');
      }

      setStatusSuccess(
        statusElement,
        'Your inquiry was sent successfully. Thank you — I will review it and respond as appropriate.'
      );

      form.reset();
      clearPrivacyState(privacyCheckbox, privacyFeedback);
      fields.forEach((field) => clearFieldState(field));
    } catch (error) {
      console.error('Contact form submission failed:', error);

      setStatusError(
        statusElement,
        'The inquiry could not be sent right now. Please try again later or use LinkedIn as fallback.'
      );
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Send project inquiry';
    }
  });
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function markInvalid(
  element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
): void {
  element.classList.add('is-invalid');
}

function clearFieldState(
  element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
): void {
  element.classList.remove('is-invalid');
}

function markPrivacyInvalid(
  checkbox: HTMLInputElement,
  feedback?: HTMLElement | null
): void {
  checkbox.classList.add('is-invalid');

  if (feedback) {
    feedback.style.visibility = 'visible';
  }
}

function clearPrivacyState(
  checkbox: HTMLInputElement,
  feedback?: HTMLElement | null
): void {
  checkbox.classList.remove('is-invalid');

  if (feedback) {
    feedback.style.visibility = 'hidden';
  }
}

function resetStatus(statusElement: HTMLDivElement): void {
  statusElement.textContent = '';
  statusElement.classList.remove('success', 'error');
}

function clearStatus(statusElement: HTMLDivElement): void {
  resetStatus(statusElement);
}

function setStatusSuccess(statusElement: HTMLDivElement, message: string): void {
  resetStatus(statusElement);
  statusElement.textContent = message;
  statusElement.classList.add('success');
}

function setStatusError(statusElement: HTMLDivElement, message: string): void {
  resetStatus(statusElement);
  statusElement.textContent = message;
  statusElement.classList.add('error');
}
