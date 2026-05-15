<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# DriveFlow Academy - Современная Автошкола

Веб-приложение для автошколы с интеграцией AI помощника по ПДД.

## 🚀 Быстрый старт

### Предварительные требования
- Node.js 18+ 
- npm или yarn

### Установка и запуск

1. **Установите зависимости:**
   ```bash
   npm install
   ```

2. **Настройте переменные окружения:**
   
   Создайте файл `.env` в корне проекта:
   ```env
   # Backend Server
   PORT=3001
   
   # Gemini API Key (получите на https://ai.google.dev/)
   GEMINI_API_KEY=your_gemini_api_key_here
   
   # Frontend API URL (опционально)
   VITE_API_URL=http://localhost:3001
   ```

3. **Запустите проект:**
   
   **Вариант 1:** Только frontend (без AI помощника)
   ```bash
   npm run dev
   ```
   
   **Вариант 2:** Frontend + Backend (полный функционал)
   ```bash
   # Терминал 1 - Backend сервер
   npm run dev:server
   
   # Терминал 2 - Frontend
   npm run dev
   ```

## 🔒 Безопасность

✅ **API ключ Gemini хранится только на сервере** - никогда не передается в клиентский код  
✅ **Все запросы к AI проходят через backend proxy** - защита от утечки ключей  
✅ **Валидация форм на клиенте и сервере** - защита от некорректных данных  

## ✨ Основные функции

- 📝 **Валидация форм** - все формы проверяют данные перед отправкой
- 🤖 **AI помощник по ПДД** - интеллектуальный чат-бот для вопросов о правилах дорожного движения
- 🎨 **Современный UI** - адаптивный дизайн с Tailwind CSS
- 📱 **Мобильная версия** - оптимизировано для всех устройств
- 🔐 **Безопасная авторизация** - защищенные формы входа

## 🛠️ Технологии

- **Frontend:** React 19, TypeScript, Vite
- **Стилизация:** Tailwind CSS
- **Валидация:** React Hook Form + Zod
- **Backend:** Express.js
- **AI:** Google Gemini API

## 📚 Документация

Подробная инструкция по настройке и использованию: [SETUP.md](./SETUP.md)

## 📝 Изменения

### Последние обновления:
- ✅ Добавлена валидация всех форм (react-hook-form + zod)
- ✅ Создан безопасный backend proxy для Gemini API
- ✅ Улучшена обработка ошибок
- ✅ Добавлены toast уведомления для обратной связи

View your app in AI Studio: https://ai.studio/apps/drive/1bIu4I8B5yLKhFEcZXtAvxEfDt5OO3Etk
