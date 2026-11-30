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
    default:
      throw new Error(
        'Unsupported operation. Use add, subtract, multiply, or divide.',
      );
  }
}

function runCli(argumentsList) {
  if (argumentsList.length !== 3) {
    throw new Error(
      'Usage: node src/calculator.js <add|subtract|multiply|divide> <left> <right>',
    );
  }

  const [operation, leftInput, rightInput] = argumentsList;
  const left = Number(leftInput);
  const right = Number(rightInput);

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError('Both operands must be finite numbers.');
  }

  console.log(calculate(operation.toLowerCase(), left, right));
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
  calculate,
};
