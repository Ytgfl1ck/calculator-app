
import React, { useState } from 'react';
import { Delete } from 'lucide-react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op) => {
    const current = parseFloat(display);
    
    if (previousValue === null) {
      setPreviousValue(current);
    } else if (operation) {
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+': return prev + current;
      case '-': return prev - current;
      case '×': return prev * current;
      case '÷': return prev / current;
      case '%': return prev % current;
      default: return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const current = parseFloat(display);
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
      setNewNumber(true);
    }
  };

  const Button = ({ value, onClick, className = '', span = false }) => (
    <button
      onClick={onClick}
      className={`p-6 text-xl font-semibold rounded-2xl transition-all hover:scale-105 active:scale-95 ${className} ${
        span ? 'col-span-2' : ''
      }`}
    >
      {value}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-3xl shadow-2xl p-6 w-full max-w-md">
        <div className="mb-6">
          <h1 className="text-white text-2xl font-bold">Calculator</h1>
          <p className="text-gray-400 text-sm">Modern & Simple</p>
        </div>

        <div className="bg-gray-800 rounded-2xl p-6 mb-6">
          {operation && (
            <div className="text-gray-400 text-right text-sm mb-2">
              {previousValue} {operation}
            </div>
          )}
          <div className="text-white text-right text-4xl font-bold break-all">
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <Button 
            value="C" 
            onClick={handleClear}
            className="bg-red-500 text-white hover:bg-red-600"
          />
          <Button 
            value={<Delete size={24} />}
            onClick={handleBackspace}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="%" 
            onClick={() => handleOperation('%')}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="÷" 
            onClick={() => handleOperation('÷')}
            className="bg-orange-500 text-white hover:bg-orange-600"
          />

          <Button 
            value="7" 
            onClick={() => handleNumber(7)}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="8" 
            onClick={() => handleNumber(8)}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="9" 
            onClick={() => handleNumber(9)}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="×" 
            onClick={() => handleOperation('×')}
            className="bg-orange-500 text-white hover:bg-orange-600"
          />

          <Button 
            value="4" 
            onClick={() => handleNumber(4)}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="5" 
            onClick={() => handleNumber(5)}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="6" 
            onClick={() => handleNumber(6)}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="-" 
            onClick={() => handleOperation('-')}
            className="bg-orange-500 text-white hover:bg-orange-600"
          />

          <Button 
            value="1" 
            onClick={() => handleNumber(1)}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="2" 
            onClick={() => handleNumber(2)}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="3" 
            onClick={() => handleNumber(3)}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="+" 
            onClick={() => handleOperation('+')}
            className="bg-orange-500 text-white hover:bg-orange-600"
          />

          <Button 
            value="0" 
            onClick={() => handleNumber(0)}
            span={true}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="." 
            onClick={handleDecimal}
            className="bg-gray-700 text-white hover:bg-gray-600"
          />
          <Button 
            value="=" 
            onClick={handleEquals}
            className="bg-green-500 text-white hover:bg-green-600"
          />
        </div>

        <div className="mt-6 text-center text-gray-400 text-sm">
          Built with React by Yuvraj Singh Kushwah
        </div>
      </div>
    </div>
  );
}