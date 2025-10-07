import { HttpClient } from '@angular/common/http';
import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import { catchError, debounceTime, first, map, Observable, of, switchMap } from 'rxjs';
import { environment } from '../../../environments/environment';

export function dateInFutureValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const inputValue = control.value;
    if (!inputValue) return null; 

    const inputDate = new Date(inputValue);
    const today = new Date();

    today.setHours(0, 0, 0, 0);
    inputDate.setHours(0, 0, 0, 0);

    return inputDate >= today ? null : { dateInPast: true };
  };
}


export function oneYearAfterValidator(
  startField: string,
  endField: string
): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const start = group.get(startField)?.value;
    const end = group.get(endField)?.value;

    if (!start || !end) return null; 

    const startDate = new Date(start);
    const endDate = new Date(end);

    const oneYearLater = new Date(startDate);
    oneYearLater.setFullYear(startDate.getFullYear() + 1);

    oneYearLater.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

    const isValid = endDate.getTime() === oneYearLater.getTime();

    return isValid ? null : { notOneYearAfter: true };
  };
}

export function validateId(http: HttpClient): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) {
      return of(null);
    }
    return of(control.value).pipe(
      debounceTime(500), 
      switchMap(id =>  http.get<boolean>(`${environment.apiUrl}/bp/products/verification/${id}`)),
      map(response => (response ? { idAlreadyExists: true } : null)),
      catchError((e) => of(null)), 
      first() 
    );
  };
}