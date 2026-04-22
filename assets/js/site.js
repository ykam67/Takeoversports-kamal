const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const carousel = document.querySelector(".carousel");

if (carousel) {
  const slides = Array.from(carousel.querySelectorAll("[data-slide]"));
  const thumbs = Array.from(carousel.querySelectorAll("[data-thumb]"));
  const prevButton = carousel.querySelector(".prev");
  const nextButton = carousel.querySelector(".next");
  const pauseButton = carousel.querySelector(".pause-toggle");
  const status = carousel.querySelector(".carousel-status");
  let currentIndex = 0;
  let autoplay = true;
  let intervalId = null;

  const renderSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === currentIndex);
    });

    thumbs.forEach((thumb, thumbIndex) => {
      const active = thumbIndex === currentIndex;
      thumb.classList.toggle("is-active", active);
      thumb.setAttribute("aria-selected", String(active));
    });

    if (status) {
      status.textContent = `Showing ${currentIndex + 1} of ${slides.length}`;
    }
  };

  const startAutoplay = () => {
    if (!autoplay) {
      return;
    }

    window.clearInterval(intervalId);
    intervalId = window.setInterval(() => {
      renderSlide(currentIndex + 1);
    }, 4200);
  };

  prevButton?.addEventListener("click", () => {
    renderSlide(currentIndex - 1);
    startAutoplay();
  });

  nextButton?.addEventListener("click", () => {
    renderSlide(currentIndex + 1);
    startAutoplay();
  });

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
      renderSlide(index);
      startAutoplay();
    });
  });

  pauseButton?.addEventListener("click", () => {
    autoplay = !autoplay;
    pauseButton.setAttribute("aria-pressed", String(!autoplay));
    pauseButton.textContent = autoplay ? "Pause autoplay" : "Resume autoplay";

    if (autoplay) {
      startAutoplay();
    } else {
      window.clearInterval(intervalId);
    }
  });

  renderSlide(0);
  startAutoplay();
}

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm) {
  const message = contactForm.querySelector(".form-message");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      if (message) {
        message.textContent = "Please complete every field before submitting the form.";
      }
      contactForm.reportValidity();
      return;
    }

    contactForm.reset();

    if (message) {
      message.textContent = "We've received your message. Thank you.";
    }
  });
}