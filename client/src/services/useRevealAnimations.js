import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const revealSelector = [
  '.site-header',
  '.home-hero-content',
  '.hero-content',
  '.section-header',
  '.value-card',
  '.portfolio-card',
  '.masonry-item',
  '.stat-card',
  '.cta-panel',
  '.process-card',
  '.expect-copy',
  '.expect-section > img',
  '.service-card',
  '.team-card',
  '.testimonial-dark',
  '.contact-grid > div',
  '.whatsapp-inner',
  '.faq-card',
  '.booking-package-card',
  '.booking-showcase',
  '.booking-form',
  '.booking-highlight-card',
  '.admin-login-card',
  '.admin-sidebar',
  '.admin-topbar',
  '.admin-stat-card',
  '.admin-panel',
  '.message-card'
].join(',');

export default function useRevealAnimations() {
  const location = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observed = new WeakSet();
    let scanTimer;

    const observer = prefersReducedMotion
      ? null
      : new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
              }
            });
          },
          {
            rootMargin: '0px 0px -8% 0px',
            threshold: 0.12
          }
        );

    function scan() {
      const elements = Array.from(document.querySelectorAll(revealSelector));
      elements.forEach((element, index) => {
        if (observed.has(element)) {
          return;
        }

        observed.add(element);
        element.classList.add('reveal-on-scroll');
        element.style.setProperty('--reveal-delay', `${Math.min((index % 8) * 55, 385)}ms`);

        if (prefersReducedMotion) {
          element.classList.add('is-visible');
        } else {
          observer.observe(element);
        }
      });
    }

    function scheduleScan() {
      window.clearTimeout(scanTimer);
      scanTimer = window.setTimeout(scan, 80);
    }

    scheduleScan();

    const mutationObserver = new MutationObserver(scheduleScan);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(scanTimer);
      mutationObserver.disconnect();
      if (observer) {
        observer.disconnect();
      }
    };
  }, [location.pathname]);
}
