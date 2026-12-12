// Contact form rules — the backend (clccrm routes/appRoutes/websiteApi.js)
// checks exactly the same ones.
export const INTERESTS = ['CLC One', 'FranchiseX', 'Both', 'General Enquiry'];

export const EMPTY_FORM = { name: '', email: '', phone: '', company: '', interest: '', subject: '', message: '' };

export function validateContact(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!f.email.trim()) e.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'That email address does not look right.';
  const digits = f.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  if (!f.phone.trim()) e.phone = 'Please enter your phone number.';
  else if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a valid 10-digit mobile number.';
  if (!INTERESTS.includes(f.interest)) e.interest = 'Please choose what you are interested in.';
  if (f.subject.trim().length < 3) e.subject = 'Please add a short subject.';
  if (f.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.';
  return e;
}
