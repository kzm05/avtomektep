
import React, { useState, useRef, useEffect } from 'react';
import { Car, Menu, X, User, GraduationCap, School, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onLoginClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLoginClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileAccordionOpen, setIsMobileAccordionOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLoginClick = () => {
    setIsDropdownOpen(false);
    setIsOpen(false);
    onLoginClick?.();
  };

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <Car className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">DriveFlow<span className="text-indigo-600">Academy</span></span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#courses" className="text-slate-600 hover:text-indigo-600 transition-colors font-medium">Курсы</a>
            <a href="#instructors" className="text-slate-600 hover:text-indigo-600 transition-colors font-medium">Инструкторы</a>
            <a href="#about" className="text-slate-600 hover:text-indigo-600 transition-colors font-medium">О нас</a>

            {/* Dropdown for Личный кабинет */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:text-indigo-600 font-medium transition-colors"
              >
                <User size={18} />
                Личный кабинет
                <ChevronDown size={16} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <button
                    onClick={handleLoginClick}
                    className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-blue-50 transition-colors w-full text-left"
                  >
                    <div className="bg-blue-100 p-2 rounded-xl">
                      <GraduationCap size={20} className="text-blue-600" />
                    </div>
                    <span className="font-medium">Войти как ученик</span>
                  </button>
                  <button
                    onClick={handleLoginClick}
                    className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-blue-50 transition-colors w-full text-left"
                  >
                    <div className="bg-indigo-100 p-2 rounded-xl">
                      <School size={20} className="text-indigo-600" />
                    </div>
                    <span className="font-medium">Войти как автошкола</span>
                  </button>
                </div>
              )}
            </div>

            <a href="#contact" className="bg-indigo-600 text-white px-6 py-2.5 rounded-full hover:bg-indigo-700 transition-all font-semibold shadow-lg shadow-indigo-200">
              Записаться
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 py-4 px-6 space-y-4 shadow-xl">
          <a href="#courses" onClick={() => setIsOpen(false)} className="block text-slate-600 font-medium">Курсы</a>
          <a href="#instructors" onClick={() => setIsOpen(false)} className="block text-slate-600 font-medium">Инструкторы</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="block text-slate-600 font-medium">О нас</a>

          {/* Mobile Accordion for Личный кабинет */}
          <div>
            <button
              onClick={() => setIsMobileAccordionOpen(!isMobileAccordionOpen)}
              className="flex items-center justify-between w-full text-slate-600 font-medium"
            >
              <span className="flex items-center gap-2">
                <User size={18} />
                Личный кабинет
              </span>
              <ChevronDown size={16} className={`transition-transform duration-200 ${isMobileAccordionOpen ? 'rotate-180' : ''}`} />
            </button>

            {isMobileAccordionOpen && (
              <div className="mt-3 ml-6 space-y-2">
                <button
                  onClick={handleLoginClick}
                  className="flex items-center gap-3 py-2 text-slate-600 hover:text-indigo-600 transition-colors w-full text-left"
                >
                  <GraduationCap size={18} className="text-blue-600" />
                  <span>Войти как ученик</span>
                </button>
                <button
                  onClick={handleLoginClick}
                  className="flex items-center gap-3 py-2 text-slate-600 hover:text-indigo-600 transition-colors w-full text-left"
                >
                  <School size={18} className="text-indigo-600" />
                  <span>Войти как автошкола</span>
                </button>
              </div>
            )}
          </div>

          <div className="pt-2">
            <a href="#contact" onClick={() => setIsOpen(false)} className="block text-center bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold">
              Записаться сейчас
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
