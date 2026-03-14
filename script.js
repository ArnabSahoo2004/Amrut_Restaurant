document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     Dynamic Copyright Year
     ========================================================================== */
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ==========================================================================
     Navbar & Mobile Menu
     ========================================================================== */
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  // Sticky Navbar Blur Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
    });
  }

  // Close mobile menu on link click
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ==========================================================================
     Smooth Scroll for Anchor Links
     ========================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if(targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if(targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  /* ==========================================================================
     Intersection Observer (Scroll Animations)
     ========================================================================== */
  const fadeUpElements = document.querySelectorAll('.fade-up');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
        
        // Trigger specific GSAP stagger animations if the element contains the new menu grid
        if (entry.target.classList.contains('menu-grid')) {
          const cards = entry.target.querySelectorAll('.menu-card');
          if(cards.length > 0) {
            gsap.fromTo(cards, 
              { y: 50, opacity: 0 }, 
              { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.5)' }
            );
          }
        }
        
        if (entry.target.classList.contains('masonry-grid')) {
          const galleryItems = entry.target.querySelectorAll('.masonry-item');
          if(galleryItems.length > 0) {
            gsap.fromTo(galleryItems,
              { scale: 0.8, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
            );
          }
        }
      }
    });
  }, observerOptions);

  fadeUpElements.forEach(el => observer.observe(el));

  /* ==========================================================================
     Form Validation
     ========================================================================== */
  const resForm = document.getElementById('res-form');
  const formSuccess = document.querySelector('.form-success');
  const submitBtn = document.querySelector('.submit-btn');

  if (resForm) {
    // Add touch tracking for invalid styling
    const inputs = resForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        input.classList.add('touched');
      });
    });

    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Mark all as touched on submit
      inputs.forEach(input => input.classList.add('touched'));

      if (resForm.checkValidity()) {
        // Form is valid
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
          submitBtn.textContent = 'Confirm Reservation';
          submitBtn.disabled = false;
          formSuccess.classList.remove('hidden');
          resForm.reset();
          inputs.forEach(input => input.classList.remove('touched'));
          
          // Hide success message after 5 seconds
          setTimeout(() => {
            formSuccess.classList.add('hidden');
          }, 5000);
        }, 1500);
      } else {
        // Form is invalid, the CSS will show generic messages
        // But we could also focus the first invalid element
        const firstInvalid = resForm.querySelector(':invalid');
        if (firstInvalid) {
          firstInvalid.focus();
        }
      }
    });
  }
});
