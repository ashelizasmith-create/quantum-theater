// Settings. The only file you edit to connect the form to your Google Sheet.
window.CONFIG = {
  // true closes the form: visitors see a short notice and nothing can be sent.
  // Change to false to reopen it.
  closed: true,
  // Paste the Apps Script web app URL between the quotes (it ends in /exec).
  // While this is empty the form runs as a preview and sends nothing.
  endpoint: "https://script.google.com/macros/s/AKfycbyfZOxFB2JDiz-p1mLeTyq8K5_48RM0p9pjNGxsJH3H8EotTmH1rDT0U2f5A8Keow/exec",
  // Session length, 20 minutes for now. Used in the welcome text and in Part 4.
  minutes: "20",
  // The coat check attendant and all the jokes. false gives the plain form.
  attendant: true,
  // Optional: an address people can write to about their answers. This is public.
  contact: "ashelizasmith@gmail.com",
  // Longest voice note, in seconds.
  maxSeconds: 180
};
