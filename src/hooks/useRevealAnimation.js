import { useEffect } from 'react';

const REVEAL_SELECTOR =
  '.reveal:not(.visible), .reveal-right:not(.visible), .reveal-left:not(.visible), .reveal-scale:not(.visible), .stagger-children:not(.visible)';

const FALLBACK_SELECTOR = '.reveal:not(.visible), .stagger-children:not(.visible)';

export function useRevealAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '50px', threshold: 0.05 }
    );

    const observeElements = () => {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => observer.observe(el));
    };

    observeElements();

    const mutationObserver = new MutationObserver(observeElements);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const fallbackTimer = setTimeout(() => {
      observeElements();
      document.querySelectorAll(FALLBACK_SELECTOR).forEach((el) => el.classList.add('visible'));
    }, 2500);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, []);
}
