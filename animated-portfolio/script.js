/**
 * Animated Personal Portfolio Website - script.js
 * Powered by JavaScript ES6, Intersection Observer API
 * Designed for Manish Ray | CSE Student & Web Developer
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. Sticky Navigation & Active Link Tracker on Scroll
  // ==========================================================================
  const navbarHeader = document.querySelector('.navbar-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  const handleScrollEffects = () => {
    const scrollPos = window.scrollY;

    // Sticky navbar header shrink
    if (scrollPos > 50) {
      navbarHeader.classList.add('scrolled');
    } else {
      navbarHeader.classList.remove('scrolled');
    }

    // Active link highlighting based on current section in view
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120; // Offset navbar height + safety gap
      const sectionHeight = section.offsetHeight;
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  };

  window.addEventListener('scroll', handleScrollEffects);
  handleScrollEffects(); // Trigger once on load in case page starts scrolled

  // ==========================================================================
  // 2. Mobile Menu (Hamburger Navigation toggle)
  // ==========================================================================
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navMenuItems = document.querySelectorAll('.nav-link');

  const toggleMobileMenu = () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  };

  const closeMobileMenu = () => {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
  };

  navToggle.addEventListener('click', toggleMobileMenu);

  // Close mobile navigation dropdown when a menu link is clicked
  navMenuItems.forEach(item => {
    item.addEventListener('click', closeMobileMenu);
  });

  // Close mobile menu if clicked outside
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // ==========================================================================
  // 3. Typing Animation (Hero Section Job Titles)
  // ==========================================================================
  const typingTarget = document.getElementById('typing-target');
  const phrases = ['Web Developer.', 'CSE Student.', 'Problem Solver.'];
  let currentPhraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  const runTypingCycle = () => {
    const currentPhrase = phrases[currentPhraseIdx];
    
    if (isDeleting) {
      // Deleting character state
      typingTarget.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50; // faster deletion speed
    } else {
      // Adding character state
      typingTarget.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 120; // normal typing speed
    }

    // Checking bounds and transition states
    if (!isDeleting && charIdx === currentPhrase.length) {
      // Pause at full word before starting erase
      isDeleting = true;
      typingSpeed = 1500; // wait 1.5s
    } else if (isDeleting && charIdx === 0) {
      // Finished deleting current word
      isDeleting = false;
      currentPhraseIdx = (currentPhraseIdx + 1) % phrases.length;
      typingSpeed = 500; // brief pause before next word starts typing
    }

    setTimeout(runTypingCycle, typingSpeed);
  };

  // Start typing cycle
  if (typingTarget) {
    runTypingCycle();
  }

  // ==========================================================================
  // 4. Scroll Reveal & Scroll Animations using Intersection Observer
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target); // Trigger animation once
      }
    });
  }, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px' // offset bottom triggers slightly
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================================================
  // 5. Skills Progress Bar Animation when Visited
  // ==========================================================================
  const skillBars = document.querySelectorAll('.skill-bar-inner');
  const skillsSection = document.getElementById('skills');

  const animateSkills = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        skillBars.forEach(bar => {
          const targetWidth = bar.getAttribute('data-percent');
          bar.style.width = `${targetWidth}%`;
        });
        observer.unobserve(entry.target); // Run progress bar animation once
      }
    });
  };

  const skillsObserver = new IntersectionObserver(animateSkills, {
    root: null,
    threshold: 0.2
  });

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }

  // ==========================================================================
  // 6. Statistics Counter Animation
  // ==========================================================================
  const statsSection = document.querySelector('.stats-section');
  const statNumbers = document.querySelectorAll('.stat-number');

  const runCounterAnimation = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statNumbers.forEach(num => {
          const target = parseInt(num.getAttribute('data-target'), 10);
          const duration = 2000; // animation length in ms
          const stepTime = Math.max(Math.floor(duration / target), 15);
          let currentVal = 0;
          
          const timer = setInterval(() => {
            currentVal += Math.ceil(target / (duration / stepTime));
            
            if (currentVal >= target) {
              num.textContent = target;
              clearInterval(timer);
            } else {
              num.textContent = currentVal;
            }
          }, stepTime);
        });
        observer.unobserve(entry.target); // Count up once
      }
    });
  };

  const statsObserver = new IntersectionObserver(runCounterAnimation, {
    root: null,
    threshold: 0.2
  });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // ==========================================================================
  // 7. Contact Form Custom Validation & Submission Success Flow
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const successOverlay = document.getElementById('form-success-message');
  const closeSuccessBtn = document.getElementById('btn-success-close');
  const submitBtn = document.getElementById('btn-submit');

  // Input elements
  const inputName = document.getElementById('form-name');
  const inputEmail = document.getElementById('form-email');
  const inputSubject = document.getElementById('form-subject');
  const inputMessage = document.getElementById('form-message');

  const setError = (inputElement, errorMsgElementId) => {
    const parent = inputElement.closest('.form-group');
    parent.classList.add('has-error');
  };

  const clearError = (inputElement) => {
    const parent = inputElement.closest('.form-group');
    parent.classList.remove('has-error');
  };

  // Helper validation tools
  const validateEmailFormat = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    let isFormValid = true;

    // Validate Full Name
    if (inputName.value.trim().length < 3) {
      setError(inputName);
      isFormValid = false;
    } else {
      clearError(inputName);
    }

    // Validate Email Address
    if (!validateEmailFormat(inputEmail.value.trim())) {
      setError(inputEmail);
      isFormValid = false;
    } else {
      clearError(inputEmail);
    }

    // Validate Subject
    if (inputSubject.value.trim().length === 0) {
      setError(inputSubject);
      isFormValid = false;
    } else {
      clearError(inputSubject);
    }

    // Validate Message
    if (inputMessage.value.trim().length < 10) {
      setError(inputMessage);
      isFormValid = false;
    } else {
      clearError(inputMessage);
    }

    if (isFormValid) {
      // Simulated server sending sequence
      submitBtn.classList.add('submitting');
      const submitText = submitBtn.querySelector('span');
      const submitIcon = submitBtn.querySelector('i');
      
      const prevText = submitText.textContent;
      submitText.textContent = 'Sending Message...';
      submitIcon.className = 'fas fa-spinner fa-spin';

      setTimeout(() => {
        // Reset button states
        submitBtn.classList.remove('submitting');
        submitText.textContent = prevText;
        submitIcon.className = 'fas fa-paper-plane';

        // Trigger success message animation
        successOverlay.classList.add('active');
        successOverlay.setAttribute('aria-hidden', 'false');
        
        // Reset contact form fields
        contactForm.reset();
      }, 1500);
    }
  };

  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
  }

  // Close Success Notification Overlay
  if (closeSuccessBtn && successOverlay) {
    closeSuccessBtn.addEventListener('click', () => {
      successOverlay.classList.remove('active');
      successOverlay.setAttribute('aria-hidden', 'true');
    });
  }

  // Add event listeners on input typing to clear error boundary immediately
  [inputName, inputEmail, inputSubject, inputMessage].forEach(input => {
    if (input) {
      input.addEventListener('input', () => {
        clearError(input);
      });
    }
  });

  // ==========================================================================
  // 8. Back-To-Top Dynamic Visibility & Click Scrolling
  // ==========================================================================
  const backToTopBtn = document.getElementById('back-to-top');

  const toggleBackToTopBtn = () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('active');
    } else {
      backToTopBtn.classList.remove('active');
    }
  };

  window.addEventListener('scroll', toggleBackToTopBtn);

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});
