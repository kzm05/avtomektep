import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from '../../components/ErrorBoundary';

// Кастомный wrapper для тестов
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <ErrorBoundary>
      {children}
      <Toaster />
    </ErrorBoundary>
  );
};

// Кастомная функция render с провайдерами
const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from '@testing-library/react';
export { customRender as render };
