/**
 * Unified abstract exception hierarchy providing observability mapping metrics.
 */
export abstract class BaseApplicationError extends Error {
  constructor(public readonly message: string, public readonly code: string) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class DomainValidationError extends BaseApplicationError {
  constructor(message: string) {
    super(message, "ERR_DOMAIN_VALIDATION");
  }
}

export class InfrastructureStorageError extends BaseApplicationError {
  constructor(message: string, public readonly originalError?: unknown) {
    super(message, "ERR_INFRASTRUCTURE_STORAGE");
  }
}

export class UnauthorizedAccessError extends BaseApplicationError {
  constructor(message: string) {
    super(message, "ERR_UNAUTHORIZED_ACCESS");
  }
}
