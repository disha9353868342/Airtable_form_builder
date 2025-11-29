function shouldShowQuestion(rules, answersSoFar) {
  if (!rules) return true;

  const evaluateCondition = ({ questionKey, operator, value }) => {
    const answer = answersSoFar[questionKey];
    switch (operator) {
      case "equals": return answer === value;
      case "notEquals": return answer !== value;
      case "contains": return Array.isArray(answer) ? answer.includes(value) : false;
      default: return true;
    }
  };

  const results = rules.conditions.map(evaluateCondition);
  return rules.logic === "AND" ? results.every(Boolean) : results.some(Boolean);
}

module.exports = { shouldShowQuestion };
