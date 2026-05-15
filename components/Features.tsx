
import React from 'react';
import { Mail, Calendar, Layers, Search, Keyboard, Users } from 'lucide-react';

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, description: string, bgColor: string, iconColor: string }> = ({ icon, title, description, bgColor, iconColor }) => (
  <div className="bg-white p-8 rounded-[32px] border border-slate-100 card-shadow transition-all hover:-translate-y-1 hover:border-indigo-100 group">
    <div className={`w-14 h-14 ${bgColor} ${iconColor} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
    <p className="text-slate-500 leading-relaxed text-sm">
      {description}
    </p>
  </div>
);

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 font-semibold text-xs uppercase tracking-widest mb-4">
            Почему мы?
          </div>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6">
            Современный подход к обучению
          </h2>
          <p className="text-slate-500 text-lg">
            Мы объединили классические методики вождения с цифровыми технологиями для вашего максимального комфорта.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Calendar size={28} />}
            title="Онлайн запись"
            description="Записывайтесь на занятия в один клик через личный кабинет. Синхронизация с вашим календарем."
            bgColor="bg-blue-50"
            iconColor="text-blue-600"
          />
          <FeatureCard 
            icon={<Search size={28} />}
            title="Умная теория"
            description="Наша онлайн-платформа подстраивается под ваш темп обучения. Проходите тесты где угодно."
            bgColor="bg-purple-50"
            iconColor="text-purple-600"
          />
          <FeatureCard 
            icon={<Keyboard size={28} />}
            title="Тренажеры"
            description="Современные автосимуляторы помогут отработать сложные маневры перед выездом на дорогу."
            bgColor="bg-orange-50"
            iconColor="text-orange-600"
          />
          <FeatureCard 
            icon={<Users size={28} />}
            title="Комьюнити"
            description="Общайтесь с другими учениками, делитесь опытом и поддерживайте друг друга."
            bgColor="bg-green-50"
            iconColor="text-green-600"
          />
          <FeatureCard 
            icon={<Layers size={28} />}
            title="Гибкие тарифы"
            description="От эконом до премиум пакетов. Выбирайте только то, что вам действительно нужно."
            bgColor="bg-pink-50"
            iconColor="text-pink-600"
          />
          <FeatureCard 
            icon={<Mail size={28} />}
            title="Поддержка 24/7"
            description="Ваш куратор всегда на связи, чтобы ответить на любые вопросы по обучению."
            bgColor="bg-cyan-50"
            iconColor="text-cyan-600"
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
