const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");

toggle?.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  toggle.setAttribute("aria-label", open ? "Ouvrir le menu" : "Fermer le menu");
  nav.classList.toggle("open", !open);
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    toggle?.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  });
});

document.querySelectorAll("a[href='#mentions'], a[href='#confidentialite']").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const modal = document.querySelector("#legal-modal");
    modal.showModal();
    const target = link.getAttribute("href").slice(1);
    document.querySelector(`#${target}`).scrollIntoView();
  });
});

document.querySelector(".modal-close")?.addEventListener("click", () => {
  document.querySelector("#legal-modal").close();
});

document.querySelector("#year").textContent = new Date().getFullYear();

const emailAddress = "associationnedecrochepas@gmail.com";
document.querySelectorAll("[data-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const formName = form.dataset.form;
    const data = new FormData(form);
    const lines = [`Objet : ${formName}`];
    data.forEach((value, key) => {
      if (key !== "Consentement") lines.push(`${key} : ${value}`);
    });
    const subject = encodeURIComponent(formName);
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  });
});
