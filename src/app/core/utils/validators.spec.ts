import { FormControl, FormGroup } from '@angular/forms';
import { dateInFutureValidator, oneYearAfterValidator } from './validators';

describe('Validators', () => {

  describe('dateInFutureValidator', () => {
    const validator = dateInFutureValidator();

    it('should return null if control is empty', () => {
      const control = new FormControl('');
      expect(validator(control)).toBeNull();
    });

    it('should return null if date is in the future', () => {
      const future = new Date();
      future.setDate(future.getDate() + 1);
      const control = new FormControl(future.toISOString());
      expect(validator(control)).toBeNull();
    });

    it('should return error if date is in the past', () => {
      const past = new Date();
      past.setDate(past.getDate() - 1);
      const control = new FormControl(past.toISOString());
      expect(validator(control)).toEqual({ dateInPast: true });
    });
  });

  describe('oneYearAfterValidator', () => {
    it('should return null if start or end is missing', () => {
      const group = new FormGroup({
        start: new FormControl(''),
        end: new FormControl('')
      });
      const validator = oneYearAfterValidator('start', 'end');
      expect(validator(group)).toBeNull();
    });

    it('should return null if end date is exactly one year after start', () => {
      const start = new Date();
      const end = new Date(start);
      end.setFullYear(start.getFullYear() + 1);

      const group = new FormGroup({
        start: new FormControl(start.toISOString()),
        end: new FormControl(end.toISOString())
      });
      const validator = oneYearAfterValidator('start', 'end');
      expect(validator(group)).toBeNull();
    });

    it('should return error if end date is not one year after start', () => {
      const start = new Date();
      const end = new Date(start);
      end.setFullYear(start.getFullYear() + 2);

      const group = new FormGroup({
        start: new FormControl(start.toISOString()),
        end: new FormControl(end.toISOString())
      });
      const validator = oneYearAfterValidator('start', 'end');
      expect(validator(group)).toEqual({ notOneYearAfter: true });
    });
  }); 
});
