
import { handleNetworkError, handleAPIError, getUserFriendlyMessage, logError } from '../utils/errorHandler';

// Безопасный вызов Gemini API через backend proxy
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const getGeminiResponse = async (userPrompt: string): Promise<string> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/gemini/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: userPrompt }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const appError = handleAPIError(
        new Error(errorData.error || `HTTP error! status: ${response.status}`),
        response.status
      );
      logError(appError, { userPrompt });
      return getUserFriendlyMessage(appError);
    }

    const data = await response.json();
    
    if (data.success && data.text) {
      return data.text;
    }
    
    return data.error || "Не удалось получить ответ от сервера.";
  } catch (error) {
    const appError = handleNetworkError(error);
    logError(appError, { userPrompt });
    return getUserFriendlyMessage(appError);
  }
};
