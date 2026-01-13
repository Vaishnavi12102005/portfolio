/* =====================================================
   PORTFOLIO ANIMATIONS & INTERACTIONS
   ===================================================== */

/* ---------- Typing Effect (Hero) ---------- */
const typingTexts = [
  "Data Science & Artificial Intelligence Student",
  "Web & AI in Progress"
];

let typingIndex = 0;
let charIndex = 0;
const typingElement = document.getElementById("typing");

function typeText() {
  if (!typingElement) return;

  if (charIndex < typingTexts[typingIndex].length) {
    typingElement.textContent += typingTexts[typingIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeText, 80);
  } else {
    setTimeout(eraseText, 1200);
  }
}

function eraseText() {
  if (charIndex > 0) {
    typingElement.textContent =
      typingTexts[typingIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseText, 50);
  } else {
    typingIndex = (typingIndex + 1) % typingTexts.length;
    setTimeout(typeText, 400);
  }
}

typeText();


/* ---------- Active Navbar Link on Scroll ---------- */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 140;
    if (window.pageYOffset >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});

/* ---------- Scroll Reveal (Staggered) ---------- */
const revealElements = document.querySelectorAll(
  ".reveal, .skill-card, .card, .timeline-item"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${index * 80}ms`;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

/* ---------- Magnetic Button Hover ---------- */
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0, 0)";
  });
});

/* ---------- Hero Parallax Glow & Scroll Effects ---------- */
const heroSection = document.querySelector(".hero");

if (heroSection) {
  // Mouse move parallax glow
  window.addEventListener("mousemove", e => {
    const x = (e.clientX / window.innerWidth) * 20;
    const y = (e.clientY / window.innerHeight) * 20;
    heroSection.style.backgroundPosition = `${x}px ${y}px`;
  });

  // Scroll parallax
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const heroText = heroSection.querySelector(".hero-text");
    const heroOrbit = heroSection.querySelector(".hero-orbit");

    if (heroText) {
      heroText.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
    if (heroOrbit) {
      heroOrbit.style.transform = `translateY(${scrolled * 0.15}px) rotate(${scrolled * 0.05}deg)`;
    }
  });
}

/* ---------- Contact Panel Tilt (Advanced Hover) ---------- */
document.querySelectorAll(".panel-tilt").forEach(panel => {
  const strength = 10; // max tilt in degrees

  panel.addEventListener("mousemove", (e) => {
    const rect = panel.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;

    const rotateY = ((x - midX) / midX) * strength;
    const rotateX = ((midY - y) / midY) * strength;

    panel.classList.add("is-tilting");
    panel.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  panel.addEventListener("mouseleave", () => {
    panel.classList.remove("is-tilting");
    panel.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
});

/* ---------- Smooth Page Load Animation ---------- */
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

/* ---------- Scroll Progress Indicator ---------- */
const scrollProgress = document.querySelector(".scroll-progress");
if (scrollProgress) {
  window.addEventListener("scroll", () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = `${scrolled}%`;
  });
}


/* ---------- Section Scroll Animation ---------- */
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".section").forEach((section) => {
  sectionObserver.observe(section);
});


/* ---------- Smooth Scroll for Anchor Links ---------- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

/* ---------- Enhanced Card Tilt on Mouse Move ---------- */
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.03)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".skill-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 12;
    const rotateY = (centerX - x) / 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.02)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

/* ---------- Contact Form Submission ---------- */
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const submitButton = contactForm.querySelector("button[type='submit']");
    const originalText = submitButton.textContent;

    submitButton.textContent = "Sending...";
    submitButton.disabled = true;

    try {
      const response = await fetch("save_contact.php", {
        method: "POST",
        body: formData
      });

      const result = await response.text();

      if (response.ok) {
        submitButton.textContent = "Message Sent! ✓";
        submitButton.style.background = "linear-gradient(135deg, #22c55e, #16a34a)";
        contactForm.reset();

        setTimeout(() => {
          submitButton.textContent = originalText;
          submitButton.style.background = "";
          submitButton.disabled = false;
        }, 3000);
      } else {
        throw new Error(result);
      }
    } catch (error) {
      submitButton.textContent = "Error - Try Again";
      submitButton.style.background = "linear-gradient(135deg, #ef4444, #dc2626)";

      setTimeout(() => {
        submitButton.textContent = originalText;
        submitButton.style.background = "";
        submitButton.disabled = false;
      }, 3000);
    }
  });
}

/* ---------- Neural Network Particle Background ---------- */
const canvas = document.getElementById("neural-canvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let width, height;
  let particles = [];

  // Configuration
  const particleCount = 60;
  const connectionDistance = 150;
  const mouseDistance = 200;

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 1.5;
      this.vy = (Math.random() - 0.5) * 1.5;
      this.size = Math.random() * 2 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Bounce off edges
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(168, 85, 247, 0.5)"; // Accent purple
      ctx.fill();
    }
  }

  function init() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update and draw particles
    particles.forEach((p, index) => {
      p.update();
      p.draw();

      // Connect particles
      for (let j = index + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);

        if (dist < connectionDistance) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(168, 85, 247, ${1 - dist / connectionDistance})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", init);
  init();
  animate();
}
