
import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const ratePerDay = 5;

  it('should return zero when a book is returned on time', () => {
    const dueDate = new Date('2026-12-10T12:00:00');
    const returnDate = new Date('2026-12-10T12:00:00');

    expect(
      calculateFine(dueDate, returnDate, ratePerDay),
    ).toBe(0);
  });

  it('should calculate a fine when a book is returned late', () => {
    const dueDate = new Date('2026-12-10T12:00:00');
    const returnDate = new Date('2026-12-13T12:00:00');

    expect(
      calculateFine(dueDate, returnDate, ratePerDay),
    ).toBe(15);
  });
});
