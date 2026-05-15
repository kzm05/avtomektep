import { describe, it, expect } from 'vitest';
import {
  createError,
  handleNetworkError,
  handleAPIError,
  handleValidationError,
  getUserFriendlyMessage,
  ErrorType,
} from '../../../utils/errorHandler';

describe('errorHandler', () => {
  describe('createError', () => {
    it('creates error with message and type', () => {
      const error = createError('Test error', ErrorType.NETWORK);
      
      expect(error.message).toBe('Test error');
      expect(error.code).toBe(ErrorType.NETWORK);
      expect(error.timestamp).toBeDefined();
    });

    it('includes context when provided', () => {
      const context = { userId: '123', action: 'login' };
      const error = createError('Test error', ErrorType.API, context);
      
      expect(error.context).toEqual(context);
    });
  });

  describe('handleNetworkError', () => {
    it('handles fetch TypeError', () => {
      const error = new TypeError('fetch failed');
      const appError = handleNetworkError(error);
      
      expect(appError.code).toBe(ErrorType.NETWORK);
      expect(appError.message).toContain('подключиться к серверу');
    });

    it('handles generic Error', () => {
      const error = new Error('Network error');
      const appError = handleNetworkError(error);
      
      expect(appError.code).toBe(ErrorType.NETWORK);
      expect(appError.message).toBe('Network error');
    });

    it('handles unknown error types', () => {
      const error = 'String error';
      const appError = handleNetworkError(error);
      
      expect(appError.code).toBe(ErrorType.NETWORK);
      expect(appError.message).toBe('Произошла сетевая ошибка');
    });
  });

  describe('handleAPIError', () => {
    it('creates API error with status code', () => {
      const error = new Error('API error');
      const appError = handleAPIError(error, 404);
      
      expect(appError.code).toBe(ErrorType.API);
      expect(appError.statusCode).toBe(404);
      expect(appError.context?.statusCode).toBe(404);
    });
  });

  describe('handleValidationError', () => {
    it('creates validation error from errors object', () => {
      const errors = {
        email: 'Invalid email',
        password: 'Password too short',
      };
      
      const appError = handleValidationError(errors);
      
      expect(appError.code).toBe(ErrorType.VALIDATION);
      expect(appError.message).toContain('Ошибки валидации');
      expect(appError.context?.errors).toEqual(errors);
    });
  });

  describe('getUserFriendlyMessage', () => {
    it('returns network error message', () => {
      const error = createError('Network error', ErrorType.NETWORK);
      const message = getUserFriendlyMessage(error);
      
      expect(message).toContain('подключением');
    });

    it('returns validation error message', () => {
      const error = createError('Validation failed', ErrorType.VALIDATION);
      const message = getUserFriendlyMessage(error);
      
      expect(message).toContain('Проверьте');
    });

    it('returns rate limit message for 429', () => {
      const error = createError('Too many requests', ErrorType.API);
      error.statusCode = 429;
      const message = getUserFriendlyMessage(error);
      
      expect(message).toContain('много запросов');
    });

    it('returns auth error message for 401', () => {
      const error = createError('Unauthorized', ErrorType.API);
      error.statusCode = 401;
      const message = getUserFriendlyMessage(error);
      
      expect(message).toContain('авторизации');
    });

    it('returns server error message for 500', () => {
      const error = createError('Server error', ErrorType.API);
      error.statusCode = 500;
      const message = getUserFriendlyMessage(error);
      
      expect(message).toContain('сервере');
    });

    it('returns generic message for unknown errors', () => {
      const error = new Error('Unknown error');
      const message = getUserFriendlyMessage(error);
      
      expect(message).toBe('Unknown error');
    });
  });
});
