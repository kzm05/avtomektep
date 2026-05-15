import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';
import { X, Eye, EyeOff } from 'lucide-react';

// Схема валидации для формы логина
const loginFormSchema = z.object({
  emailOrIIN: z.string()
    .min(1, 'Поле обязательно для заполнения')
    .refine(
      (value) => {
        // Проверка на email или ИИН (12 цифр)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const iinRegex = /^\d{12}$/;
        return emailRegex.test(value) || iinRegex.test(value);
      },
      {
        message: 'Введите корректный email или ИИН (12 цифр)',
      }
    ),
  password: z.string()
    .min(6, 'Пароль должен содержать минимум 6 символов')
    .max(100, 'Пароль не должен превышать 100 символов'),
});

type LoginFormData = z.infer<typeof loginFormSchema>;

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
    onDemoLogin?: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onDemoLogin }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginFormSchema),
    });

    if (!isOpen) return null;

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
            reset();
        }
    };

    const onSubmit = async (data: LoginFormData) => {
        setIsSubmitting(true);
        
        try {
            // Здесь будет реальный API вызов для авторизации
            // Пока симулируем проверку
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            console.log('Данные для входа:', data);
            toast.success('Вход выполнен успешно!');
            
            // Вызываем callback для демо-логина
            if (onDemoLogin) {
                onDemoLogin();
            }
            
            reset();
        } catch (error) {
            console.error('Ошибка входа:', error);
            toast.error('Неверный email/ИИН или пароль. Попробуйте еще раз.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={handleOverlayClick}
        >
            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                    <X size={24} />
                </button>

                {/* Header */}
                <h2 className="text-3xl font-bold text-slate-900 mb-8">Вход</h2>

                {/* Form */}
                <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
                    {/* Email/IIN Field */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-slate-700">
                            Электронная почта или ИИН <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="email@example.com или 123456789012"
                            {...register('emailOrIIN')}
                            className={`w-full px-4 py-3.5 border rounded-xl focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400 ${
                                errors.emailOrIIN
                                    ? 'border-red-300 focus:ring-red-500'
                                    : 'border-slate-200 focus:ring-blue-500 focus:border-transparent'
                            }`}
                        />
                        {errors.emailOrIIN && (
                            <p className="text-xs text-red-500 mt-1">{errors.emailOrIIN.message}</p>
                        )}
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-slate-700">
                            Пароль <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Введите пароль"
                                {...register('password')}
                                className={`w-full px-4 py-3.5 pr-12 border rounded-xl focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400 ${
                                    errors.password
                                        ? 'border-red-300 focus:ring-red-500'
                                        : 'border-slate-200 focus:ring-blue-500 focus:border-transparent'
                                }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
                        )}
                    </div>

                    {/* Forgot Password Link */}
                    <div className="text-right">
                        <a href="#forgot-password" className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
                            Забыли пароль?
                        </a>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? 'Вход...' : 'Войти'}
                    </button>

                    {/* eGov Login Button */}
                    <button
                        type="button"
                        className="w-full py-4 border-2 border-blue-600 text-blue-600 font-bold rounded-full hover:bg-blue-50 transition-all"
                    >
                        Войти с помощью eGov
                    </button>
                </form>

                {/* Footer */}
                <p className="text-center text-slate-500 mt-8">
                    У вас еще нет аккаунта?{' '}
                    <a href="#register" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                        Зарегистрироваться
                    </a>
                </p>
            </div>
        </div>
    );
};

export default LoginModal;
