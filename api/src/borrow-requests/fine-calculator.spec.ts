
import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const ratePerDay = 5;

  it('should return zero when a book is returned on time', () => {
    const dueDate = new Date('2026-12-10T12:00:00');
    const returnDate = new Date('2026-12-10T12:00:00');

    expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(0);
  });

  it('should return zero when a book is returned early', () => {
    const dueDate = new Date('2026-12-10T12:00:00');
    const returnDate = new Date('2026-12-08T12:00:00');

    expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(0);
  });

  it('should calculate R5 for one day late', () => {
    const dueDate = new Date('2026-12-10T12:00:00');
    const returnDate = new Date('2026-12-11T12:00:00');

    expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(5);
  });

  it('should calculate R15 for three days late', () => {
    const dueDate = new Date('2026-12-10T12:00:00');
    const returnDate = new Date('2026-12-13T12:00:00');

    expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(15);
  });

  it('should round up a partial overdue day to one full day', () => {
    const dueDate = new Date('2026-12-10T12:00:00');
    const returnDate = new Date('2026-12-10T13:00:00');

    expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(5);
  });

  it('should reject a negative fine rate', () => {
    const dueDate = new Date('2026-12-10T12:00:00');
    const returnDate = new Date('2026-12-11T12:00:00');

    expect(() => calculateFine(dueDate, returnDate, -5)).toThrow(
      'Fine rate cannot be negative',
    );
  });
});
