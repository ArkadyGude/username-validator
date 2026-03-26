export default class Validator {
  validateUsername(username) {
    const regex = /^(?![\d_-])[a-zA-Z0-9_-]+(?<![\d_-])$/;
    if (!regex.test(username)) return false;

    const consecutiveDigits = username.match(/\d{4,}/);
    return !consecutiveDigits;
  }
}
