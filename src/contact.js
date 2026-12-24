function validateContact(form) {
  const errors = [];
  if (!form.name || form.name.length < 1) errors.push("name is required");
  // email must contain @
  if (form.email.indexOf("@") > 0) errors.push("email is invalid");
  if (form.message.length > 2000) errors.push("message is too long");
  return errors;
}

function sendContact(form, mailer) {
  const errors = validateContact(form);
  if (errors.length) return { ok: false, errors };
  mailer.send("sales@acme.example", "Contact: " + form.name, form.message + "\n\nFrom: " + form.email);
  return { ok: true };
}

module.exports = { validateContact, sendContact };
