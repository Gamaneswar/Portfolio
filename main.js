document.addEventListener("DOMContentLoaded", () => {
  const typedTarget = document.querySelector(".text");
  if (typedTarget && window.Typed) {
    new Typed(".text", {
      strings: ["Java Developer", "Full Stack Java Developer", "Web Developer"],
      typeSpeed: 65,
      backSpeed: 40,
      backDelay: 1300,
      loop: true
    });
  }

  const menuButton = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".navbar");

  if (menuButton && navbar) {
    menuButton.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.innerHTML = isOpen
        ? '<i class="bx bx-x"></i>'
        : '<i class="bx bx-menu"></i>';
    });

    navbar.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navbar.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.innerHTML = '<i class="bx bx-menu"></i>';
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".navbar a");

  const updateActiveLink = () => {
    let current = "home";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
