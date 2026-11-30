const {
  add,
  subtract,
  multiply,
  divide,
  calculate,
} = require('../calculator');

describe('basic arithmetic operations', () => {
  test.each([
    [2, 3, 5],
    [0, 7, 7],
    [-4, 6, 2],
    [1.5, 2.25, 3.75],
  ])('adds %p and %p to get %p', (left, right, expected) => {
    expect(add(left, right)).toBe(expected);
  });

  test.each([
    [10, 4, 6],
    [0, 7, -7],
    [-4, 6, -10],
    [5.5, 2.25, 3.25],
  ])('subtracts %p from %p to get %p', (left, right, expected) => {
    expect(subtract(left, right)).toBe(expected);
  });

  test.each([
    [45, 2, 90],
    [0, 7, 0],
    [-4, 6, -24],
    [1.5, 2, 3],
  ])('multiplies %p by %p to get %p', (left, right, expected) => {
    expect(multiply(left, right)).toBe(expected);
  });

  test.each([
    [20, 5, 4],
    [0, 7, 0],
    [-12, 3, -4],
    [7.5, 2.5, 3],
  ])('divides %p by %p to get %p', (left, right, expected) => {
    expect(divide(left, right)).toBe(expected);
  });

  test('rejects division by zero', () => {
    expect(() => divide(20, 0)).toThrow(
      new RangeError('Cannot divide by zero.'),
    );
  });
});

describe('calculate operation dispatcher', () => {
  test.each([
    ['+', 2, 3, 5],
    ['add', 2, 3, 5],
    ['addition', 2, 3, 5],
    ['-', 10, 4, 6],
    ['subtract', 10, 4, 6],
    ['subtraction', 10, 4, 6],
    ['*', 45, 2, 90],
    ['multiply', 45, 2, 90],
    ['multiplication', 45, 2, 90],
    ['/', 20, 5, 4],
    ['divide', 20, 5, 4],
    ['division', 20, 5, 4],
  ])(
    'calculates %p with operands %p and %p',
    (operation, left, right, expected) => {
      expect(calculate(operation, left, right)).toBe(expected);
    },
  );

  test('rejects unsupported operations', () => {
    expect(() => calculate('modulo', 10, 3)).toThrow(
      'Unsupported operation. Use add, subtract, multiply, or divide.',
    );
  });

  test('preserves division by zero errors', () => {
    expect(() => calculate('/', 20, 0)).toThrow(
      new RangeError('Cannot divide by zero.'),
    );
  });
});
