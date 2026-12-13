/* =========================================================
   Zainab Saeed — Portfolio
   All the interactive behaviour lives in this file.

   What's inside
   1.  Keep scroll offset in sync with the sticky header
   2.  Mobile navigation menu
   3.  Highlight the active nav tab while scrolling
   4.  Typing effect in the hero
   5.  Profile picture fallback
   6.  Project filter buttons
   7.  Contact form validation (opens your email app)
   8.  Back-to-top button
   9.  Footer year
   ========================================================= */

// Wait until the HTML is ready, then start everything.
document.addEventListener('DOMContentLoaded', () => {

  // Grab the elements we need once, so the code below stays short.
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navTabs = document.getElementById('navTabs');
  const tabs = document.querySelectorAll('.tab');
  const sections = document.querySelectorAll('main section[id]');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


  // ---------- 1. Scroll offset for the sticky header ----------
  // The header stays at the top, so we tell the CSS how tall it is.
  // Without this, section titles would hide underneath it after a nav click.
  function updateHeaderHeight() {
    document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  }
  updateHeaderHeight();
  window.addEventListener('resize', updateHeaderHeight);


  // ---------- 2. Mobile navigation menu ----------
  function closeMenu() {
    navTabs.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  navToggle.addEventListener('click', () => {
    const isOpen = navTabs.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the menu after a link is clicked
  tabs.forEach(link => link.addEventListener('click', closeMenu));

  // Close with the Escape key
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  // Close when clicking anywhere outside the header
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) closeMenu();
  });

  // If the window becomes wide again, make sure the menu state is reset
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1100) closeMenu();
  });


  // ---------- 3. Active tab highlighting ----------
  function updateActiveTab() {
    const offset = header.offsetHeight + 40;
    let current = sections[0].id;

    // The last section whose top has scrolled past the header is the "current" one
    sections.forEach(section => {
      if (window.scrollY + offset >= section.offsetTop) {
        current = section.id;
      }
    });

    // At the very bottom of the page, always highlight the last section (Contact)
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = sections[sections.length - 1].id;

    tabs.forEach(tab => {
      const isActive = tab.getAttribute('href') === '#' + current;
      tab.classList.toggle('active', isActive);
      if (isActive) {
        tab.setAttribute('aria-current', 'page');
      } else {
        tab.removeAttribute('aria-current');
      }
    });
  }


  // ---------- 4. Typing effect ----------
  const typedEl = document.getElementById('typedText');
  const fullText = "Hi, I'm Zainab.";

  if (prefersReduced) {
    // People who prefer less motion just get the finished text
    typedEl.textContent = fullText;
  } else {
    let charIndex = 0;
    const typeNextLetter = () => {
      if (charIndex <= fullText.length) {
        typedEl.textContent = fullText.slice(0, charIndex);
        charIndex++;
        setTimeout(typeNextLetter, 70);
      }
    };
    typeNextLetter();
  }


  // ---------- 5. Profile picture fallback ----------
  // If images/profile.jpg is missing, show the illustrated avatar (images/avatar.svg) instead of a broken image.
  const avatar = document.getElementById('avatar');
  const avatarImg = avatar.querySelector('img');

  function showAvatarFallback() {
    avatar.classList.add('no-photo');
  }

  avatarImg.addEventListener('error', showAvatarFallback);
  // The error may already have happened before this script ran, so check too.
  if (avatarImg.complete && avatarImg.naturalWidth === 0) showAvatarFallback();


  // ---------- 6. Project filter ----------
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const filterStatus = document.getElementById('filterStatus');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;   // "all", "java", "python" or "cpp"
      let visibleCount = 0;

      // Show only the cards whose data-tech contains the chosen filter
      projectCards.forEach(card => {
        const techs = card.dataset.tech.split(' ');
        const show = filter === 'all' || techs.includes(filter);
        card.hidden = !show;
        if (show) visibleCount++;
      });

      // Mark the clicked button as the active one
      filterButtons.forEach(b => {
        const isThis = b === button;
        b.classList.toggle('active', isThis);
        b.setAttribute('aria-pressed', String(isThis));
      });

      // Tell the visitor (and screen readers) what is shown now
      const noun = visibleCount === 1 ? 'project' : 'projects';
      filterStatus.textContent = filter === 'all'
        ? 'Showing all ' + visibleCount + ' ' + noun
        : 'Showing ' + visibleCount + ' ' + noun + ' — ' + button.textContent;
    });
  });


  // ---------- 7. Contact form ----------
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const formStatus = document.getElementById('formStatus');
  const MY_EMAIL = 'zainabsaeed492@gmail.com';

  // Show or clear an error under one field
  function setError(input, message) {
    const errorEl = document.getElementById(input.id + 'Error');
    errorEl.textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  }

  // Each check returns true when the field is OK
  function checkName() {
    if (nameInput.value.trim().length < 2) {
      setError(nameInput, 'Please enter your name (at least 2 letters).');
      return false;
    }
    setError(nameInput, '');
    return true;
  }

  function checkEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      setError(emailInput, 'Please enter a valid email, like you@example.com.');
      return false;
    }
    setError(emailInput, '');
    return true;
  }

  function checkMessage() {
    if (messageInput.value.trim().length < 10) {
      setError(messageInput, 'Please write a message (at least 10 characters).');
      return false;
    }
    setError(messageInput, '');
    return true;
  }

  // Re-check a field while typing, but only after it has already shown an error
  [[nameInput, checkName], [emailInput, checkEmail], [messageInput, checkMessage]].forEach(pair => {
    const input = pair[0];
    const check = pair[1];
    input.addEventListener('blur', check);
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') check();
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();   // stop the page from reloading
    formStatus.className = 'form-status';

    // Run all three checks (no short-circuit, so every error message shows)
    const nameOk = checkName();
    const emailOk = checkEmail();
    const messageOk = checkMessage();

    if (!(nameOk && emailOk && messageOk)) {
      formStatus.textContent = 'Please fix the highlighted fields and try again.';
      formStatus.classList.add('error');
      // Move the cursor to the first field that has a problem
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // There is no server, so we open the visitor's email app with everything filled in.
    const subject = 'Portfolio message from ' + nameInput.value.trim();
    const body =
      messageInput.value.trim() +
      '\n\n— ' + nameInput.value.trim() +
      '\n' + emailInput.value.trim();

    const mailtoLink =
      'mailto:' + MY_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    formStatus.textContent = 'Opening your email app… If nothing opens, write to ' + MY_EMAIL + ' directly.';
    formStatus.classList.add('success');
    window.location.href = mailtoLink;
  });


  // ---------- 8. Back-to-top button ----------
  const toTop = document.getElementById('toTop');

  function updateToTop() {
    toTop.classList.toggle('visible', window.scrollY > 600);
  }


  // ---------- Scroll listener (runs sections 3 and 8) ----------
  // requestAnimationFrame keeps scrolling smooth by running the work at most once per frame.
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      updateActiveTab();
      updateToTop();
      scrollTicking = false;
    });
  }, { passive: true });

  // Run once on load so the correct tab is highlighted if the page opens mid-way
  updateActiveTab();
  updateToTop();


  // ---------- 9. Footer year ----------
  document.getElementById('year').textContent = new Date().getFullYear();

});
