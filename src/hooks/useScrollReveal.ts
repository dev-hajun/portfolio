import { useLayoutEffect, type RefObject } from 'react';

export function useScrollReveal(rootRef: RefObject<HTMLElement | null>, pageKey: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const targets = new Set<Element>();
    let observer: IntersectionObserver | null = null;

    function reveal(element: Element) {
      element.classList.add('is-visible');
      observer?.unobserve(element);
    }

    function observe(element: Element) {
      if (targets.has(element)) return;
      targets.add(element);
      if (motionPreference.matches) return;
      element.classList.add('reveal-pending');
      observer?.observe(element);
    }

    function collect(element: Element) {
      if (element.matches('[data-reveal]')) observe(element);
      element.querySelectorAll('[data-reveal]').forEach(observe);
    }

    function syncMotionPreference() {
      observer?.disconnect();
      observer = null;
      if (motionPreference.matches) {
        targets.forEach((element) => element.classList.remove('reveal-pending', 'is-visible'));
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) reveal(entry.target);
          });
        },
        { rootMargin: '0px 0px -8% 0px' },
      );

      targets.forEach((element) => {
        element.classList.add('reveal-pending');
        if (!element.classList.contains('is-visible')) observer?.observe(element);
      });
    }

    syncMotionPreference();
    collect(root);

    // Filtering and client navigation can add reveal targets after the page mounts.
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.removedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          targets.forEach((target) => {
            if (target === node || node.contains(target)) {
              observer?.unobserve(target);
              targets.delete(target);
            }
          });
        });
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) collect(node);
        });
      });
    });
    mutations.observe(root, { childList: true, subtree: true });

    function revealFocusedContent(event: FocusEvent) {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest('[data-reveal]');
      if (target) {
        reveal(target);
        target.classList.remove('reveal-pending');
      }
    }

    function finishReveal(event: TransitionEvent) {
      if (event.propertyName !== 'transform' || !(event.target instanceof Element)) return;
      if (event.target.matches('[data-reveal].is-visible')) {
        event.target.classList.remove('reveal-pending');
      }
    }

    root.addEventListener('focusin', revealFocusedContent);
    root.addEventListener('transitionend', finishReveal);
    motionPreference.addEventListener('change', syncMotionPreference);
    return () => {
      observer?.disconnect();
      mutations.disconnect();
      root.removeEventListener('focusin', revealFocusedContent);
      root.removeEventListener('transitionend', finishReveal);
      motionPreference.removeEventListener('change', syncMotionPreference);
      targets.forEach((element) => element.classList.remove('reveal-pending', 'is-visible'));
    };
  }, [rootRef, pageKey]);
}
