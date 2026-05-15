
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Toaster, toast } from 'react-hot-toast';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AuthPortal from './components/AuthPortal';
import SmartAssistant from './components/SmartAssistant';
import LoginModal from './components/LoginModal';
import Dashboard from './components/Dashboard';
import { Instagram, Youtube, Facebook, MapPin, Phone, Mail, Car } from 'lucide-react';
import { handleNetworkError, getUserFriendlyMessage, logError } from './utils/errorHandler';

// Схема валидации для контактной формы
const contactFormSchema = z.object({
  name: z.string()
    .min(2, 'Имя должно содержать минимум 2 символа')
    .max(50, 'Имя не должно превышать 50 символов')
    .regex(/^[а-яА-ЯёЁa-zA-Z\s]+$/, 'Имя может содержать только буквы'),
  phone: z.string()
    .min(10, 'Телефон должен содержать минимум 10 цифр')
    .regex(/^\+?7?\d{10,15}$/, 'Неверный формат телефона. Используйте формат: +7XXXXXXXXXX'),
  category: z.enum(['A', 'B', 'C'], {
    required_error: 'Пожалуйста, выберите категорию',
  }),
});

type ContactFormData = z.infer<typeof contactFormSchema>;


const App: React.FC = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'landing' | 'dashboard'>('landing');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // React Hook Form для контактной формы
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      category: 'B',
    },
  });

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  // For demo purposes - simulate login and go to dashboard
  const handleDemoLogin = () => {
    setIsLoginModalOpen(false);
    setCurrentPage('dashboard');
  };

  // Handle logout - return to landing page
  const handleLogout = () => {
    setCurrentPage('landing');
    window.scrollTo(0, 0);
  };

  // Обработка отправки контактной формы
  const onSubmitContactForm = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      // Здесь будет реальный API вызов
      // Пока симулируем отправку
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Отправленные данные:', data);
      toast.success('Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.');
      reset();
    } catch (error) {
      const appError = handleNetworkError(error);
      logError(appError, { formData: data });
      toast.error(getUserFriendlyMessage(appError));
    } finally {
      setIsSubmitting(false);
    }
  };

  // If viewing dashboard, show it instead of landing
  if (currentPage === 'dashboard') {
    return <Dashboard onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-[#fafaff]">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '12px',
            padding: '16px',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <Navbar onLoginClick={openLoginModal} />

      <main>
        <Hero />

        <AuthPortal onLoginClick={openLoginModal} />

        {/* Contact Form Section */}
        <section className="py-24 bg-white" id="contact">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-indigo-600 rounded-[50px] p-12 lg:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16 shadow-2xl shadow-indigo-200">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

              <div className="lg:w-1/2 text-white">
                <h2 className="text-3xl lg:text-4xl font-bold mb-8 uppercase">Подберем автошколу в вашем городе по вашим критериям</h2>
                <p className="text-indigo-100 text-lg mb-12">
                  Оставьте заявку, и наши эксперты подберут для вас оптимальный вариант обучения, учитывая бюджет, район и отзывы об инструкторах. Это бесплатно!
                </p>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 text-white/90">
                    <div className="bg-white/20 p-3 rounded-2xl"><Phone size={24} /></div>
                    <span className="text-xl font-bold">+7 (999) 000-00-00</span>
                  </div>
                  <div className="flex items-center space-x-4 text-white/90">
                    <div className="bg-white/20 p-3 rounded-2xl"><Mail size={24} /></div>
                    <span className="text-xl font-bold">hello@driveflow.ru</span>
                  </div>
                  <div className="flex items-center space-x-4 text-white/90">
                    <div className="bg-white/20 p-3 rounded-2xl"><MapPin size={24} /></div>
                    <span className="text-xl font-bold">ул. Водителей, 12, офис 404</span>
                  </div>
                </div>
              </div>

              <div className="lg:w-1/2 w-full">
                <div className="bg-white p-10 rounded-[40px] shadow-2xl">
                  <form onSubmit={handleSubmit(onSubmitContactForm)} className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Имя <span className="text-red-500">*</span>
                        </label>
                        <input 
                          type="text" 
                          placeholder="Иван" 
                          {...register('name')}
                          className={`w-full bg-slate-50 border rounded-2xl p-4 focus:outline-none focus:ring-2 transition-all ${
                            errors.name 
                              ? 'border-red-300 focus:ring-red-500' 
                              : 'border-slate-100 focus:ring-indigo-500'
                          }`}
                        />
                        {errors.name && (
                          <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Телефон <span className="text-red-500">*</span>
                        </label>
                        <input 
                          type="tel" 
                          placeholder="+7 (999) 123-45-67" 
                          {...register('phone')}
                          className={`w-full bg-slate-50 border rounded-2xl p-4 focus:outline-none focus:ring-2 transition-all ${
                            errors.phone 
                              ? 'border-red-300 focus:ring-red-500' 
                              : 'border-slate-100 focus:ring-indigo-500'
                          }`}
                        />
                        {errors.phone && (
                          <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Категория <span className="text-red-500">*</span>
                      </label>
                      <select 
                        {...register('category')}
                        className={`w-full bg-slate-50 border rounded-2xl p-4 focus:outline-none focus:ring-2 transition-all appearance-none ${
                          errors.category 
                            ? 'border-red-300 focus:ring-red-500' 
                            : 'border-slate-100 focus:ring-indigo-500'
                        }`}
                      >
                        <option value="B">Категория B (Легковые)</option>
                        <option value="A">Категория A (Мото)</option>
                        <option value="C">Категория C (Грузовые)</option>
                      </select>
                      {errors.category && (
                        <p className="text-xs text-red-500 mt-1">{errors.category.message}</p>
                      )}
                    </div>
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-indigo-600 text-white py-5 rounded-[24px] font-extrabold text-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Отправка...' : 'Подобрать автошколу'}
                    </button>
                    <p className="text-[10px] text-center text-slate-400">Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности</p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-8">
                <div className="bg-indigo-500 p-2 rounded-xl">
                  <Car className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold tracking-tight">DriveFlow Academy</span>
              </div>
              <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
                Первая технологичная автошкола. Мы обучаем вождению будущего. Доступно, безопасно, удобно.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="bg-white/10 p-3 rounded-xl hover:bg-white/20 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="bg-white/10 p-3 rounded-xl hover:bg-white/20 transition-colors"><Youtube size={20} /></a>
                <a href="#" className="bg-white/10 p-3 rounded-xl hover:bg-white/20 transition-colors"><Facebook size={20} /></a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-8">Навигация</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#courses" className="hover:text-white transition-colors">Курсы</a></li>
                <li><a href="#instructors" className="hover:text-white transition-colors">Инструкторы</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">О нас</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Отзывы</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-8">Ученикам</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Тесты ПДД</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Личный кабинет</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Расписание</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 text-center text-slate-500 text-sm">
            © 2024 DriveFlow Academy. Все права защищены. Разработано с любовью к дорогам.
          </div>
        </div>
      </footer>

      <SmartAssistant />

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={closeLoginModal}
        onDemoLogin={handleDemoLogin}
      />
    </div>
  );
};

export default App;
