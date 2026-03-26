import Validator from './Validator';

const validator = new Validator();

const testNames = [
  'user123name',
  '1user',
  'user-123',
  'user_name',
];

testNames.forEach((name) => {
  const result = validator.validateUsername(name);
  console.log(`"${name}" → ${result}`);
});
