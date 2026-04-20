import React, { useState } from 'react';

export default function QuizModal({ module, onClose, onSuccess }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    if (selectedOption === module.quiz.answer) {
      onSuccess(module.id);
    } else {
      setError("Incorrect answer. Please try again!");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-xl p-8 max-w-md w-full relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          ✕
        </button>
        
        <h2 className="text-2xl font-bold text-white mb-6">Quiz: {module.title}</h2>
        
        <p className="text-gray-300 mb-6 text-lg">{module.quiz.question}</p>
        
        <div className="space-y-3 mb-6">
          {module.quiz.options.map((option, index) => (
            <div 
              key={index}
              onClick={() => {
                setSelectedOption(index);
                setError("");
              }}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedOption === index 
                  ? 'border-blue-500 bg-blue-900 bg-opacity-30' 
                  : 'border-gray-600 hover:border-gray-500 bg-gray-700'
              }`}
            >
              <span className="text-white">{option}</span>
            </div>
          ))}
        </div>

        {error && <p className="text-red-400 mb-4">{error}</p>}

        <button 
          onClick={handleSubmit}
          disabled={selectedOption === null}
          className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
            selectedOption !== null 
              ? 'bg-blue-600 hover:bg-blue-700' 
              : 'bg-gray-600 cursor-not-allowed'
          }`}
        >
          Submit Answer
        </button>
      </div>
    </div>
  );
}
