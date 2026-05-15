import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Проверка наличия API ключа
if (!process.env.GEMINI_API_KEY) {
  console.error('⚠️  GEMINI_API_KEY не установлен в переменных окружения!');
  console.error('Создайте файл .env и добавьте: GEMINI_API_KEY=your_key_here');
}

// Proxy endpoint для Gemini API
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { message } = req.body;

    // Валидация входных данных
    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Сообщение обязательно и должно быть непустой строкой' 
      });
    }

    // Проверка длины сообщения
    if (message.length > 5000) {
      return res.status(400).json({ 
        error: 'Сообщение слишком длинное (максимум 5000 символов)' 
      });
    }

    // Проверка наличия API ключа
    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY не настроен');
      return res.status(500).json({ 
        error: 'Серверная ошибка: API ключ не настроен' 
      });
    }

    // Инициализация Gemini AI
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    // Генерация ответа
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: `Вы — интеллектуальный помощник автошколы DriveFlow Academy. 
        Ваша задача — помогать студентам понимать ПДД (Правила Дорожного Движения), 
        отвечать на вопросы по теории вождения и безопасности на дорогах. 
        Отвечайте вежливо, профессионально и на русском языке. 
        Если вопрос не связан с вождением или автошколой, мягко верните разговор к теме обучения вождению.`,
        temperature: 0.7,
        topP: 0.9,
      },
    });

    // Отправка ответа
    res.json({ 
      text: response.text || 'Не удалось получить ответ от AI.',
      success: true 
    });

  } catch (error) {
    console.error('Gemini API Error:', error);
    
    // Обработка различных типов ошибок
    if (error.status === 429) {
      return res.status(429).json({ 
        error: 'Слишком много запросов. Пожалуйста, подождите немного и попробуйте снова.' 
      });
    }
    
    if (error.status === 401) {
      return res.status(401).json({ 
        error: 'Ошибка авторизации API. Обратитесь к администратору.' 
      });
    }

    if (error.status === 400) {
      return res.status(400).json({ 
        error: 'Неверный запрос. Проверьте формат сообщения.' 
      });
    }

    // Общая ошибка
    res.status(500).json({ 
      error: 'Произошла ошибка при обработке вашего запроса. Попробуйте еще раз позже.' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    hasApiKey: !!process.env.GEMINI_API_KEY 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend сервер запущен на http://localhost:${PORT}`);
  console.log(`📡 Gemini API proxy доступен на /api/gemini/chat`);
  if (!process.env.GEMINI_API_KEY) {
    console.warn('⚠️  ВНИМАНИЕ: GEMINI_API_KEY не установлен!');
  }
});
