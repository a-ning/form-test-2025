// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { dateStrToObj, dateObjToStr } from '../../../src/components/LoanForm/helpers';

describe('LoanForm/helpers', () => {
  describe('dateStrToObj', () => {
    test('returns null if there is no value', () => {
      expect(dateStrToObj(null)).toBe(null);
    });

    test('returns null if value is not a valid date', () => {
      expect(dateStrToObj(1234567)).toBe(null);
      expect(dateStrToObj('')).toBe(null);
    });
  });

  describe('dateObjToStr', () => {
    test('returns null if there is no value', () => {
      expect(dateObjToStr()).toBe(null);
    });

    test('returns null if obj is not a valid date object', () => {
      expect(dateObjToStr(1234567)).toBe(null);
      expect(dateObjToStr({ cat: 'tapioca' })).toBe(null);
    });
  });
});
