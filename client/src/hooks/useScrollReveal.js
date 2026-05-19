import { useEffect } from 'react';

export default function useScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    // Find all elements with 'reveal' class
    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => io.observe(el));

    // Cleanup
    return () => {
      elements.forEach((el) => io.unobserve(el));
    };
  }, []); // Run on mount and when DOM structure changes if necessary
}
