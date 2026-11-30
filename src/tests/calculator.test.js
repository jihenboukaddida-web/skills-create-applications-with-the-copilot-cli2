const {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  exponentiate,
  squareRoot,
  calculate,
} = require('../calculator');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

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

describe('additional arithmetic operations', () => {
  test.each([
    [10, 3, 1],
    [-10, 3, -1],
    [5.5, 2, 1.5],
  ])('calculates the remainder of %p and %p', (left, right, expected) => {
    expect(modulo(left, right)).toBe(expected);
  });

  test('rejects modulo by zero', () => {
    expect(() => modulo(10, 0)).toThrow(RangeError);
    expect(() => modulo(10, -0)).toThrow(RangeError);
  });

  test.each([
    [2, 3, 8],
    [4, -1, 0.25],
    [-2, 3, -8],
    [0, 0, 1],
  ])('raises %p to the power %p', (left, right, expected) => {
    expect(exponentiate(left, right)).toBe(expected);
  });

  test.each([[-2, 0.5], [0, -1], [10, 1000]])(
    'rejects non-real or non-finite powers of %p and %p',
    (left, right) => {
      expect(() => exponentiate(left, right)).toThrow(RangeError);
    },
  );

  test.each([[9, 3], [0, 0], [0.25, 0.5]])(
    'calculates the square root of %p',
    (value, expected) => {
      expect(squareRoot(value)).toBe(expected);
    },
  );

  test('rejects square roots of negative numbers', () => {
    expect(() => squareRoot(-1)).toThrow(RangeError);
  });

  test.each([NaN, Infinity, -Infinity, '4', undefined])(
    'rejects invalid operands: %p',
    (value) => {
      expect(() => modulo(value, 2)).toThrow(TypeError);
      expect(() => modulo(2, value)).toThrow(TypeError);
      expect(() => exponentiate(value, 2)).toThrow(TypeError);
      expect(() => exponentiate(2, value)).toThrow(TypeError);
      expect(() => squareRoot(value)).toThrow(TypeError);
    },
  );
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
    ['%', 10, 3, 1],
    ['modulo', 10, 3, 1],
    ['**', 2, 3, 8],
    ['exponentiate', 2, 3, 8],
    ['exponentiation', 2, 3, 8],
    ['power', 2, 3, 8],
    ['sqrt', 9, undefined, 3],
    ['squareroot', 9, undefined, 3],
  ])(
    'calculates %p with operands %p and %p',
    (operation, left, right, expected) => {
      expect(calculate(operation, left, right)).toBe(expected);
    },
  );

  test('rejects unsupported operations', () => {
    expect(() => calculate('unknown', 10, 3)).toThrow(
      'Unsupported operation. Use add, subtract, multiply, divide, modulo, power, or sqrt.',
    );
  });

  test('preserves division by zero errors', () => {
    expect(() => calculate('/', 20, 0)).toThrow(
      new RangeError('Cannot divide by zero.'),
    );
  });

  test('preserves errors from new operations', () => {
    expect(() => calculate('modulo', 10, 0)).toThrow(RangeError);
    expect(() => calculate('power', -2, 0.5)).toThrow(RangeError);
    expect(() => calculate('sqrt', -1)).toThrow(RangeError);
  });
});

describe('calculator CLI', () => {
  const calculatorPath = path.join(__dirname, '..', 'calculator.js');

  test.each([
    [['modulo', '10', '3'], '1'],
    [['power', '2', '3'], '8'],
    [['SQRT', '9'], '3'],
    [['add', '2', '3'], '5'],
  ])('prints the result for %p', (args, expected) => {
    const result = spawnSync(process.execPath, [calculatorPath, ...args], { encoding: 'utf8' });
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe(expected);
    expect(result.stderr).toBe('');
  });

  test.each([
    [['modulo', '10', '0'], 'Cannot calculate modulo by zero.'],
    [['power', '-2', '0.5'], 'Exponentiation must produce a finite real number.'],
    [['sqrt', '-1'], 'Cannot calculate the square root of a negative number.'],
    [['sqrt', 'nope'], 'Operand must be a finite number.'],
    [['sqrt', '9', '2'], 'Usage:'],
    [['power', '2'], 'Usage:'],
  ])('reports an error for %p', (args, expected) => {
    const result = spawnSync(process.execPath, [calculatorPath, ...args], { encoding: 'utf8' });
    expect(result.status).toBe(1);
    expect(result.stdout).toBe('');
    expect(result.stderr).toContain(expected);
  });
});
