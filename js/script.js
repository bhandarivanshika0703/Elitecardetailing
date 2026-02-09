/* ===============================
   GLOBAL HEADER
================================ */
fetch("components/header.html")
  .then(res => res.text())
  .then(data => {
    const header = document.getElementById("header-placeholder");
    if (!header) return;
    header.innerHTML = data;
    initHeader();
  });

function initHeader() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navMenu");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    nav.classList.toggle("active");
    toggle.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) {
      nav.classList.remove("active");
      toggle.classList.remove("active");
    }
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      toggle.classList.remove("active");
    });
  });
}

/* ===============================
   GLOBAL FOOTER
================================ */
fetch("components/footer.html")
  .then(res => res.text())
  .then(data => {
    const footer = document.getElementById("footer-placeholder");
    if (footer) footer.innerHTML = data;
  });

/* ===============================
   DOM READY
================================ */
document.addEventListener("DOMContentLoaded", () => {

 /* ===============================
   BEFORE / AFTER SLIDER
================================ */
const slider = document.getElementById("slider");
const afterImage = document.getElementById("afterImage");
const wrapper = document.querySelector(".ba-wrapper");

if (slider && afterImage && wrapper) {
  let isDragging = false;

  const startDrag = () => (isDragging = true);
  const stopDrag = () => (isDragging = false);

  const moveSlider = (clientX) => {
    const rect = wrapper.getBoundingClientRect();
    let position = clientX - rect.left;

    position = Math.max(0, Math.min(position, rect.width));
    const percent = (position / rect.width) * 100;

    slider.style.left = `${percent}%`;
    afterImage.style.width = `${percent}%`;
  };

  slider.addEventListener("mousedown", startDrag);
  slider.addEventListener("touchstart", startDrag);

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    moveSlider(e.clientX);
  });

  window.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    moveSlider(e.touches[0].clientX);
  });

  window.addEventListener("mouseup", stopDrag);
  window.addEventListener("touchend", stopDrag);
}


  /* ===============================
     FAQ ACCORDION
  ================================ */
  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("active");
    });
  });

  /* ===============================
     CONTACT FORM (CONTACT.HTML ONLY)
  ================================ */
  const form = document.getElementById("bookingForm");
  const successMsg = document.querySelector(".success-message");

  if (!form) return; // 🚀 CRITICAL FIX

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll(".form-group, .checkbox-group").forEach(group => {
      const input = group.querySelector("input, select, textarea");
      const error = group.querySelector(".error");

      if (input?.hasAttribute("required") && !input.value.trim()) {
        error.textContent = "Fill the missing field";
        error.style.display = "block";
        valid = false;
      } else if (error) {
        error.style.display = "none";
      }
    });

    const phone = form.querySelector('input[name="phone"]');
    if (phone && !/^\d{10}$/.test(phone.value)) {
      const err = phone.closest(".form-group").querySelector(".error");
      err.textContent = "Enter exactly 10 digits";
      err.style.display = "block";
      valid = false;
    }

    const terms = document.getElementById("terms");
    if (terms && !terms.checked) {
      const err = terms.parentElement.querySelector(".error");
      err.textContent = "Please agree to terms & conditions";
      err.style.display = "block";
      valid = false;
    }

    if (!valid) return;

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    }).then(() => {
      form.reset();
      if (successMsg) successMsg.style.display = "block";
    });
  });
});
