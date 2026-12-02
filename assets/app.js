(() => {
  "use strict";

  const header = document.getElementById("site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("menu");
  const progressBar = document.querySelector(".scroll-progress span");
  const filters = Array.from(document.querySelectorAll(".filter"));
  const projects = Array.from(document.querySelectorAll(".project"));
  const reveals = Array.from(document.querySelectorAll(".reveal"));

  const setHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  const closeMenu = () => {
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) closeMenu();
  });

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filters.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      projects.forEach((project) => {
        const tags = project.dataset.tags.split(" ");
        const visible = filter === "all" || tags.includes(filter);
        project.classList.toggle("is-hidden", !visible);
        if (visible) project.classList.add("is-visible");
      });
    });
  });

  if (!("IntersectionObserver" in window)) {
    reveals.forEach((element) => element.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    reveals.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.94) {
        element.classList.add("is-visible");
      } else {
        observer.observe(element);
      }
    });
  }

  /* Galería de imágenes */
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxProject = document.getElementById("lightbox-project");
  const lightboxThumbs = document.getElementById("lightbox-thumbs");
  const lightboxDialog = lightbox.querySelector(".lightbox__dialog");
  const closeButton = lightbox.querySelector(".lightbox__close");
  const prevButton = lightbox.querySelector("[data-lightbox-prev]");
  const nextButton = lightbox.querySelector("[data-lightbox-next]");

  let gallery = [];
  let index = 0;
  let lastFocus = null;
  const pageRegions = [
    document.getElementById("site-header"),
    document.querySelector("main"),
    document.querySelector(".site-footer")
  ].filter(Boolean);

  const imageData = (figure) => {
    const image = figure.querySelector("img");
    const caption = figure.querySelector("figcaption");
    return {
      src: image.getAttribute("src"),
      alt: image.getAttribute("alt") || "",
      caption: caption ? caption.textContent.trim().replace(/\s+/g, " ") : ""
    };
  };

  const render = () => {
    if (!gallery.length) return;

    const item = gallery[index];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${index + 1} / ${gallery.length}`;
    lightboxThumbs.querySelectorAll("button").forEach((button, buttonIndex) => {
      button.classList.toggle("is-active", buttonIndex === index);
      button.setAttribute("aria-current", buttonIndex === index ? "true" : "false");
    });

    const multiple = gallery.length > 1;
    prevButton.hidden = !multiple;
    nextButton.hidden = !multiple;

    const next = gallery[(index + 1) % gallery.length];
    if (multiple && next && next.src !== item.src) {
      const preload = new Image();
      preload.src = next.src;
    }
  };

  const step = (direction) => {
    if (gallery.length < 2) return;
    index = (index + direction + gallery.length) % gallery.length;
    render();
  };

  const openGallery = (project, startIndex, trigger = null) => {
    const shots = Array.from(project.querySelectorAll(".shot"));
    gallery = shots.map(imageData);
    if (!gallery.length) return;

    index = Math.max(0, Math.min(startIndex, gallery.length - 1));
    lastFocus = trigger || document.activeElement;

    lightboxThumbs.innerHTML = "";
    gallery.forEach((item, itemIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", `Ver imagen ${itemIndex + 1}: ${item.caption}`);
      const thumb = document.createElement("img");
      thumb.src = item.src;
      thumb.alt = "";
      button.appendChild(thumb);
      button.addEventListener("click", () => {
        index = itemIndex;
        render();
      });
      lightboxThumbs.appendChild(button);
    });

    lightboxProject.textContent = project.querySelector("h3")?.textContent.trim() || "";
    lightbox.hidden = false;
    document.body.classList.add("is-lightbox-open");
    pageRegions.forEach((region) => { region.inert = true; });
    render();
    closeButton.focus();
  };

  const closeGallery = () => {
    lightbox.hidden = true;
    document.body.classList.remove("is-lightbox-open");
    pageRegions.forEach((region) => { region.inert = false; });
    lightboxThumbs.innerHTML = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  };

  document.querySelectorAll(".shot").forEach((shot) => {
    const project = shot.closest(".project");
    if (!project) return;
    const shots = Array.from(project.querySelectorAll(".shot"));
    const position = shots.indexOf(shot);
    const projectName = project.querySelector("h3")?.textContent.trim() || "proyecto";

    shot.tabIndex = 0;
    shot.setAttribute("role", "button");
    shot.setAttribute("aria-label", `Abrir galería de ${projectName}`);

    shot.addEventListener("click", (event) => {
      if (event.target.closest("a")) event.preventDefault();
      openGallery(project, position, shot);
    });

    shot.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openGallery(project, position, shot);
      }
    });
  });

  lightbox.querySelectorAll("[data-lightbox-close]").forEach((button) => {
    button.addEventListener("click", closeGallery);
  });

  prevButton.addEventListener("click", () => step(-1));
  nextButton.addEventListener("click", () => step(1));

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;

    if (event.key === "Escape") {
      closeGallery();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "Tab") {
      const focusable = [closeButton, prevButton, nextButton]
        .filter((button) => !button.hidden)
        .concat(Array.from(lightboxThumbs.querySelectorAll("button")));
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  let touchStartX = 0;
  lightboxDialog.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  lightboxDialog.addEventListener("touchend", (event) => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) step(delta < 0 ? 1 : -1);
  }, { passive: true });
})();
