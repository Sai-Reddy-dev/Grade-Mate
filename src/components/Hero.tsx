import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-32 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 dark:text-white mb-6 transition-colors duration-300">
            Welcome to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
              GradMate
            </span>
          </h2>
          <h3 className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-8 transition-colors duration-300">
            Your Academic Companion
          </h3>
        </div>
      </div>
    </section>
  );
};

export default Hero;