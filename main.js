document.addEventListener('DOMContentLoaded', () => {
  const utm = new URLSearchParams(location.search);
  document.querySelectorAll('input[name="utm_source"]').forEach(el => el.value = utm.get('utm_source') || '');
  document.querySelectorAll('input[name="utm_campaign"]').forEach(el => el.value = utm.get('utm_campaign') || '');
});