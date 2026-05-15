import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';
import {
    Car,
    Building2,
    Users,
    GraduationCap,
    Truck,
    User,
    HelpCircle,
    Settings,
    Bell,
    ChevronRight,
    Wallet,
    TrendingUp,
    Star,
    LogOut,
    LayoutGrid,
    UserCheck
} from 'lucide-react';

// Схема валидации для формы школы
const schoolFormSchema = z.object({
    bin: z.string()
        .min(12, 'БИН/ИИН должен содержать 12 символов')
        .max(12, 'БИН/ИИН должен содержать 12 символов')
        .regex(/^\d{12}$/, 'БИН/ИИН должен содержать только цифры'),
    address: z.string()
        .min(5, 'Адрес должен содержать минимум 5 символов')
        .max(200, 'Адрес не должен превышать 200 символов'),
    director: z.string()
        .min(3, 'ФИО должно содержать минимум 3 символа')
        .max(100, 'ФИО не должно превышать 100 символов')
        .regex(/^[а-яА-ЯёЁa-zA-Z\s]+$/, 'ФИО может содержать только буквы и пробелы'),
    phone: z.string()
        .min(10, 'Телефон должен содержать минимум 10 цифр')
        .regex(/^\+?7?\d{10,15}$/, 'Неверный формат телефона. Используйте формат: +7XXXXXXXXXX'),
});

type SchoolFormData = z.infer<typeof schoolFormSchema>;

// Demo data
const demoUser = {
    name: 'Алексей Иванов',
    role: 'Администратор',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100'
};

const schoolData = {
    name: 'DriveFlow Центральный',
    bin: '123456789012',
    address: 'г. Алматы, ул. Абая, 150',
    director: 'Иванов Алексей Петрович',
    phone: '+7 (777) 123-45-67',
    email: 'central@driveflow.kz',
    categories: ['B', 'C']
};

const stats = [
    { label: 'Баланс', value: '150 000 ₸', icon: Wallet, color: 'bg-green-50 text-green-600' },
    { label: 'Активных курсантов', value: '42', icon: GraduationCap, color: 'bg-blue-50 text-blue-600' },
    { label: 'Средний балл', value: '4.8', icon: Star, color: 'bg-amber-50 text-amber-600' },
    { label: 'Рост за месяц', value: '+12%', icon: TrendingUp, color: 'bg-indigo-50 text-indigo-600' }
];

const managementLinks = [
    { label: 'О школе', icon: Building2, active: true },
    { label: 'Кабинеты', icon: LayoutGrid },
    { label: 'Преподаватели', icon: UserCheck },
    { label: 'Инструкторы', icon: Users },
    { label: 'Транспорт', icon: Truck },
    { label: 'Курсанты', icon: GraduationCap }
];

const accountLinks = [
    { label: 'Профиль', icon: User },
    { label: 'Поддержка', icon: HelpCircle },
    { label: 'Настройки', icon: Settings }
];

const categoryOptions = ['A', 'B', 'C', 'D', 'BE', 'CE'];

interface DashboardProps {
    onLogout?: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
    const [selectedCategories, setSelectedCategories] = useState<string[]>(schoolData.categories);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SchoolFormData>({
        resolver: zodResolver(schoolFormSchema),
        defaultValues: {
            bin: schoolData.bin,
            address: schoolData.address,
            director: schoolData.director,
            phone: schoolData.phone,
        },
    });

    const toggleCategory = (category: string) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const onSubmit = async (data: SchoolFormData) => {
        setIsSubmitting(true);
        
        try {
            // Здесь будет реальный API вызов для сохранения данных
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            console.log('Сохраненные данные:', { ...data, categories: selectedCategories });
            toast.success('Данные успешно сохранены!');
        } catch (error) {
            console.error('Ошибка сохранения:', error);
            toast.error('Произошла ошибка при сохранении данных. Попробуйте еще раз.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-slate-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-100 flex flex-col fixed h-full">
                {/* Logo */}
                <div className="p-6 border-b border-slate-100">
                    <div className="flex items-center space-x-2">
                        <div className="bg-indigo-600 p-2 rounded-xl">
                            <Car className="text-white w-5 h-5" />
                        </div>
                        <span className="text-lg font-bold tracking-tight">
                            DriveFlow<span className="text-indigo-600">Academy</span>
                        </span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
                    {/* Management Section */}
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-3">
                            Управление
                        </h3>
                        <ul className="space-y-1">
                            {managementLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href="#"
                                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${link.active
                                            ? 'bg-indigo-50 text-indigo-600 font-medium'
                                            : 'text-slate-600 hover:bg-slate-50'
                                            }`}
                                    >
                                        <link.icon size={20} />
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Account Section */}
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-3">
                            Аккаунт
                        </h3>
                        <ul className="space-y-1">
                            {accountLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href="#"
                                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"
                                    >
                                        <link.icon size={20} />
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-slate-100">
                    <button
                        onClick={onLogout}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors w-full"
                    >
                        <LogOut size={20} />
                        Выйти
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64">
                {/* Header */}
                <header className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
                    {/* Breadcrumbs */}
                    <div className="flex items-center text-sm">
                        <span className="text-slate-400">Главная</span>
                        <ChevronRight size={16} className="mx-2 text-slate-300" />
                        <span className="text-slate-900 font-medium">Профиль школы</span>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                            <Bell size={22} />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>

                        <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
                            <img
                                src={demoUser.avatar}
                                alt={demoUser.name}
                                className="w-10 h-10 rounded-xl object-cover"
                            />
                            <div>
                                <p className="text-sm font-medium text-slate-900">{demoUser.name}</p>
                                <p className="text-xs text-slate-400">{demoUser.role}</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="p-8">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {stats.map((stat) => (
                            <div key={stat.label} className="bg-white rounded-[24px] p-6 shadow-sm">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`p-3 rounded-xl ${stat.color}`}>
                                        <stat.icon size={24} />
                                    </div>
                                </div>
                                <p className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</p>
                                <p className="text-sm text-slate-500">{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Main Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-[24px] p-8 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-6">Данные учебной организации</h2>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Left Column */}
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        БИН/ИИН <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        {...register('bin')}
                                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                                            errors.bin
                                                ? 'border-red-300 focus:ring-red-500'
                                                : 'border-slate-200 focus:ring-indigo-500 focus:border-transparent'
                                        }`}
                                    />
                                    {errors.bin && (
                                        <p className="text-xs text-red-500 mt-1">{errors.bin.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Адрес <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        {...register('address')}
                                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                                            errors.address
                                                ? 'border-red-300 focus:ring-red-500'
                                                : 'border-slate-200 focus:ring-indigo-500 focus:border-transparent'
                                        }`}
                                    />
                                    {errors.address && (
                                        <p className="text-xs text-red-500 mt-1">{errors.address.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        ФИО Директора <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        {...register('director')}
                                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                                            errors.director
                                                ? 'border-red-300 focus:ring-red-500'
                                                : 'border-slate-200 focus:ring-indigo-500 focus:border-transparent'
                                        }`}
                                    />
                                    {errors.director && (
                                        <p className="text-xs text-red-500 mt-1">{errors.director.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Телефон <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        {...register('phone')}
                                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                                            errors.phone
                                                ? 'border-red-300 focus:ring-red-500'
                                                : 'border-slate-200 focus:ring-indigo-500 focus:border-transparent'
                                        }`}
                                    />
                                    {errors.phone && (
                                        <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Categories Section */}
                        <div className="mt-8 pt-6 border-t border-slate-100">
                            <label className="block text-sm font-medium text-slate-700 mb-4">
                                Категории обучения
                            </label>
                            <div className="flex flex-wrap gap-3">
                                {categoryOptions.map((category) => (
                                    <button
                                        key={category}
                                        onClick={() => toggleCategory(category)}
                                        className={`px-5 py-2.5 rounded-xl font-medium transition-all ${selectedCategories.includes(category)
                                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                            }`}
                                    >
                                        Категория {category}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Save Button */}
                        <div className="mt-8 flex justify-end">
                            <button 
                                type="submit"
                                disabled={isSubmitting}
                                className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Сохранение...' : 'Сохранить изменения'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
