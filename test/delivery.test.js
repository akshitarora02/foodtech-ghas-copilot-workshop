const { calculateEta } = require('../src/utils/delivery');

describe('calculateEta', () => {
  test('adds prep time to travel time under normal traffic', () => {
    expect(calculateEta(10, 'normal')).toBe(45);
  });

  test('rejects negative distance', () => {
    expect(() => calculateEta(-1)).toThrow();
  });
});
