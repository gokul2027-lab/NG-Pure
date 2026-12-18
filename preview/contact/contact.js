const enquiry = document.querySelector('#enquiry');
enquiry.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(enquiry);
  const subject = 'NG Pure – ' + fields.get('topic');
  const body = [
    fields.get('message').trim(), '',
    fields.get('name').trim(), fields.get('email').trim()
  ].join('\r\n');
  const recipient = document.querySelector('#email-link').href;
  window.location.href = recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});
