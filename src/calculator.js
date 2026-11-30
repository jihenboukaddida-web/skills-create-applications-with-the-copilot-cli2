'use strict';

/**
 * Add two numbers.
 */
function add(left, right) {
  return left + right;
}

/**
 * Subtract the right number from the left number.
 */
function subtract(left, right) {
  return left - right;
}

/**
 * Multiply two numbers.
 */
function multiply(left, right) {
  return left * right;
}

/**
 * Divide the left number by the right number.
 */
function divide(left, right) {
  if (right === 0) {
    throw new RangeError('Cannot divide by zero.');
  }

  return left / right;
}

/**
 * Return the remainder after dividing the left number by the right number.
 */
function modulo(left, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError('Both operands must be finite numbers.');
  }
  if (right === 0) {
    throw new RangeError('Cannot calculate modulo by zero.');
  }

  return left % right;
}

/**
 * Raise the left number to the power of the right number.
 */
function exponentiate(left, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError('Both operands must be finite numbers.');
  }
  const result = left ** right;
  if (!Number.isFinite(result)) {
    throw new RangeError('Exponentiation must produce a finite real number.');
  }

  return result;
}

/**
 * Return the square root of a number.
 */
function squareRoot(value) {
  if (!Number.isFinite(value)) {
    throw new TypeError('Operand must be a finite number.');
  }
  if (value < 0) {
    throw new RangeError('Cannot calculate the square root of a negative number.');
  }

  return Math.sqrt(value);
}

function calculate(operation, left, right) {
  switch (operation) {
    case '+':
    case 'add':
    case 'addition':
      return add(left, right);
    case '-':
    case 'subtract':
    case 'subtraction':
      return subtract(left, right);
    case '*':
    case 'multiply':
    case 'multiplication':
      return multiply(left, right);
    case '/':
    case 'divide':
    case 'division':
      return divide(left, right);
    case '%':
    case 'modulo':
      return modulo(left, right);
    case '**':
    case 'exponentiate':
    case 'exponentiation':
    case 'power':
      return exponentiate(left, right);
    case 'sqrt':
    case 'squareroot':
      return squareRoot(left);
    default:
      throw new Error(
        'Unsupported operation. Use add, subtract, multiply, divide, modulo, power, or sqrt.',
      );
  }
}

function runCli(argumentsList) {
  const operation = (argumentsList[0] || '').toLowerCase();
  const unary = operation === 'sqrt' || operation === 'squareroot';
  if (argumentsList.length !== (unary ? 2 : 3)) {
    throw new Error(
      'Usage: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <left> <right> or node src/calculator.js sqrt <value>',
    );
  }

  const [, leftInput, rightInput] = argumentsList;
  const left = Number(leftInput);
  const right = unary ? undefined : Number(rightInput);

  if (!Number.isFinite(left) || (!unary && !Number.isFinite(right))) {
    throw new TypeError(unary ? 'Operand must be a finite number.' : 'Both operands must be finite numbers.');
  }

  console.log(calculate(operation, left, right));
}

if (require.main === module) {
  try {
    runCli(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  exponentiate,
  squareRoot,
  calculate,
};
