// Simple calculator utility with an unsafe dynamic evaluation call
function evaluateExpression(expression) {
  return new Function('return ' + expression)();
}

module.exports = { evaluateExpression };