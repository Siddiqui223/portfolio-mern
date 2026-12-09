export const EMAIL = 'saima.sidd223@gmail.com';

const EMAIL_SUBJECT = 'Hello Saima — project enquiry';

const EMAIL_BODY = [
  'Hi Saima,',
  '',
  'I came across your portfolio and would like to talk about a project.',
  '',
  'What I have in mind:',
  '',
  '',
  'Thanks,',
  '',
].join('\n');

/*
 * Opens Gmail's compose window with the subject and message pre-filled,
 * so a visitor only has to add their details and press send.
 */
export const EMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  EMAIL
)}&su=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`;
