const enquiry = document.querySelector('#enquiry');
const message = enquiry.elements.message;
message.addEventListener('input', () => {
  message.setCustomValidity(message.value.trim() ? '' : 'Please enter your message.');
});
enquiry.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(enquiry);
  const body = [
    fields.get('message').trim(), '',
    fields.get('first').trim() + ' ' + fields.get('last').trim(),
    fields.get('email').trim(), fields.get('phone').trim()
  ].join('\r\n');
  window.location.href = enquiry.action + '?subject=NG%20Pure%20enquiry&body=' + encodeURIComponent(body);
});
