const form = document.querySelector("#contactForm");
const status = document.querySelector("#formStatus");

// PŘED ZVEŘEJNĚNÍM DOPLŇ SVŮJ KONTAKTNÍ E-MAIL:
const CONTACT_EMAIL = "DOPLN_EMAIL";

if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    if (CONTACT_EMAIL === "DOPLN_EMAIL") {
      status.textContent = "Formulář funguje, ale před zveřejněním doplň v souboru script.js svůj kontaktní e-mail.";
      return;
    }

    const data = new FormData(form);
    const subject = encodeURIComponent("Poptávka – Vex Web Studio");
    const body = encodeURIComponent(
      `Jméno: ${data.get("name")}\nE-mail: ${data.get("email")}\n\nZpráva:\n${data.get("message")}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    status.textContent = "Otevírám váš e-mailový program.";
  });
}