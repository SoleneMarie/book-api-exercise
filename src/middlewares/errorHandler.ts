import { Request, Response, NextFunction } from "express";

//Classe personnalisée pour toutes les custom erreurs
export class AppError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

//Classe personnalisée pour erreurs 400
export class BadRequestError extends AppError {
  constructor(message: string) {
    super(message, 400);
  }
}

//Classe personnalisée pour erreurs 401
export class UnauthorizedError extends AppError {
  constructor(message: string) {
    super(message, 401);
  }
}

//Classe personnalisée pour erreurs 404
export class NotFoundError extends AppError {
  constructor(message: string) {
    super(message, 404);
  }
}

export function errorhandler(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.log(error);
  const status = error instanceof AppError ? error.statusCode : 500;
  const message =
    error instanceof AppError
      ? error.message
      : "Une erreur interne est survenue";
  res.status(status).json({ message });
}
