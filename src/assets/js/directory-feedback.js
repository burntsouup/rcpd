"use strict";

function parseFeedbackQuery(href) {
  try {
    var params = new URL(href).searchParams;
    var kind = params.get("kind") === "report" ? "report" : "suggest";
    return {
      kind: kind,
      doctor: (params.get("doctor") || "").trim(),
      location: (params.get("location") || "").trim(),
    };
  } catch (e) {
    return { kind: "suggest", doctor: "", location: "" };
  }
}

function subjectForFeedback(kind, doctor) {
  if (kind === "report" && doctor) return "RCPD directory update: " + doctor;
  if (kind === "report") return "RCPD directory correction";
  if (doctor) return "RCPD directory suggestion: " + doctor;
  return "RCPD directory suggestion";
}

function initDirectoryFeedback() {
  if (typeof document === "undefined") return;

  var form = document.getElementById("directory-feedback-form");
  if (!form) return;

  var kind = document.getElementById("feedback-kind");
  var doctor = document.getElementById("feedback-doctor");
  var location = document.getElementById("feedback-location");
  var messageLabel = document.getElementById("feedback-message-label");
  var message = document.getElementById("feedback-message");
  var hint = document.getElementById("feedback-message-hint");
  var subject = document.getElementById("feedback-subject");
  var submit = document.getElementById("feedback-submit");
  var status = document.getElementById("feedback-status");
  var initial = parseFeedbackQuery(window.location.href);

  kind.value = initial.kind;
  doctor.value = initial.doctor;
  location.value = initial.location;

  function updateCopy() {
    var isReport = kind.value === "report";
    messageLabel.textContent = isReport
      ? "What needs to be corrected?"
      : "How do you know this clinician treats RCPD?";
    message.placeholder = isReport
      ? "Describe what changed, with a source or current clinic profile when possible."
      : "For example: they treated you, a clinic profile says they offer the treatment, or another reliable source.";
    hint.textContent = isReport
      ? "Please do not include patient records or private contact details."
      : "You do not need to provide your symptoms or medical history.";
    subject.value = subjectForFeedback(kind.value, doctor.value.trim());
  }

  kind.addEventListener("change", updateCopy);
  doctor.addEventListener("input", updateCopy);
  updateCopy();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    submit.disabled = true;
    form.setAttribute("aria-busy", "true");
    status.hidden = false;
    status.className = "form-status";
    status.textContent = "Sending your feedback…";

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    })
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Formspree returned HTTP " + response.status);
        }
        window.location.assign(form.getAttribute("data-thank-you-url"));
      })
      .catch(function (error) {
        console.error("Directory feedback submission failed:", error);
        status.className = "form-status form-status--error";
        status.textContent = "Your message could not be sent. Please try again, or email ";
        var contactLink = document.createElement("a");
        var email = form.getAttribute("data-contact-email") || "support@noburp.info";
        contactLink.href = "mailto:" + email;
        contactLink.textContent = email;
        status.appendChild(contactLink);
        status.appendChild(document.createTextNode("."));
        submit.disabled = false;
        form.removeAttribute("aria-busy");
      });
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { parseFeedbackQuery, subjectForFeedback };
}

initDirectoryFeedback();
