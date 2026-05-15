import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getGeminiResponse } from '../../../services/geminiService';

// Мокаем fetch
global.fetch = vi.fn();

describe('geminiService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns response text on successful API call', async () => {
    const mockResponse = {
      success: true,
      text: 'Test response from AI',
    };

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await getGeminiResponse('Test question');

    expect(result).toBe('Test response from AI');
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/gemini/chat'),
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: 'Test question' }),
      })
    );
  });

  it('handles API error response', async () => {
    const mockErrorResponse = {
      error: 'API key invalid',
    };

    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => mockErrorResponse,
    });

    const result = await getGeminiResponse('Test question');

    expect(result).toContain('авторизации');
  });

  it('handles network errors', async () => {
    (global.fetch as any).mockRejectedValueOnce(
      new TypeError('fetch failed')
    );

    const result = await getGeminiResponse('Test question');

    expect(result).toContain('подключением');
  });

  it('handles response without success flag', async () => {
    const mockResponse = {
      error: 'No response',
    };

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await getGeminiResponse('Test question');

    expect(result).toBe('No response');
  });

  it('handles malformed JSON response', async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => {
        throw new Error('Invalid JSON');
      },
    });

    const result = await getGeminiResponse('Test question');

    expect(result).toBeDefined();
    expect(typeof result).toBe('string');
  });
});
