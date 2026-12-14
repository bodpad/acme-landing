'use strict';

const subscribers = new Set();

function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function subscribe(email) {
  if (!isValidEmail(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  const normalized = email.toLowerCase();
  if (subscribers.has(normalized)) {
    return { ok: true, alreadySubscribed: true };
  }
  subscribers.add(normalized);
  return { ok: true, alreadySubscribed: false };
}

function count() {
  return subscribers.size;
}

function reset() {
  subscribers.clear();
}

module.exports = { isValidEmail, subscribe, count, reset };
