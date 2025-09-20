// // Wait for the page to load
// window.addEventListener('load', function() {
//     // Get the loader element
//     const loader = document.querySelector('.loader');
    
//     // Add fade-out class to trigger the fade-out animation
//     loader.classList.add('fade-out');
    
//     // Remove the loader from the DOM after animation completes
//     setTimeout(() => {
//         loader.style.display = 'none';
//     }, 500); // Match this with the transition duration in CSS
// });


// backgrounds change

const box = document.querySelector(".Box-One");

 const backgrounds = [
      'url(images/carousel-1.jpg.jpeg)',
      'url(images/carousel-2.jpg.jpeg)',
    //   'url("https://picsum.photos/id/1035/1920/1080")'
    ];

    let currentIndex = 0;

    function setBackground(index) {
      box.style.backgroundImage = backgrounds[index];
    }

    function changeBackground(direction) {
      currentIndex += direction;

      if (currentIndex < 0) {
        currentIndex = backgrounds.length - 1;
      } else if (currentIndex >= backgrounds.length) {
        currentIndex = 0;
      }

      setBackground(currentIndex);
    }

    // Set initial background
    setBackground(currentIndex);


//scrll to top button
//  function scrollToTop() {
//       window.scrollTo({
//         top: 0,
//         behavior: 'smooth'  // smooth scroll animation
//       });
//     }
    document.getElementById("backToTop").addEventListener("click", function () {
      smoothScrollToTop();
    });

    function smoothScrollToTop() {
      const scrollDuration = 1000; // duration in ms (e.g., 1500ms = 1.5 seconds)
      const scrollHeight = window.scrollY;
      const scrollStep = scrollHeight / (scrollDuration / 16.67); // ~60fps

      function scrollAnimation() {
        if (window.scrollY > 0) {
          window.scrollBy(0, -scrollStep);
          requestAnimationFrame(scrollAnimation);
        }
      }

      scrollAnimation();
    }

// Animation on Scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-up, .animate-down, .animate-left, .animate-right');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translate(0)';
        }
    });
}

// Initialize animations
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// DOM Elements
const menuBtn = document.querySelector('.hambugar');
const closeBtn = document.querySelector('.mobile-close');
const mobileNav = document.querySelector('.Nright');
const backToTopBtn = document.querySelector('.btn3');
const contactForm = document.querySelector('.Contacts form');
const dropdownToggles = document.querySelectorAll('.show');

// Form Validation
function validateForm() {
    const form = contactForm;
    const name = form.querySelector('input[type="text"]');
    const email = form.querySelector('input[type="email"]');
    const subject = form.querySelector('input[type="text"]:nth-child(3)');
    const message = form.querySelector('textarea');
    let isValid = true;

    // Reset previous error messages
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.remove());

    // Name validation
    if (!name.value.trim()) {
        showError(name, 'Name is required');
        isValid = false;
    } else if (name.value.trim().length < 3) {
        showError(name, 'Name must be at least 3 characters');
        isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        showError(email, 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    }

    // Subject validation
    if (!subject.value.trim()) {
        showError(subject, 'Subject is required');
        isValid = false;
    } else if (subject.value.trim().length < 5) {
        showError(subject, 'Subject must be at least 5 characters');
        isValid = false;
    }

    // Message validation
    if (!message.value.trim()) {
        showError(message, 'Message is required');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters');
        isValid = false;
    }

    if (isValid) {
        // Here you would typically send the form data to a server
        alert('Form submitted successfully!');
        form.reset();
    }

    return isValid;
}

function showError(input, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#ff0000';
    errorDiv.style.fontSize = '14px';
    errorDiv.style.marginTop = '5px';
    errorDiv.textContent = message;
    
    input.style.borderColor = '#ff0000';
    input.parentNode.insertBefore(errorDiv, input.nextSibling);

    // Remove error on input
    input.addEventListener('input', function() {
        errorDiv.remove();
        input.style.borderColor = '';
    });
}

// Mobile Menu Toggle
menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('is-active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu
closeBtn.addEventListener('click', () => {
    menuBtn.classList.remove('is-active');
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
    // Close all dropdowns when closing menu
    dropdownToggles.forEach(toggle => {
        toggle.classList.remove('active');
    });
});

// Handle dropdown menus in mobile view
dropdownToggles.forEach(toggle => {
    const link = toggle.querySelector('a');
    
    link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            e.stopPropagation();
            
            // Close other dropdowns
            dropdownToggles.forEach(otherToggle => {
                if (otherToggle !== toggle) {
                    otherToggle.classList.remove('active');
                }
            });
            
            toggle.classList.toggle('active');
        }
    });
});

// Reset menu state on window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        menuBtn.classList.remove('is-active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
        dropdownToggles.forEach(toggle => {
            toggle.classList.remove('active');
        });
    }
});

// Scroll to Top Function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Event Listeners
function initializeEventListeners() {
    // Mobile Menu Toggle
    menuBtn.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', toggleMenu);

    // Back to Top Button
    backToTopBtn.addEventListener('click', scrollToTop);

    // Form Submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            validateForm();
        });
    }

;

    // Window Resize Handler
    window.addEventListener('resize', handleWindowResize);
}



// Initialize when DOM is loaded
window.onload = function() {
    initializeEventListeners();
}