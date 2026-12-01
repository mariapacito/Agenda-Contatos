export class AppError extends Error {
  constructor(status, type, message, details) {
    super(message);
    this.status = status; 
    this.type = type; 
    this.details = details; 
  }
}