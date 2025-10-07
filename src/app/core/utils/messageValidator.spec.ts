import { getErrorMessage } from './messageValidator';

describe('getErrorMessage', () => {
  it('should return empty string if errors object is empty', () => {
    expect(getErrorMessage({})).toBe('');
  });

  it('should return the message for "required" error', () => {
    const errors = { required: true };
    expect(getErrorMessage(errors)).toBe('Este campo es requerido');
  });

  it('should return the message for "minlength" error', () => {
    const errors = { minlength: true };
    expect(getErrorMessage(errors)).toBe('Longitud mínima no válida');
  });

  it('should return the message for "maxlength" error', () => {
    const errors = { maxlength: true };
    expect(getErrorMessage(errors)).toBe('Longitud máxima no válida');
  });

  it('should return the message for "idAlreadyExists" error', () => {
    const errors = { idAlreadyExists: true };
    expect(getErrorMessage(errors)).toBe('Este ID ya ha sido registrado en el sistema');
  });

  it('should return the message for "dateInPast" error', () => {
    const errors = { dateInPast: true };
    expect(getErrorMessage(errors)).toBe('La fecha de liberacion no puede ser menor a la fecha actual');
  });

  it('should return the message for "notOneYearAfter" error', () => {
    const errors = { notOneYearAfter: true };
    expect(getErrorMessage(errors)).toBe('La fecha de revision debe ser exactamente un año despues de la fecha de liberacion');
  });

  it('should return empty string for unknown errors', () => {
    const errors = { unknownError: true };
    expect(getErrorMessage(errors)).toBe('');
  });

  it('should return the first valid message if multiple errors exist', () => {
    const errors = { unknownError: true, required: true, minlength: true };
    expect(getErrorMessage(errors)).toBe('Este campo es requerido');
  });
});
