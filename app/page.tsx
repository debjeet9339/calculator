'use client';

import { useState } from 'react';

export default function ScientificCalculator() {
  const [display, setDisplay] = useState('0');
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);
  const [isRadian, setIsRadian] = useState(false); // false = degrees

  // --- Basic input handlers (same as before) ---
  const inputDigit = (digit: string) => {
    if (waitingForSecondOperand) {
      setDisplay(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplay('0.');
      setWaitingForSecondOperand(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clearDisplay = () => {
    setDisplay('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const backspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const toggleSign = () => {
    setDisplay((prev) => {
      if (prev === '0') return '0';
      return prev.startsWith('-') ? prev.slice(1) : '-' + prev;
    });
  };

  // --- Scientific functions ---
  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const applyUnary = (fn: (x: number) => number) => {
    const num = parseFloat(display);
    if (isNaN(num)) return;
    try {
      const result = fn(num);
      if (!isFinite(result) || isNaN(result)) throw new Error('Math error');
      setDisplay(String(result));
    } catch (e) {
      alert('Math error!');
    }
    setFirstOperand(null);
    setOperator(null);
  };

  const sin = () => {
    applyUnary((x) => Math.sin(isRadian ? x : toRad(x)));
  };
  const cos = () => {
    applyUnary((x) => Math.cos(isRadian ? x : toRad(x)));
  };
  const tan = () => {
    applyUnary((x) => Math.tan(isRadian ? x : toRad(x)));
  };
  const log10 = () => {
    applyUnary((x) => {
      if (x <= 0) throw new Error('Invalid input for log');
      return Math.log10(x);
    });
  };
  const ln = () => {
    applyUnary((x) => {
      if (x <= 0) throw new Error('Invalid input for ln');
      return Math.log(x);
    });
  };
  const squareRoot = () => {
    applyUnary((x) => {
      if (x < 0) throw new Error('Cannot sqrt negative');
      return Math.sqrt(x);
    });
  };
  const square = () => {
    applyUnary((x) => x * x);
  };
  const factorial = () => {
    applyUnary((x) => {
      if (x < 0 || !Number.isInteger(x)) throw new Error('Invalid factorial');
      if (x > 170) throw new Error('Too large');
      let result = 1;
      for (let i = 2; i <= x; i++) result *= i;
      return result;
    });
  };
  const inputPi = () => {
    const piStr = String(Math.PI);
    if (waitingForSecondOperand) {
      setDisplay(piStr);
      setWaitingForSecondOperand(false);
    } else {
      setDisplay(display === '0' ? piStr : display + piStr);
    }
  };
  const inputE = () => {
    const eStr = String(Math.E);
    if (waitingForSecondOperand) {
      setDisplay(eStr);
      setWaitingForSecondOperand(false);
    } else {
      setDisplay(display === '0' ? eStr : display + eStr);
    }
  };

  // --- Binary operations ---
  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(display);

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator);
      setDisplay(String(result));
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const calculate = (first: number, second: number, op: string): number => {
    switch (op) {
      case '+': return first + second;
      case '-': return first - second;
      case '*': return first * second;
      case '/':
        if (second === 0) throw new Error('Division by zero');
        return first / second;
      case '^': return Math.pow(first, second);
      default: return second;
    }
  };

  const handleEquals = () => {
    if (operator && firstOperand !== null) {
      const inputValue = parseFloat(display);
      try {
        const result = calculate(firstOperand, inputValue, operator);
        setDisplay(String(result));
        setFirstOperand(null);
        setOperator(null);
        setWaitingForSecondOperand(false);
      } catch (e: any) {
        alert(e.message);
        clearDisplay();
      }
    }
  };

  // --- Button styles (Tailwind classes) ---
  const numBtn = "bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-black text-lg font-semibold p-3 rounded-xl transition-colors";
  const opBtn = "bg-orange-400 hover:bg-orange-500 active:bg-orange-600 text-lg font-bold p-3 rounded-xl transition-colors";
  const sciBtn = "bg-gray-100 hover:bg-indigo-200 active:bg-indigo-300 text-black text-sm font-medium p-2 rounded-xl transition-colors";
  const eqBtn = "bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white text-lg font-bold p-3 rounded-xl transition-colors";
  const clearBtn = "bg-orange-400 hover:bg-orange-500 active:bg-orange-600 text-white text-lg font-bold p-3 rounded-xl transition-colors";
  const toggleBtn = "bg-purple-200 hover:bg-purple-300 active:bg-purple-400 text-black text-sm font-semibold p-2 rounded-xl transition-colors";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-blue-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-5 w-full max-w-md">
        {/* Display */}
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 mb-4">
          <div className="text-right text-3xl font-mono text-black truncate">{display}</div>
          <div className="text-right text-xs text-gray-400 mt-1">
            {isRadian ? 'RAD' : 'DEG'}
          </div>
        </div>

        {/* Scientific row 1 */}
        <div className="grid grid-cols-5 gap-2 mb-2">
          <button onClick={sin} className={sciBtn}>sin</button>
          <button onClick={cos} className={sciBtn}>cos</button>
          <button onClick={tan} className={sciBtn}>tan</button>
          <button onClick={log10} className={sciBtn}>log</button>
          <button onClick={ln} className={sciBtn}>ln</button>
        </div>

        {/* Scientific row 2 */}
        <div className="grid grid-cols-5 gap-2 mb-3">
          <button onClick={squareRoot} className={sciBtn}>√</button>
          <button onClick={square} className={sciBtn}>x²</button>
          <button onClick={() => performOperation('^')} className={sciBtn}>xʸ</button>
          <button onClick={inputPi} className={sciBtn}>π</button>
          <button onClick={inputE} className={sciBtn}>e</button>
        </div>

        {/* Scientific row 3 (extra functions) */}
        <div className="grid grid-cols-5 gap-2 mb-3">
          <button onClick={factorial} className={sciBtn}>n!</button>
          <button onClick={() => { }} className={sciBtn}>(</button>   {/* Placeholder */}
          <button onClick={() => { }} className={sciBtn}>)</button>   {/* Placeholder */}
          <button onClick={toggleSign} className={sciBtn}>±</button>
          <button onClick={() => setIsRadian(!isRadian)} className={toggleBtn}>
            {isRadian ? 'RAD' : 'DEG'}
          </button>
        </div>

        {/* Memory row (optional) */}
        <div className="grid grid-cols-5 gap-2 mb-3">
          <button onClick={() => { }} className={sciBtn}>M+</button>
          <button onClick={() => { }} className={sciBtn}>MR</button>
          <button onClick={() => { }} className={sciBtn}>MC</button>
          <button onClick={backspace} className={`${clearBtn} col-span-2`}>⌫</button>
        </div>

        {/* Main digit grid */}
        <div className="grid grid-cols-4 gap-2">
          <button onClick={clearDisplay} className={`${clearBtn} col-span-2`}>AC</button>
          <button onClick={() => performOperation('/')} className={opBtn}>÷</button>
          <button onClick={() => performOperation('*')} className={opBtn}>×</button>

          <button onClick={() => inputDigit('7')} className={numBtn}>7</button>
          <button onClick={() => inputDigit('8')} className={numBtn}>8</button>
          <button onClick={() => inputDigit('9')} className={numBtn}>9</button>
          <button onClick={() => performOperation('-')} className={opBtn}>−</button>

          <button onClick={() => inputDigit('4')} className={numBtn}>4</button>
          <button onClick={() => inputDigit('5')} className={numBtn}>5</button>
          <button onClick={() => inputDigit('6')} className={numBtn}>6</button>
          <button onClick={() => performOperation('+')} className={opBtn}>+</button>

          <button onClick={() => inputDigit('1')} className={numBtn}>1</button>
          <button onClick={() => inputDigit('2')} className={numBtn}>2</button>
          <button onClick={() => inputDigit('3')} className={numBtn}>3</button>
          <button onClick={handleEquals} className={`${eqBtn} row-span-2`}>=</button>

          <button onClick={() => inputDigit('0')} className={`${numBtn} col-span-2`}>0</button>
          <button onClick={inputDecimal} className={numBtn}>.</button>
        </div>
      </div>
    </div>
  );
}