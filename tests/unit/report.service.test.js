const { clearReports } = require('../../src/storage/reports.store');
const { storeReport, listUserReports, getUserReport } = require('../../src/services/report.service');

describe('report.service', () => {
  beforeEach(() => {
    clearReports();
  });

  test('stores and lists user-owned reports', () => {
    const report = storeReport({
      userId: 'user-1',
      applicationName: 'App',
      profile: {},
      findings: [{ severity: 'medium' }],
      totalScore: 4,
      riskLevel: 'low'
    });

    expect(listUserReports('user-1')).toHaveLength(1);
    expect(listUserReports('user-2')).toHaveLength(0);
    expect(report.userId).toBe('user-1');
  });

  test('blocks access to another user report', () => {
    const report = storeReport({
      userId: 'user-1',
      applicationName: 'App',
      profile: {},
      findings: [],
      totalScore: 0,
      riskLevel: 'low'
    });

    expect(() => getUserReport('user-2', report.id)).toThrow('Forbidden');
  });
});
