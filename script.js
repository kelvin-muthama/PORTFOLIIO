const portfolioConfig = {
  email: "muthamakelvinmutuku@gmail.com",
  linkedin: "https://www.linkedin.com/in/kelvin-muthama2",
  github: "https://github.com/kelvin-muthama",
  projects: {
    "KHF-LAM": "https://a-data-driven-analysis-model-for-kenyas-health-facility-landsc.streamlit.app/",
    "Supermarket Sales Dashboard": "https://github.com/Taught90/POWER-BI-DASHBORDS",
    "Scrapy project": "https://github.com/Taught90/PYTHON-WEB-SCRAPERS",
    "HOTS FOR DATA": "https://hotsfordata.co.ke/"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) window.lucide.createIcons();

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const toast = document.getElementById("toast");

  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3200);
  };

  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuToggle.innerHTML = open ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
    if (window.lucide) window.lucide.createIcons();
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.innerHTML = '<i data-lucide="menu"></i>';
      if (window.lucide) window.lucide.createIcons();
    });
  });

  // Mark the current section in the navigation.
  const sections = document.querySelectorAll("main section[id], main section.hero");
  const navItems = document.querySelectorAll(".nav-link");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id || "top";
      navItems.forEach(item => {
        const target = item.getAttribute("href");
        item.classList.toggle("active", target === `#${id}` || (id === "top" && target === "#top"));
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));

  document.getElementById("year").textContent = new Date().getFullYear();

  // Apply contact links only when a real value has been supplied.
  const emailText = document.getElementById("emailText");
  const emailLink = document.getElementById("emailLink");
  if (portfolioConfig.email.trim()) {
    emailText.textContent = portfolioConfig.email;
    emailLink.href = `mailto:${portfolioConfig.email}`;
  } else {
    emailLink.addEventListener("click", event => {
      event.preventDefault();
      showToast("Add your email address in script.js before publishing.");
    });
  }

  const linkedinContact = document.getElementById("linkedinContact");
  if (portfolioConfig.linkedin.trim()) {
    linkedinContact.href = portfolioConfig.linkedin;
    linkedinContact.target = "_blank";
    linkedinContact.rel = "noopener noreferrer";
    linkedinContact.classList.remove("placeholder-link");
  }

  const githubLink = document.querySelector('[aria-label="GitHub profile"]');
  if (portfolioConfig.github.trim()) {
    githubLink.href = portfolioConfig.github;
    githubLink.target = "_blank";
    githubLink.rel = "noopener noreferrer";
    githubLink.classList.remove("placeholder-link");
  }

  document.querySelectorAll("[data-project]").forEach(link => {
    const key = link.dataset.project;
    const url = portfolioConfig.projects[key];
    if (url && url.trim()) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.classList.remove("placeholder-link");
      link.innerHTML = 'View project <i data-lucide="arrow-up-right"></i>';
    } else {
      link.addEventListener("click", event => {
        event.preventDefault();
        showToast(`Add the real link for "${key}" in script.js.`);
      });
    }
  });


  // Contact form handler
  const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const originalText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            const response = await fetch(
                "https://formspree.io/f/mwllaqzp",
                {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (response.ok) {
                alert("Thank you! Your message has been sent successfully.");
                contactForm.reset();
            } else {
                const result = await response.json();
                alert(
                    result.errors
                        ? result.errors.map(error => error.message).join("\n")
                        : "Unable to send your message. Please try again."
                );
            }
        } catch (error) {
            console.error("Contact form error:", error);
            alert("A connection error occurred. Please try again.");
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}});

/* ---------- Christmas extras ---------- */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // String lights: one bulb per ~44px
  const lights = document.getElementById("lights");
  if (lights) {
    const count = Math.max(8, Math.floor(window.innerWidth / 44));
    for (let i = 0; i < count; i++) lights.appendChild(document.createElement("li"));
  }

  // Countdown to Christmas (Africa/Nairobi calendar day is fine; uses visitor's local day)
  const label = document.getElementById("xmasCountdown");
  if (label) {
    const now = new Date();
    const y = now.getFullYear();
    const today = new Date(y, now.getMonth(), now.getDate());
    const xmas = new Date(y, 11, 25);
    const days = Math.round((xmas - today) / 86400000);
    if (days > 1) label.textContent = `${days} days to Christmas`;
    else if (days === 1) label.textContent = "Christmas is tomorrow!";
    else if (days === 0) label.textContent = "Merry Christmas!";
    else if (now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6)) label.textContent = "Happy New Year!";
    else label.textContent = "Season's Greetings";
  }

  // Snowfall
  const canvas = document.getElementById("snow");
  const toggle = document.getElementById("snowToggle");
  if (!canvas || !toggle) return;
  const ctx = canvas.getContext("2d");
  let flakes = [], running = !reduceMotion, raf = 0, w = 0, h = 0;

  const resize = () => {
    const dpr = window.devicePixelRatio || 1;
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(110, Math.floor(w / 12));
    flakes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2.6 + 0.8, s: Math.random() * 0.8 + 0.4, d: Math.random() * Math.PI * 2
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    for (const f of flakes) {
      f.d += 0.01; f.y += f.s; f.x += Math.sin(f.d) * 0.4;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  };
  const setState = (on) => {
    running = on;
    toggle.setAttribute("aria-pressed", String(on));
    toggle.setAttribute("aria-label", on ? "Turn snow off" : "Turn snow on");
    cancelAnimationFrame(raf);
    ctx.clearRect(0, 0, w, h);
    if (on) draw();
  };
  resize();
  window.addEventListener("resize", resize);
  toggle.addEventListener("click", () => setState(!running));
  setState(running);
})();
