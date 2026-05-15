
import React from 'react';
import { Course } from '../types';
import { Clock, CheckCircle2 } from 'lucide-react';

const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  return (
    <div className="bg-white rounded-[40px] p-10 border border-slate-100 card-shadow flex flex-col h-full hover:shadow-2xl transition-all border-b-8 border-b-transparent hover:border-b-indigo-500">
      <div className="text-sm font-bold text-indigo-600 mb-2">{course.category}</div>
      <h3 className="text-2xl font-bold text-slate-900 mb-4">{course.title}</h3>
      <p className="text-slate-500 mb-8 flex-grow leading-relaxed">{course.description}</p>
      
      <div className="space-y-4 mb-8">
        <div className="flex items-center text-slate-600">
          <Clock size={18} className="mr-2 text-indigo-500" />
          <span className="text-sm font-medium">{course.duration}</span>
        </div>
        <div className="flex items-center text-slate-600">
          <CheckCircle2 size={18} className="mr-2 text-green-500" />
          <span className="text-sm font-medium">Теория + Практика</span>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
        <div>
          <span className="text-3xl font-extrabold text-slate-900">{course.price.toLocaleString()} ₽</span>
          <span className="text-slate-400 text-sm block">Полный курс</span>
        </div>
        <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-600 transition-colors">
          Выбрать
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
