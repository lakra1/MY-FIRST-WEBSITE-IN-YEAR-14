document.addEventListener("DOMContentLoaded", () => {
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

  // Contact form submit
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = document.getElementById("status");
      status.textContent = "Sending...";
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
          status.textContent = "Message sent — I will reply soon.";
          form.reset();
        } else {
          status.textContent = j.error || "Sending failed.";
        }
      } catch (err) {
        status.textContent = "Network error.";
      }
    });
  }
});
