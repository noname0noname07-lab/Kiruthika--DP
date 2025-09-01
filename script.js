/* Awards animation */

window.addEventListener("scroll", () => {

  const awards = document.querySelectorAll(".award-item");

  const trigger = window.innerHeight * 0.8;

  awards.forEach(award => {

    const top = award.getBoundingClientRect().top;

    if (top < trigger) {

      award.classList.add("show");

    }

  });

});

/* Contact form validation */

const form = document.getElementById("contactForm");

if (form) {

  form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const note = document.getElementById("formNote");

    if (!name || !email || !message) {

      note.textContent = "⚠️ Please fill all fields.";

      note.style.color = "orange";

      return;

    }

    note.textContent = "✅ Thanks, your message has been received!";

    note.style.color = "lightgreen";

    form.reset();

  });

}

/* Auto year */

const yearEl = document.getElementById("year");

if (yearEl) {

  yearEl.textContent = new Date().getFullYear();

}