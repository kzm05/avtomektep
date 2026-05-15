/**
 * Централизованная обработка ошибок
 */

export interface AppError {
  message: string;
  code?: string;
  statusCode?: number;
  timestamp: string;
  context?: Record<string, unknown>;
}

/**
 * Типы ошибок приложения
 */
export enum ErrorType {
  NETWORK = 'NETWORK_ERROR',
  VALIDATION = 'VALIDATION_ERROR',
  API = 'API_ERROR',
  AUTH = 'AUTH_ERROR',
  UNKNOWN = 'UNKNOWN_ERROR',
}

/**
 * Создает стандартизированный объект ошибки
 */
export const createError = (
  message: string,
  type: ErrorType = ErrorType.UNKNOWN,
  context?: Record<string, unknown>
): AppError => {
  return {
    message,
    code: type,
    timestamp: new Date().toISOString(),
    context,
  };
};

/**
 * Обработка сетевых ошибок
 */
export const handleNetworkError = (error: unknown): AppError => {
  if (error instanceof TypeError && error.message.includes('fetch')) {
    return createError(
      'Не удалось подключиться к серверу. Проверьте подключение к интернету.',
      ErrorType.NETWORK
    );
  }

  if (error instanceof Error) {
    return createError(error.message, ErrorType.NETWORK);
  }

  return createError('Произошла сетевая ошибка', ErrorType.NETWORK);
};

/**
 * Обработка ошибок API
 */
export const handleAPIError = (error: unknown, statusCode?: number): AppError => {
  if (error instanceof Error) {
    return createError(
      error.message,
      ErrorType.API,
      { statusCode }
    );
  }

  return createError(
    'Произошла ошибка при обращении к серверу',
    ErrorType.API,
    { statusCode }
  );
};

/**
 * Обработка ошибок валидации
 */
export const handleValidationError = (errors: Record<string, string>): AppError => {
  const errorMessages = Object.values(errors).join(', ');
  return createError(
    `Ошибки валидации: ${errorMessages}`,
    ErrorType.VALIDATION,
    { errors }
  );
};

/**
 * Логирование ошибок (можно интегрировать с Sentry, LogRocket и т.д.)
 */
export const logError = (error: AppError | Error, context?: Record<string, unknown>) => {
  const errorData = error instanceof Error
    ? createError(error.message, ErrorType.UNKNOWN, { stack: error.stack, ...context })
    : { ...error, ...context };

  // В production можно отправлять в сервис мониторинга
  if (process.env.NODE_ENV === 'production') {
    // Пример интеграции с Sentry:
    // Sentry.captureException(error, { extra: context });
    console.error('Error logged:', errorData);
  } else {
    // В development выводим в консоль
    console.error('Error:', errorData);
  }
};

/**
 * Получение пользовательского сообщения об ошибке
 */
export const getUserFriendlyMessage = (error: AppError | Error): string => {
  const appError = error instanceof Error
    ? createError(error.message)
    : error;

  switch (appError.code) {
    case ErrorType.NETWORK:
      return 'Проблемы с подключением. Проверьте интернет и попробуйте снова.';
    
    case ErrorType.VALIDATION:
      return appError.message || 'Проверьте правильность заполнения формы.';
    
    case ErrorType.API:
      if (appError.statusCode === 429) {
        return 'Слишком много запросов. Подождите немного и попробуйте снова.';
      }
      if (appError.statusCode === 401) {
        return 'Ошибка авторизации. Проверьте ваши учетные данные.';
      }
      if (appError.statusCode === 404) {
        return 'Запрашиваемый ресурс не найден.';
      }
      if (appError.statusCode === 500) {
        return 'Ошибка на сервере. Попробуйте позже.';
      }
      return appError.message || 'Произошла ошибка при обращении к серверу.';
    
    case ErrorType.AUTH:
      return 'Ошибка авторизации. Пожалуйста, войдите снова.';
    
    default:
      return appError.message || 'Произошла непредвиденная ошибка.';
  }
};
