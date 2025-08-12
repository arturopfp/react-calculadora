import { useState } from 'react';
import './Calculator.css';
import Display from './components/Display';
import ButtonPanel from './components/ButtonPanel';

function App() {
  const [input, setInput] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);

  // Esta función manejará todos los clics de los botones
  const handleButtonClick = (value) => {
    // --- Lógica para NÚMEROS (0-9) ---
    if (!isNaN(value)) {
      setInput(input === '0' ? String(value) : input + value);
      return;
    }

    // --- Lógica para OPERADORES, DECIMAL y otros ---
    switch (value) {
      // Limpiar todo (All Clear)
      case 'AC':
        setInput('0');
        setPreviousValue(null);
        setOperator(null);
        break;

      // Signo de más/menos
      case '+/-':
        setInput((parseFloat(input) * -1).toString());
        break;

      // Porcentaje
      case '%':
        setInput((parseFloat(input) / 100).toString());
        break;

      // Punto decimal
      case '.':
        if (!input.includes('.')) {
          setInput(input + '.');
        }
        break;

      // Botón de igual (=)
      case '=':
        if (operator && previousValue) {
          const currentNum = parseFloat(input);
          const previousNum = parseFloat(previousValue);
          let result;

          switch (operator) {
            case '+':
              result = previousNum + currentNum;
              break;
            case '-':
              result = previousNum - currentNum;
              break;
            case '*':
              result = previousNum * currentNum;
              break;
            case '/':
              result = previousNum / currentNum;
              break;
            default:
              return;
          }
          setInput(result.toString());
          setOperator(null);
          setPreviousValue(null);
        }
        break;

      // Operadores matemáticos
      default: // Corresponde a '+', '-', '*', '/'
        setOperator(value);
        setPreviousValue(input);
        setInput('0');
        break;
    }
  };

  return (
    <div className="calculator">
      <Display value={input} />
      <ButtonPanel onButtonClick={handleButtonClick} />
    </div>
  );
}

export default App;