document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const themeBtn = document.getElementById('theme-btn');
  const colorBtn = document.getElementById('color-btn');
  const updateTextBtn = document.getElementById('update-text-btn');
  const welcomeHeading = document.getElementById('welcome-heading');
  const messageArea = document.getElementById('message-area');
  const formMessage = document.getElementById('form-message');
  const contactForm = document.getElementById('contact-form');

  console.log('JavaScript active: DOM loaded successfully.');

  // Theme preference (bonus)
  const savedTheme = localStorage.getItem('preferredTheme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    console.log('Loaded dark theme from localStorage.');
  }

  // Navigation hamburger (interactivity)
  if (menuToggle && navbar) {
    menuToggle.addEventListener('click', () => {
      navbar.classList.toggle('nav-open');
      const expanded = navbar.classList.contains('nav-open');
      menuToggle.setAttribute('aria-expanded', expanded.toString());
      console.log(`Navigation menu ${expanded ? 'opened' : 'closed'}.`);
    });
  }

  // Dark/Light mode toggle
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = body.classList.toggle('dark-mode');
      localStorage.setItem('preferredTheme', isDark ? 'dark' : 'light');
      console.log(`Theme toggled: ${isDark ? 'dark' : 'light'}`);
      if (messageArea) messageArea.textContent = `Theme set to ${isDark ? 'dark' : 'light'} mode.`;
    });
  }

  // Button Interaction: background color change
  if (colorBtn) {
    colorBtn.addEventListener('click', () => {
      const main = document.querySelector('main');
      if (main) {
        main.classList.toggle('highlighted');
        console.log('Main section highlight toggled.');
        if (messageArea) {
          messageArea.textContent = main.classList.contains('highlighted')
            ? 'Surprise: The section has been highlighted!'
            : 'Section highlight removed.';
        }
      }
    });
  }

  // Dynamic text update
  const defaultName = 'Student';
  if (updateTextBtn) {
    updateTextBtn.addEventListener('click', () => {
      if (welcomeHeading) {
        welcomeHeading.textContent = `Welcome, ${defaultName}!`;
        console.log('Heading text updated on button click.');
        if (messageArea) {
          messageArea.textContent = `Hello, ${defaultName}! Welcome to biomedical engineering.`;
        }
      }
    });
  }

  if (welcomeHeading && !updateTextBtn) {
    // For very early load in non-interactive pages; maintain dynamic behavior.
    welcomeHeading.textContent = `Welcome, ${defaultName}!`;
    console.log('Heading text set on page load.');
  }

  // Form handling
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');

      const nameValue = nameInput ? nameInput.value.trim() : '';
      const emailValue = emailInput ? emailInput.value.trim() : '';
      const messageValue = messageInput ? messageInput.value.trim() : '';

      console.log('Contact form submitted', { nameValue, emailValue, messageValue });

      if (!nameValue || !emailValue || !messageValue) {
        const validationErr = 'Please complete all fields before submitting.';
        if (formMessage) {
          formMessage.textContent = validationErr;
          formMessage.style.color = 'red';
        }
        console.warn('Validation failed:', validationErr);
        return;
      }

      if (formMessage) {
        formMessage.textContent = `Thank you, ${nameValue}! Your message has been received.`;
        formMessage.style.color = 'green';
      }

      contactForm.reset();
      console.log('Form submission processed successfully and form reset.');
    });
  }
});