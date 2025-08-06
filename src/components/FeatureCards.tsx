import React from 'react';
import { Calculator } from 'lucide-react';

interface FeatureCardsProps {
  onFeatureClick: (feature: 'cgpa') => void;
}

const FeatureCards: React.FC<FeatureCardsProps> = ({ onFeatureClick }) => {
  const handleFeatureClick = (feature: 'cgpa') => {
    onFeatureClick(feature);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          {/* CGPA Estimator Card */}
          <div className="group bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-violet-200 dark:border-violet-700 max-w-lg w-full">
            <div className="flex items-center justify-center w-16 h-16 bg-violet-500 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <Calculator className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">
              🎓 CGPA Estimator
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-center text-lg">
              Calculate and track your cumulative grade point average with our intelligent estimation tool.
            </p>
            <button
              onClick={() => handleFeatureClick('cgpa')}
              className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg text-lg"
            >
              Open Tool
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;