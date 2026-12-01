// Simple calculator utility with an unsafe dynamic evaluation call
function evaluateExpression(expression) {
  return eval(expression);
}

module.exports = { evaluateExpression };
