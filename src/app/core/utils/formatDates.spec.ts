import { formatIsoStringToDate } from './formatDates';

describe('formatIsoStringToDate', () => {
  it('should return empty string if date is undefined', () => {
    expect(formatIsoStringToDate()).toBe('');
  });

  it('should return only the date part for an ISO string', () => {
    const isoString = '2025-10-07T03:51:07.399Z';
    expect(formatIsoStringToDate(isoString)).toBe('2025-10-07');
  });


  it('should return the string as-is if it does not contain "T"', () => {
    const str = '2025-10-07';
    expect(formatIsoStringToDate(str)).toBe('2025-10-07');
  });
});
