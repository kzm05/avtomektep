
import React from 'react';
import { ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-indigo-50 to-transparent rounded-l-[100px] hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Award size={16} />
              <span>Автошкола №1 в вашем городе</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-slate-900 mb-8">
              Твой путь к <span className="gradient-text">уверенному</span> вождению начинается здесь
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              Современные методики обучения, профессиональные инструкторы и гибкий график. Мы подготовим вас не только к экзамену, но и к реальной жизни на дороге.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center shadow-xl shadow-indigo-100 group">
                Выбрать курс
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white text-slate-700 px-8 py-4 rounded-2xl font-bold text-lg hover:border-indigo-600 border border-slate-200 transition-all flex items-center justify-center">
                Консультация
              </button>
            </div>
            
            <div className="mt-12 flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="bg-green-100 p-1 rounded-full text-green-600">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-slate-600 font-medium">Безопасность</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-blue-100 p-1 rounded-full text-blue-600">
                  <Clock size={20} />
                </div>
                <span className="text-slate-600 font-medium">Любой график</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-indigo-100/50 rounded-[40px] blur-3xl -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800" 
              alt="Driving Lesson" 
              className="rounded-[40px] shadow-2xl w-full h-[500px] object-cover border-8 border-white"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-50 hidden sm:block">
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/${i}/100/100`} 
                      className="w-10 h-10 rounded-full border-2 border-white" 
                      alt="Student"
                    />
                  ))}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">10,000+</div>
                  <div className="text-xs text-slate-500">Успешных выпускников</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
