document.querySelector(".icon-menu").addEventListener("click", function (event) {
  event.preventDefault();
  document.body.classList.toggle("menu-open");
});

const spollerButtons = document.querySelectorAll("[data-spoller] .spollers-faq__button");

spollerButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const currentItem = button.closest("[data-spoller]");
    const content = currentItem.querySelector(".spollers-faq__text");

    const parent = currentItem.parentNode;
    const isOneSpoller = parent.hasAttribute("data-one-spoller");

    if (isOneSpoller) {
      const allItems = parent.querySelectorAll("[data-spoller]");
      allItems.forEach((item) => {
        if (item !== currentItem) {
          const otherContent = item.querySelector(".spollers-faq__text");
          item.classList.remove("active");
          otherContent.style.maxHeight = null;
        }
      });
    }

    if (currentItem.classList.contains("active")) {
      currentItem.classList.remove("active");
      content.style.maxHeight = null;
    } else {
      currentItem.classList.add("active");
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});

// Pricing plan selection logic
if (document.querySelector('.pricing__row')) {
  const pricingCards = document.querySelectorAll('.item-pricing');
  pricingCards.forEach((card) => {
    card.addEventListener('click', function(e) {
      // Prevent button click from navigating
      if (e.target.classList.contains('item-pricing__button')) {
        e.preventDefault();
      }
      pricingCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
    });
  });
}

// Portfolio filtering functionality
if (document.querySelector('.portfolio__filters')) {
  const filterButtons = document.querySelectorAll('.portfolio__filters .filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio__item');

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      this.classList.add('active');
      
      const filterValue = this.getAttribute('data-filter');
      
      portfolioItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          // Add fade-in animation
          item.style.opacity = '0';
          setTimeout(() => {
            item.style.opacity = '1';
          }, 100);
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

// Blog filtering functionality
if (document.querySelector('.blog__filters')) {
  const blogFilterButtons = document.querySelectorAll('.blog__filters .filter-btn');
  const blogItems = document.querySelectorAll('.blog__item');

  blogFilterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all buttons
      blogFilterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      this.classList.add('active');
      
      const filterValue = this.getAttribute('data-filter');
      
      blogItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          // Add fade-in animation
          item.style.opacity = '0';
          setTimeout(() => {
            item.style.opacity = '1';
          }, 100);
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

// Newsletter form handling
if (document.querySelector('.newsletter__form')) {
  const newsletterForm = document.querySelector('.newsletter__form');
  newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('.newsletter__input').value;
    if (email) {
      alert('Thank you for subscribing! We\'ll keep you updated with our latest insights.');
      this.querySelector('.newsletter__input').value = '';
    }
  });
}

// Contact form handling
if (document.querySelector('#contactForm')) {
  const contactForm = document.querySelector('#contactForm');
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.name || !data.email || !data.service || !data.message) {
      alert('Please fill in all required fields.');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      alert('Please enter a valid email address.');
      return;
    }
    
    // Simulate form submission
    const submitButton = this.querySelector('.form__submit');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
      alert('Thank you for your message! We\'ll get back to you within 24 hours.');
      this.reset();
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }, 2000);
  });
}

// Hide/show header on scroll
(function() {
  let lastScrollY = window.scrollY;
  const header = document.querySelector('.header');
  let ticking = false;

  function onScroll() {
    if (!header) return;
    if (window.scrollY > lastScrollY) {
      header.classList.add('header--hidden');
    } else {
      header.classList.remove('header--hidden');
    }
    lastScrollY = window.scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  });
})();
