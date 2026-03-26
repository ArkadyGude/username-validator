import Validator from '../src/Validator';

describe('Validator.validateUsername', () => {
  let validator;

  beforeEach(() => {
    validator = new Validator();
  });

  test('should return true for valid usernames', () => {
    const validNames = [
      'user_name',
      'user-name',
      'a',
      'user_123_name',
      'user-123-name',
      'u_s-e-r',
      'user123name',
      'ab1c',
      'ab12cd',
      'ab123cd',
      'abc',
      'a1b2c',
      'validUsername',
      'username123name',
    ];
    validNames.forEach((name) => {
      expect(validator.validateUsername(name)).toBe(true);
    });
  });

  test('should return false for usernames starting with digit', () => {
    const invalid = [
      '1user',
      '123user',
      '0user',
      '12user',
      '1234user',
    ];
    invalid.forEach((name) => {
      expect(validator.validateUsername(name)).toBe(false);
    });
  });

  test('should return false for usernames starting with underscore', () => {
    const invalid = [
      '_user',
      '__user',
      '_123user',
      '_user123',
    ];
    invalid.forEach((name) => {
      expect(validator.validateUsername(name)).toBe(false);
    });
  });

  test('should return false for usernames starting with dash', () => {
    const invalid = [
      '-user',
      '--user',
      '-123user',
      '-user123',
    ];
    invalid.forEach((name) => {
      expect(validator.validateUsername(name)).toBe(false);
    });
  });

  test('should return false for usernames ending with digit', () => {
    const invalid = [
      'user1',
      'user123',
      'user_123',
      'user-123',
      'ab1c3',
    ];
    invalid.forEach((name) => {
      expect(validator.validateUsername(name)).toBe(false);
    });
  });

  test('should return false for usernames ending with underscore', () => {
    const invalid = [
      'user_',
      'user__',
      'user_123_',
      'user_name_',
    ];
    invalid.forEach((name) => {
      expect(validator.validateUsername(name)).toBe(false);
    });
  });

  test('should return false for usernames ending with dash', () => {
    const invalid = [
      'user-',
      'user--',
      'user-123-',
      'user-name-',
    ];
    invalid.forEach((name) => {
      expect(validator.validateUsername(name)).toBe(false);
    });
  });

  test('should return false for usernames with more than 3 consecutive digits', () => {
    const invalid = [
      'user1234',
      'user12345',
      '1234user',
      'us1234er',
      'a1234b',
      '12345',
      'ab1234cd',
    ];
    invalid.forEach((name) => {
      expect(validator.validateUsername(name)).toBe(false);
    });
  });

  test('should return false for usernames with invalid characters', () => {
    const invalid = [
      'user@name',
      'user!name',
      'user name',
      'user#name',
      'user$name',
      'русский',
      'user😊',
      'user.name',
      'user,name',
    ];
    invalid.forEach((name) => {
      expect(validator.validateUsername(name)).toBe(false);
    });
  });

  test('should return false for empty string', () => {
    expect(validator.validateUsername('')).toBe(false);
  });

  test('should return false for only digits', () => {
    expect(validator.validateUsername('123')).toBe(false);
    expect(validator.validateUsername('1234')).toBe(false);
  });

  test('should return false for only dash or underscore', () => {
    expect(validator.validateUsername('-')).toBe(false);
    expect(validator.validateUsername('_')).toBe(false);
    expect(validator.validateUsername('---')).toBe(false);
    expect(validator.validateUsername('___')).toBe(false);
  });
});
