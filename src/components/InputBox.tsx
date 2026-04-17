import React, { useState } from 'react';

interface InputBoxProps {
  onRun: (numbers: number[]) => void;
  disabled?: boolean;
}

export const InputBox: React.FC<InputBoxProps> = ({ onRun, disabled }) => {
  const [inputValue, setInputValue] = useState('45, 12, 89, 34, 67, 10, 52, 23, 78, 14, 91, 5');
  const [error, setError] = useState('');

  const handleRun = () => {
    const numbers = inputValue
      .split(/[\s,]+/)
      .filter((n) => n.trim() !== '')
      .map((n) => Number(n));

    if (numbers.some(isNaN)) {
      setError('Please enter valid numbers');
      return;
    }

    if (numbers.length === 0) {
      setError('Please enter at least one number');
      return;
    }

    setError('');
    onRun(numbers);
  };

  const generateRandom = () => {
    const randomNumbers = Array.from({ length: 15 }, () =>
      Math.floor(Math.random() * 100) + 1
    );
    setInputValue(randomNumbers.join(', '));
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 items-center">
      <div className="flex-1 w-full bg-[#1E293B] border border-[#334155] px-4 py-2 rounded-lg flex items-center gap-3">
        <span className="text-[#94A3B8] text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">Input Array</span>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="e.g., 5, 2, 8, 1"
          className="bg-transparent border-none text-white outline-none w-full font-mono text-sm"
          disabled={disabled}
        />
      </div>
      
      <div className="flex gap-3 w-full md:w-auto">
        <button
          onClick={generateRandom}
          disabled={disabled}
          className="px-4 py-2 bg-transparent border border-[#334155] text-[#94A3B8] rounded-md font-semibold text-xs hover:bg-[#334155]/30 transition-all uppercase tracking-widest disabled:opacity-50"
        >
          Random
        </button>
        <button
          onClick={handleRun}
          disabled={disabled}
          className="px-6 py-2 bg-[#22D3EE] text-[#0F172A] border-none rounded-md font-bold text-sm hover:scale-[1.02] transition-transform active:scale-95 whitespace-nowrap disabled:opacity-50 disabled:scale-100"
        >
          RUN COMPARISON
        </button>
      </div>
      {error && <p className="text-red-400 text-xs absolute mt-12">{error}</p>}
    </div>
  );
};
