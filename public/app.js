'use strict';

const form = document.getElementById('subscribe');
if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const res = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const body = await res.json();
    document.getElementById('subscribe-result').textContent = body.ok
      ? 'Thanks! You are on the list.'
      : body.error;
  });
}

const table = document.querySelector('#prices tbody');
if (table) {
  fetch('/api/prices')
    .then((res) => res.json())
    .then((rows) => {
      for (const row of rows) {
        const tr = document.createElement('tr');
        for (const value of [row.plan, row.monthly, row.yearly]) {
          const td = document.createElement('td');
          td.textContent = value;
          tr.appendChild(td);
        }
        table.appendChild(tr);
      }
    });
}
