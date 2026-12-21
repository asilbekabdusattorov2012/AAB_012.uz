// Animated starfield background
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [], width = 0, height = 0, mouse = { x: -1000, y: -1000 };

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  canvas.style.width = width + "px"; canvas.style.height = height + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(190, Math.floor(width * height / 6500));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    r: Math.random() * 1.25 + .25, speed: Math.random() * .23 + .04,
    phase: Math.random() * Math.PI * 2, drift: (Math.random() - .5) * .16
  }));
}
function drawStars(time = 0) {
  ctx.clearRect(0, 0, width, height);
  for (const s of stars) {
    s.y -= s.speed; s.x += s.drift;
    if (s.y < -3) { s.y = height + 3; s.x = Math.random() * width; }
    if (s.x < -3) s.x = width + 3;
    if (s.x > width + 3) s.x = -3;
    const twinkle = .35 + (Math.sin(time * .0015 + s.phase) + 1) * .32;
    const dx = s.x - mouse.x, dy = s.y - mouse.y;
    const distance = Math.hypot(dx, dy);
    const glow = distance < 120 ? (1 - distance / 120) * .65 : 0;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r + glow, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${glow ? "199,184,255" : "210,215,255"},${Math.min(1, twinkle + glow)})`;
    ctx.shadowBlur = glow * 12; ctx.shadowColor = "#a78bfa"; ctx.fill(); ctx.shadowBlur = 0;
  }
  requestAnimationFrame(drawStars);
}
window.addEventListener("resize", resizeCanvas);
window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
resizeCanvas(); requestAnimationFrame(drawStars);

// Reveal sections on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Mobile navigation
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
}));

// Highlight the current navigation section
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));


// Personal links from config.js
const portfolioConfig = window.PORTFOLIO_CONFIG || {};
const githubLink = document.getElementById("githubLink");
const telegramLink = document.getElementById("telegramLink");
const emailLink = document.getElementById("emailLink");
if (githubLink && portfolioConfig.githubUrl) githubLink.href = portfolioConfig.githubUrl;
if (telegramLink && portfolioConfig.telegramUrl) telegramLink.href = portfolioConfig.telegramUrl;
if (emailLink && portfolioConfig.ownerEmail) emailLink.href = `mailto:${portfolioConfig.ownerEmail}`;

// Contact form providers (first configured one wins):
// 1) googleScriptUrl    — Google Apps Script Web App: Google Sheets database + Gmail.
// 2) web3formsAccessKey — Web3Forms: email + dashboard storage.
// 3) formEndpoint       — Formspree / Formcarry / FormSubmit / any JSON form backend.
// 4) EmailJS            — classic EmailJS template.
// 5) ownerEmail         — FormSubmit AJAX directly to ownerEmail (no signup).
// 6) mailto fallback    — if the network request fails or nothing is configured.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  const status = document.getElementById("formStatus");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const submitLabel = submitButton ? submitButton.querySelector(".send-label") : null;
  const originalLabel = submitLabel ? submitLabel.textContent : "";
  const emailReady = Boolean(
    portfolioConfig.emailjsPublicKey &&
    portfolioConfig.emailjsServiceId &&
    portfolioConfig.emailjsTemplateId &&
    window.emailjs
  );
  if (emailReady) {
    window.emailjs.init({ publicKey: portfolioConfig.emailjsPublicKey });
  }

  const setStatus = (text, type) => {
    status.textContent = text;
    status.className = "form-status" + (type ? ` ${type}` : "");
  };
  const setBusy = (busy) => {
    if (!submitButton) return;
    submitButton.disabled = busy;
    if (submitLabel) submitLabel.textContent = busy ? "Yuborilmoqda..." : originalLabel;
  };
  const openMailApp = (data) => {
    const destination = portfolioConfig.ownerEmail || "";
    const subject = encodeURIComponent(`[AAB_012.uz] ${data.topic} — ${data.from_name}`);
    const body = encodeURIComponent(`Ism: ${data.from_name}\nEmail: ${data.reply_to}\nMavzu: ${data.topic}\n\nXabar:\n${data.message}`);
    window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
  };
  const fetchWithTimeout = async (url, options = {}, timeoutMs = 15000) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  };

  const sendViaGoogleScript = async (data) => {
    const response = await fetchWithTimeout(portfolioConfig.googleScriptUrl, {
      method: "POST",
      redirect: "follow",
      // text/plain avoids a CORS preflight, which Google Apps Script does not answer.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        name: data.from_name,
        email: data.reply_to,
        topic: data.topic,
        message: data.message
      })
    });
    const text = await response.text();
    let result = {};
    try { result = JSON.parse(text); } catch (_) { /* non-JSON response */ }
    if (!response.ok || result.success === false) {
      throw new Error(result.message || "Google Script xatoligi");
    }
  };

  const sendViaWeb3Forms = async (data) => {
    const response = await fetchWithTimeout("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        access_key: portfolioConfig.web3formsAccessKey,
        subject: `[AAB_012.uz] ${data.topic} — ${data.from_name}`,
        from_name: "AAB_012.uz Portfolio",
        name: data.from_name,
        email: data.reply_to,
        replyto: data.reply_to,
        topic: data.topic,
        message: data.message
      })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success !== true) {
      throw new Error(result.message || `Web3Forms xatoligi (${response.status})`);
    }
  };

  const sendViaFormSubmit = async (data, endpoint) => {
    const url = endpoint ||
      `https://formsubmit.co/ajax/${String(portfolioConfig.ownerEmail || "").trim()}`;
    const response = await fetchWithTimeout(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name: data.from_name,
        email: data.reply_to,
        topic: data.topic,
        message: data.message,
        _subject: `[AAB_012.uz] ${data.topic} — ${data.from_name}`,
        _replyto: data.reply_to,
        _template: "table",
        _captcha: "false"
      })
    }, 15000);
    const result = await response.json().catch(() => ({}));
    const ok = result.success === true || result.success === "true";
    if (!response.ok || !ok) {
      throw new Error(result.message || `FormSubmit xatoligi (${response.status})`);
    }
  };

  // Formspree, Formcarry yoki boshqa oddiy JSON qabul qiladigan backendlar uchun.
  const sendViaEndpoint = async (data) => {
    const endpoint = String(portfolioConfig.formEndpoint || "").trim();
    if (/formsubmit\.co/i.test(endpoint)) {
      return sendViaFormSubmit(data, endpoint);
    }
    const response = await fetchWithTimeout(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name: data.from_name,
        email: data.reply_to,
        topic: data.topic,
        message: data.message,
        _subject: `[AAB_012.uz] ${data.topic} — ${data.from_name}`,
        _replyto: data.reply_to
      })
    });
    const text = await response.text();
    let result = {};
    try { result = JSON.parse(text); } catch (_) { /* plain-text response */ }
    const failed = !response.ok ||
      result.success === false || result.success === "false" ||
      result.ok === false ||
      (Array.isArray(result.errors) && result.errors.length > 0) ||
      (typeof result.status === "string" && !/success|ok|sent/i.test(result.status));
    if (failed) {
      throw new Error(result.message || result.error || `Server xatoligi (${response.status})`);
    }
  };

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    // Hidden honeypot field: bots fill it, humans never see it.
    if (String(formData.get("_honey") || "").trim()) return;

    const data = {
      from_name: String(formData.get("name") || "").trim(),
      reply_to: String(formData.get("email") || "").trim(),
      topic: String(formData.get("topic") || "Savol"),
      message: String(formData.get("message") || "").trim(),
      to_email: portfolioConfig.ownerEmail || ""
    };
    if (!data.from_name || !data.reply_to || !data.message) return;

    setBusy(true);
    setStatus("Xabaringiz yuborilmoqda...");
    try {
      if (portfolioConfig.googleScriptUrl) {
        await sendViaGoogleScript(data);
      } else if (portfolioConfig.web3formsAccessKey) {
        await sendViaWeb3Forms(data);
      } else if (String(portfolioConfig.formEndpoint || "").trim()) {
        await sendViaEndpoint(data);
      } else if (emailReady) {
        await window.emailjs.send(
          portfolioConfig.emailjsServiceId,
          portfolioConfig.emailjsTemplateId,
          data
        );
      } else {
        openMailApp(data);
        setStatus("Email ilovasi ochilmoqda. Xabarni tekshirib, o‘zingiz yuboring.");
        setBusy(false);
        return;
      }
      setStatus("Xabaringiz muvaffaqiyatli yuborildi. Rahmat!", "success");
      contactForm.reset();
    } catch (error) {
      const message = String((error && error.message) || "");
      if (/activat|confirm/i.test(message)) {
        setStatus("Gmail'ingizga tasdiqlash xati yuborildi. Iltimos, o'sha xatdagi havolani bir marta bosib tasdiqlang, keyin xabarni qaytadan yuboring.");
      } else if (portfolioConfig.ownerEmail) {
        openMailApp(data);
        setStatus("Avtomatik yuborishda xatolik yuz berdi. Email ilovangiz ochildi — xabarni o'sha yerdan yuboring.", "error");
      } else {
        setStatus("Yuborishda xatolik yuz berdi. Keyinroq qaytadan urinib ko‘ring.", "error");
      }
    }
    setBusy(false);
  });
}


// Subtle pointer glow for interactive cards (disabled on touch devices).
if (window.matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".skill-card, .project-card, .fact-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
    });
  });
}
