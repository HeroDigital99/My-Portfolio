(() => {
  const initShared = () => {
    document.querySelectorAll("[data-current-year]").forEach((node) => { node.textContent = "2026"; });

    const form = document.querySelector("[data-contact-form]");
    if (form) {
      const status = form.querySelector("[data-form-status]");
      const fields = [...form.querySelectorAll("input[required], textarea[required]")];
      const setError = (field, message) => {
        const error = form.querySelector(`[data-error-for="${field.id}"]`);
        if (error) error.textContent = message;
        field.setAttribute("aria-invalid", message ? "true" : "false");
      };
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        let valid = true;
        fields.forEach((field) => {
          const value = field.value.trim();
          let message = "";
          if (!value) message = "This field is required.";
          else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Enter a valid email address.";
          setError(field, message);
          if (message) valid = false;
        });
        if (!valid) {
          status.textContent = "Please review the highlighted fields.";
          status.dataset.state = "error";
          return;
        }
        const subject = encodeURIComponent(form.querySelector("[name=subject]").value.trim());
        const message = encodeURIComponent(`Name: ${form.querySelector("[name=full-name]").value.trim()}\nEmail: ${form.querySelector("[name=email]").value.trim()}\n\n${form.querySelector("[name=message]").value.trim()}`);
        status.textContent = "Opening your email app with the message ready to send.";
        status.dataset.state = "success";
        window.location.href = `mailto:Husseinseliman1@gmail.com?subject=${subject}&body=${message}`;
      });
      fields.forEach((field) => field.addEventListener("input", () => setError(field, "")));
    }
  };

  document.addEventListener("DOMContentLoaded", initShared, { once: true });
})();
