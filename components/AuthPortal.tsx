import React from 'react';
import { LogIn, Building2, GraduationCap } from 'lucide-react';

interface AuthCardProps {
    icon: React.ReactNode;
    title: string;
    buttonText: string;
    variant: 'filled' | 'outlined';
    onClick?: () => void;
}

const AuthCard: React.FC<AuthCardProps> = ({ icon, title, buttonText, variant, onClick }) => {
    const buttonStyles = variant === 'filled'
        ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200'
        : 'bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-50';

    return (
        <div className="bg-white rounded-[32px] p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <div className="bg-blue-50 p-5 rounded-2xl mb-6">
                {icon}
            </div>
            <h3 className="text-slate-900 font-bold text-lg mb-6 leading-snug">
                {title}
            </h3>
            <button
                onClick={onClick}
                className={`w-full py-4 rounded-2xl font-bold text-base transition-all ${buttonStyles}`}
            >
                {buttonText}
            </button>
        </div>
    );
};

interface AuthPortalProps {
    onLoginClick?: () => void;
}

const AuthPortal: React.FC<AuthPortalProps> = ({ onLoginClick }) => {
    return (
        <section className="py-12 px-4 bg-blue-50/50" id="auth-portal">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <AuthCard
                        icon={<LogIn size={32} className="text-blue-600" />}
                        title="Войти под своей учетной записью"
                        buttonText="Войти"
                        variant="filled"
                        onClick={onLoginClick}
                    />
                    <AuthCard
                        icon={<Building2 size={32} className="text-blue-600" />}
                        title="Регистрация учебного центра и специалиста"
                        buttonText="Регистрация"
                        variant="outlined"
                    />
                    <AuthCard
                        icon={<GraduationCap size={32} className="text-blue-600" />}
                        title="Регистрация в качестве курсанта"
                        buttonText="Регистрация"
                        variant="outlined"
                    />
                </div>
            </div>
        </section>
    );
};

export default AuthPortal;
