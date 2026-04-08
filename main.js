document.addEventListener('DOMContentLoaded', () => {
  // Reveal animations on scroll
  const observerOptions = {
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
      }
    });
  }, observerOptions);

  // Apply reveal class to sections
  const sections = document.querySelectorAll('section');
  sections.forEach((section) => {
    section.classList.add('reveal');
    observer.observe(section);
  });

  // Handle form submission
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your message! Our team will get back to you shortly.');
      contactForm.reset();
    });
  }

  // Smooth scroll for nav links with fixed header offset
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        window.scrollTo({
          top: target.offsetTop - headerHeight,
          behavior: 'smooth',
        });
      }
    });
  });

  // Header scroll effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.padding = '12px 0';
      header.style.background = 'rgba(255, 255, 255, 0.8)';
    } else {
      header.style.padding = '16px 0';
      header.style.background = 'rgba(255, 255, 255, 0.6)';
    }
  });
});

// Add these styles to the document dynamically for reveal effect
const style = document.createElement('style');
style.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(24px);
        transition: all 0.7s cubic-bezier(0.165, 0.84, 0.44, 1);
    }
    .reveal-active {
        opacity: 1;
        transform: translateY(0);
    }
    html {
        scroll-padding-top: 90px;
    }
`;
document.head.appendChild(style);
