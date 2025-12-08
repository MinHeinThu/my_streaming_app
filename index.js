document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const closeMenuBtn = document.querySelector('.close-menu-btn');
  const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
  const searchTrigger = document.querySelector('.search-trigger');
  const mobileSearchBar = document.querySelector('.mobile-search-bar');

  function toggleMenu() {
    if (mobileNavOverlay) {
      mobileNavOverlay.classList.toggle('active');
      document.body.style.overflow = mobileNavOverlay.classList.contains('active') ? 'hidden' : '';
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMenu);
  }

  if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', toggleMenu);
  }

  // Close menu when clicking outside content
  if (mobileNavOverlay) {
    mobileNavOverlay.addEventListener('click', (e) => {
      if (e.target === mobileNavOverlay) {
        toggleMenu();
      }
    });
  }

  // Search toggle for mobile
  if (searchTrigger && mobileSearchBar) {
    searchTrigger.addEventListener('click', () => {
      mobileSearchBar.classList.toggle('hidden');
      if (!mobileSearchBar.classList.contains('hidden')) {
        const input = mobileSearchBar.querySelector('input');
        if (input) input.focus();
      }
    });
  }

  // Carousel Logic
  const track = document.querySelector('.carousel-track');
  if (track) {
      const slides = Array.from(track.children);
      const nextButton = document.querySelector('.next-btn');
      const prevButton = document.querySelector('.prev-btn');
      
      let currentIndex = 0;

      const updateSlidePosition = () => {
          track.style.transform = `translateX(-${currentIndex * 100}%)`;
      };

      if (nextButton) { // Ensure button exists
          nextButton.addEventListener('click', () => {
              currentIndex = (currentIndex + 1) % slides.length;
              updateSlidePosition();
          });
      }

      if (prevButton) { // Ensure button exists
          prevButton.addEventListener('click', () => {
              currentIndex = (currentIndex - 1 + slides.length) % slides.length;
              updateSlidePosition();
          });
      }
      
      // Auto-advance carousel
      setInterval(() => {
          currentIndex = (currentIndex + 1) % slides.length;
          updateSlidePosition();
      }, 5000);
  }
});