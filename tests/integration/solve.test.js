const { clearUsers } = require('../../src/storage/users.store');
const { clearReports } = require('../../src/storage/reports.store');
const { solve } = require('../../src/solve');

describe('solve workflow', () => {
  beforeEach(() => {
    clearUsers();
    clearReports();
  });

  test('solve workflow returns structured result', async () => {
    const result = await solve();

    expect(result.success).toBe(true);
    expect(result.reportSummary).toMatchObject({
      findingsCount: expect.any(Number),
      totalScore: expect.any(Number),
      riskLevel: expect.any(String)
    });
    expect(result.findingsCount).toBeGreaterThan(0);
  });
});
