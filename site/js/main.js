document.addEventListener("DOMContentLoaded", () => {
  // === DYNAMIC GREETING ===
  function setGreeting() {
    const hour = new Date().getHours();
    const greeting = document.getElementById("greeting");
    if (greeting) {
      if (hour < 12) greeting.textContent = "Good Morning ☀️";
      else if (hour < 18) greeting.textContent = "Good Afternoon 🌤️";
      else greeting.textContent = "Good Evening 🌙";
    }
  }
  setGreeting();

  // === DARK MODE TOGGLE ===
  const themeToggle = document.getElementById("themeToggle");
  const html = document.documentElement;
  const savedTheme = localStorage.getItem("theme") || "dark";
  html.classList.toggle("light-mode", savedTheme === "light");
  if (themeToggle) {
    themeToggle.textContent = savedTheme === "light" ? "🌙" : "☀️";
    themeToggle.addEventListener("click", () => {
      const isLight = html.classList.toggle("light-mode");
      localStorage.setItem("theme", isLight ? "light" : "dark");
      themeToggle.textContent = isLight ? "🌙" : "☀️";
    });
  }

  // Year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      nav.style.display = nav.style.display === "flex" ? "none" : "flex";
    });
  }

  // Logo flying entry animation
  const logo = document.getElementById("logo");
  if (logo) {
    logo.style.transform = "translateY(-40px) rotate(-30deg) scale(.6)";
    logo.style.opacity = "0";
    setTimeout(() => {
      logo.style.transition =
        "transform 900ms cubic-bezier(.2,.9,.3,1),opacity 700ms";
      logo.style.transform = "translateY(0) rotate(0) scale(1)";
      logo.style.opacity = "1";
    }, 120);
  }

  // === SKILLS PROGRESS ANIMATION ===
  const progressBars = document.querySelectorAll(".progress");
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const value = entry.target.getAttribute("data-value") || "80";
        entry.target.style.width = value + "%";
        progressObserver.unobserve(entry.target);
      }
    });
  });
  progressBars.forEach((bar) =>
    progressObserver.observe(bar.parentElement.parentElement.parentElement),
  );

  // Contact form submit with validation
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = document.getElementById("status");
      const name = form.querySelector('input[name="name"]');
      const email = form.querySelector('input[name="email"]');
      const message = form.querySelector('textarea[name="message"]');

      // === FORM VALIDATION ===
      if (!name.value.trim()) {
        status.textContent = "❌ Please enter your name";
        status.style.color = "salmon";
        return;
      }
      if (!email.value.includes("@")) {
        status.textContent = "❌ Please enter a valid email";
        status.style.color = "salmon";
        return;
      }
      if (!message.value.trim()) {
        status.textContent = "❌ Please enter a message";
        status.style.color = "salmon";
        return;
      }

      status.textContent = "✉️ Sending...";
      status.style.color = "var(--muted)";
      const data = new FormData(form);
      const payload = Object.fromEntries(data.entries());
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const j = await res.json();
        if (res.ok) {
          status.textContent = "✅ Message sent! I'll reply within 24 hours.";
          status.style.color = "var(--accent)";
          form.reset();
        } else {
          status.textContent = "❌ Error: " + (j.error || "Sending failed");
          status.style.color = "salmon";
        }
      } catch (err) {
        status.textContent = "❌ Network error. Try again.";
        status.style.color = "salmon";
      }
    });
  }
  // --- Preloader hide ---
  const pre = document.getElementById("preloader");
  if (pre) {
    setTimeout(() => {
      pre.style.opacity = "0";
      pre.style.transition = "opacity .6s ease";
      setTimeout(() => pre.remove(), 700);
    }, 700);
  }

  // --- Scroll reveal using IntersectionObserver ---
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

  // Mark many elements as reveal
  document
    .querySelectorAll(
      "h1, .lead, .card, .features article, .floating-card, h2, .description, .contact-form, .contact-info, .case-study, .info-box",
    )
    .forEach((el) => {
      if (!el.classList.contains("reveal")) el.classList.add("reveal");
    });

  // --- Parallax on hero-art (subtle) ---
  const heroArt = document.getElementById("heroArt");
  if (heroArt) {
    window.addEventListener(
      "scroll",
      () => {
        const rect = heroArt.getBoundingClientRect();
        const winH = window.innerHeight;
        const pct = Math.max(
          0,
          Math.min(1, 1 - rect.top / (winH + rect.height)),
        );
        heroArt.style.transform = `translateY(${(pct - 0.15) * 8}px)`;
      },
      { passive: true },
    );
    // mouse tilt
    heroArt.addEventListener("mousemove", (e) => {
      const r = heroArt.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      heroArt.style.transform += ` rotateX(${(-dy * 4).toFixed(2)}deg) rotateY(${(dx * 6).toFixed(2)}deg)`;
    });
    heroArt.addEventListener("mouseleave", () => {
      heroArt.style.transform = "translateY(0)";
    });
  }

  // --- Custom cursor ---
  const cursor = document.getElementById("cursor");
  if (cursor) {
    window.addEventListener("mousemove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    });
    document.querySelectorAll("a, button, .btn").forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
    });
  }

  // --- Scroll progress bar ---
  const progress = document.getElementById("progress");
  if (progress) {
    function updateProgress() {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h ? (window.scrollY / h) * 100 : 0;
      progress.style.width = p + "%";
    }
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
  }

  // --- Typing effect for small headline (simple) ---
  const lead = document.querySelector(".lead");
  if (lead) {
    const text = lead.textContent.trim();
    lead.textContent = "";
    let i = 0;
    const t = setInterval(() => {
      lead.textContent += text[i++] || "";
      if (i > text.length) {
        clearInterval(t);
      }
    }, 18);
  }
});
