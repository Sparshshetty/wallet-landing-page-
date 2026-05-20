/* js/app.js */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Reveal Animations (using Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // If it's the dashboard showcase, start count-up
        if (entry.target.id === 'showcase-section') {
          animateMetrics();
        }
        observer.unobserve(entry.target); // Only reveal once
      }
    });
  };
  
  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null, // Viewport
    threshold: 0.15, // Trigger when 15% is visible
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // 2. Count-Up Animation for Dashboard Showcase Metrics
  let animated = false;
  function animateMetrics() {
    if (animated) return;
    animated = true;

    const metrics = [
      { id: 'balance-num', endVal: 121.00, decimals: 2, suffix: ' €' },
      { id: 'income-num', endVal: 64.00, decimals: 2, suffix: ' €' },
      { id: 'expenses-num', endVal: 33.00, decimals: 2, suffix: ' €' }
    ];

    metrics.forEach(metric => {
      const el = document.getElementById(metric.id);
      if (!el) return;

      let startVal = 0;
      const duration = 2000; // 2 seconds
      const startTime = performance.now();

      function update(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing outQuad
        const easeProgress = progress * (2 - progress);
        const currentVal = startVal + easeProgress * (metric.endVal - startVal);

        if (metric.decimals > 0) {
          el.textContent = currentVal.toFixed(metric.decimals).replace('.', ',') + metric.suffix;
        } else {
          el.textContent = Math.floor(currentVal) + metric.suffix;
        }

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      }

      requestAnimationFrame(update);
    });
  }

  // 3. Interactive Showcase Sidebar & Dynamic Panel Swapping
  const sidebarItems = document.querySelectorAll('.sb-nav-item');
  const metricCards = document.querySelectorAll('.metric-card');
  const balanceLabel = document.querySelector('.metric-label-special');

  sidebarItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Update active sidebar state
      sidebarItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      // Add a cool transition effect on dashboard data
      const panel = document.querySelector('.showcase-main');
      panel.style.opacity = '0.3';
      panel.style.transform = 'scale(0.99)';

      setTimeout(() => {
        const tab = item.getAttribute('data-tab');
        
        // Dynamic dashboard updates based on tab
        if (tab === 'dashboard') {
          updateDashboardValues(121.00, 64.00, 33.00, 'ALL IN ONE PLACE');
        } else if (tab === 'goals') {
          updateDashboardValues(450.00, 210.00, 45.00, 'SAVINGS TARGET');
        } else if (tab === 'transactions') {
          updateDashboardValues(89.50, 0.00, 89.50, 'RECENT ACTIVITY');
        } else if (tab === 'budget') {
          updateDashboardValues(310.00, 500.00, 190.00, 'LIMIT REMAINING');
        }

        panel.style.opacity = '1';
        panel.style.transform = 'scale(1)';
      }, 250);
    });
  });

  function updateDashboardValues(bal, inc, exp, labelText) {
    if (balanceLabel) balanceLabel.textContent = labelText;
    
    const balEl = document.getElementById('balance-num');
    const incEl = document.getElementById('income-num');
    const expEl = document.getElementById('expenses-num');

    if (balEl) balEl.textContent = bal.toFixed(2).replace('.', ',') + ' €';
    if (incEl) incEl.textContent = inc.toFixed(2).replace('.', ',') + ' €';
    if (expEl) expEl.textContent = exp.toFixed(2).replace('.', ',') + ' €';
  }

  // 4. Newsletter Form Validation & Success Micro-interactions
  const footerForm = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('email-input');
  const sendButton = document.getElementById('send-btn');
  const formGroup = document.querySelector('.footer-right .form-group');

  if (footerForm && emailInput && sendButton) {
    footerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const emailVal = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailVal || !emailRegex.test(emailVal)) {
        // Show validation error
        formGroup.classList.add('has-error');
        emailInput.focus();
      } else {
        // Validation passes: trigger elegant success state
        formGroup.classList.remove('has-error');
        emailInput.disabled = true;
        sendButton.disabled = true;
        
        // Morph the button to a success state
        sendButton.textContent = 'Subscribed! \u2728';
        sendButton.style.backgroundColor = '#4cd0d0'; // Minty/teal success color
        sendButton.style.color = '#121212';
        sendButton.style.boxShadow = '0 0 16px rgba(76, 208, 208, 0.4)';
        
        emailInput.value = '';
        emailInput.placeholder = 'Welcome to the club!';
      }
    });

    // Clear error on input type
    emailInput.addEventListener('input', () => {
      if (formGroup.classList.contains('has-error')) {
        formGroup.classList.remove('has-error');
      }
    });
  }

  // 5. Header scroll background transition
  const appHeader = document.querySelector('.app-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      appHeader.style.padding = '12px 0';
      appHeader.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.3)';
    } else {
      appHeader.style.padding = '20px 0';
      appHeader.style.boxShadow = 'none';
    }
  });
});
