import { useEffect, useLayoutEffect, useRef, useState } from 'react';

type MenuPhase = 'closed' | 'opening' | 'open' | 'closing';

export function useMobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const animation = useRef<Animation | null>(null);
  const phaseRef = useRef<MenuPhase>('closed');
  const [phase, setPhase] = useState<MenuPhase>('closed');
  const isOpen = phase !== 'closed';

  function updatePhase(next: MenuPhase) {
    phaseRef.current = next;
    setPhase(next);
  }

  function cancelAnimation() {
    const previous = animation.current;
    animation.current = null;
    previous?.cancel();
  }

  function finishClose() {
    cancelAnimation();
    if (dialog.current?.open) dialog.current.close();
    updatePhase('closed');
  }

  function animateMenu(opening: boolean) {
    const element = dialog.current;
    if (!element) return;
    const currentStyle = window.getComputedStyle(element);
    const currentFrame = { opacity: currentStyle.opacity, transform: currentStyle.transform };
    cancelAnimation();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !element.animate) {
      if (opening) updatePhase('open');
      else finishClose();
      return;
    }

    const frames = opening
      ? [
          { opacity: 0, transform: 'translateY(-20px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ]
      : [currentFrame, { opacity: 0, transform: 'translateY(-12px)' }];
    const current = element.animate(frames, {
      duration: opening ? 340 : 200,
      easing: opening ? 'cubic-bezier(0.16, 1, 0.3, 1)' : 'cubic-bezier(0.4, 0, 1, 1)',
      fill: 'both',
    });
    animation.current = current;
    void current.finished
      .then(() => {
        if (animation.current !== current) return;
        if (opening) {
          cancelAnimation();
          updatePhase('open');
        } else {
          finishClose();
        }
      })
      .catch(() => {
        // A quick close or viewport change can cancel an in-progress animation.
      });
  }

  function open() {
    if (phaseRef.current !== 'closed' || !dialog.current) return;
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
    updatePhase('opening');
    animateMenu(true);
  }

  function close() {
    if (phaseRef.current === 'closed' || phaseRef.current === 'closing') return;
    updatePhase('closing');
    animateMenu(false);
  }

  useLayoutEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function handleResize() {
      if (desktop.matches && phaseRef.current !== 'closed') finishClose();
    }

    function handleMotionPreference() {
      if (!reducedMotion.matches) return;
      if (phaseRef.current === 'closing') finishClose();
      else if (phaseRef.current === 'opening') {
        cancelAnimation();
        updatePhase('open');
      }
    }

    desktop.addEventListener('change', handleResize);
    reducedMotion.addEventListener('change', handleMotionPreference);
    return () => {
      desktop.removeEventListener('change', handleResize);
      reducedMotion.removeEventListener('change', handleMotionPreference);
      cancelAnimation();
      if (dialog.current?.open) dialog.current.close();
    };
  }, []);

  return { dialog, phase, isOpen, open, close, finishClose };
}
