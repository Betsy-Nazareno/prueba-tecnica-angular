export const getErrorMessage = (errors:Record<string, boolean>): string =>{

  const errorMessages: Record<string, string> = {
    required: 'Este campo es requerido',
    minlength: 'Longitud mínima no válida',
    maxlength: 'Longitud máxima no válida',
    idAlreadyExists: 'Este ID ya ha sido registrado en el sistema',
    dateInPast: 'La fecha de liberacion no puede ser menor a la fecha actual',
    notOneYearAfter: 'La fecha de revision debe ser exactamente un año despues de la fecha de liberacion'
  };

  return Object.keys(errors)
    .map(key => errorMessages[key])
    .find(msg => !!msg) || '';
}