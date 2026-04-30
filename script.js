// SMOOTH SCROLL (NAV LINKS)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});


// CONTACT FORM (SAFE VERSION)
const form = document.querySelector(".contact form");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const button = form.querySelector("button");
    button.innerText = "Sending...";

    const data = {
      name: form.querySelector('input[type="text"]').value,
      email: form.querySelector('input[type="email"]').value,
      message: form.querySelector("textarea").value
    };

    try {
      const res = await fetch("YOUR_CLOUDFLARE_WORKER_URL", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      if (res.ok) {
        button.innerText = "Sent!";
        form.reset();
      } else {
        button.innerText = "Error!";
      }

    } catch (err) {
      button.innerText = "Failed!";
    }

    setTimeout(() => {
      button.innerText = "Send";
    }, 3000);
  });
}


// SCROLL ANIMATION
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll("section, .card, .feature-card, .team-card").forEach(el => {
  el.classList.add("hidden");
  observer.observe(el);
});