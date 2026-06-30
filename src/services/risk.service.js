const severityWeights = {
  low: 1,
  medium: 4,
  high: 7,
  critical: 10
};

function calculateRisk(findings) {
  const totalScore = findings.reduce((score, finding) => {
    const weight = severityWeights[finding.severity] || 0;
    return score + weight;
  }, 0);

  let riskLevel = 'low';
  if (totalScore >= 31) {
    riskLevel = 'critical';
  } else if (totalScore >= 16) {
    riskLevel = 'high';
  } else if (totalScore >= 6) {
    riskLevel = 'medium';
  }

  return {
    totalScore,
    riskLevel
  };
}

module.exports = {
  calculateRisk,
  severityWeights
};
