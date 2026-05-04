document.documentElement.classList.add("js");

const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav a");
const menuDialog = document.getElementById("menu-dialog");
const openMenuLinks = document.querySelectorAll("[data-open-menu]");
const closeMenuButton = document.querySelector("[data-close-menu]");
const revealTargets = document.querySelectorAll(".reveal, .reveal-item");
const revealOnceTargets = document.querySelectorAll("[data-reveal-once]");

const closeNav = () => {
  if (!nav || !toggle) {
    return;
  }

  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
};

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", closeNav);
});

const closeMenuDialog = () => {
  if (!menuDialog) {
    return;
  }

  if (typeof menuDialog.close === "function") {
    menuDialog.close();
  } else {
    menuDialog.removeAttribute("open");
  }
};

const showMenuDialog = () => {
  if (!menuDialog || menuDialog.open) {
    return;
  }

  if (typeof menuDialog.showModal === "function") {
    menuDialog.showModal();
  } else {
    menuDialog.setAttribute("open", "");
  }

  closeNav();
};

openMenuLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showMenuDialog();
  });
});

if (menuDialog && closeMenuButton) {
  closeMenuButton.addEventListener("click", closeMenuDialog);

  menuDialog.addEventListener("click", (event) => {
    const bounds = menuDialog.getBoundingClientRect();
    const clickedInDialog =
      event.clientX >= bounds.left &&
      event.clientX <= bounds.right &&
      event.clientY >= bounds.top &&
      event.clientY <= bounds.bottom;

    if (!clickedInDialog) {
      closeMenuDialog();
    }
  });
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const revealOnce = entry.target.hasAttribute("data-reveal-once");

        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else if (!revealOnce) {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  revealTargets.forEach((target) => {
    revealObserver.observe(target);
  });

  const resetRevealOnce = () => {
    if (window.scrollY > 32) {
      return;
    }

    revealOnceTargets.forEach((target) => {
      target.classList.remove("is-visible");
    });
  };

  window.addEventListener("scroll", resetRevealOnce, { passive: true });
} else {
  revealTargets.forEach((target) => {
    target.classList.add("is-visible");
  });
}
