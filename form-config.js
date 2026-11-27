/* ============================================================
   FORM SETTINGS: the only thing you need to edit.
   1. Go to web3forms.com, enter sunshinestatevendingfl@gmail.com,
      and copy the Access Key they email you.
   2. Paste it between the quotes below, replacing the PASTE text.
   ============================================================ */
window.SSV_FORMS_KEY = 'PASTE-YOUR-WEB3FORMS-ACCESS-KEY-HERE';

/* Email subject line for each form */
window.SSV_SUBJECTS = {
  'email-list': 'New Email Signup',
  'location-request': 'New Machine Request',
  'contact': 'New Website Message',
  'product-suggestion': 'New Snack Suggestion',
  'problem-report': 'Machine Problem Report'
};

/* Sends a form to your Gmail through Web3Forms. No need to edit below. */
window.ssvSend = async function (form, fd) {
  var key = window.SSV_FORMS_KEY || '';
  if (!key || key.indexOf('PASTE') === 0) throw new Error('nokey');
  fd = fd || new FormData(form);
  if (fd.get('botcheck')) return; /* spam bot filled the hidden box */
  var data = {};
  fd.forEach(function (v, k) {
    if (k === 'botcheck' || k === 'form-name' || v === '') return;
    data[k] = data[k] ? data[k] + ', ' + v : v;
  });
  data.access_key = key;
  var fname = form.getAttribute('name');
  data.subject = (window.SSV_SUBJECTS[fname] || 'New Website Message') + (data.machine ? ' · ' + data.machine : '');
  data.from_name = 'Sunshine State Vending Website';
  data.form = fname;
  var r = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(data)
  });
  var j = {};
  try { j = await r.json(); } catch (e) {}
  if (!r.ok || !j.success) throw new Error(j.message || String(r.status));
};
