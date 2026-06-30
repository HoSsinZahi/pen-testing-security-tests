const { calculateRisk } = require('../../src/services/risk.service');

describe('risk.service', () => {
  test('calculates score and risk level', () => {
    const risk = calculateRisk([
      { severity: 'low' },
      { severity: 'medium' },
      { severity: 'high' }
    ]);

    expect(risk.totalScore).toBe(12);
    expect(risk.riskLevel).toBe('medium');
  });
});
