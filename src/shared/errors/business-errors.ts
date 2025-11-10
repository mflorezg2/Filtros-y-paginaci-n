/* eslint-disable prettier/prettier */
export class BusinessLogicException extends Error {
  readonly type: BusinessError;

  constructor(message: string, type: BusinessError) {
    super(message);
    this.name = 'BusinessLogicException';
    this.type = type;

    // Fija la cadena de prototipos (necesario en TS/targets antiguos)
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export enum BusinessError {
  NOT_FOUND,
  PRECONDITION_FAILED,
  BAD_REQUEST
}