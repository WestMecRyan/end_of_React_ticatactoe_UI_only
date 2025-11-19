// Calculator.jsx
import { useState } from "react";
import CalculatorButton from "./CalculatorButton.jsx";
import CalculatorDisplay from "./CalculatorDisplay.jsx";
import styles from "./Calculator.module.css";
function Calculator() {
  const [output, setOutput] = useState("");

  const handleButtonClick = (value) => {
    if (value === "=") {
      try {
        const result = eval(output);
        if (!isFinite(result)) {
          setOutput("error");
        } else {
          const rounded = Math.round(result * 1e10) / 1e10;
          setOutput(rounded.toString());
        }
      } catch (err) {
        setOutput("error");
      }
    } else if (value === "C") {
      setOutput("");
    } else {
      if (value === ".") {
        const currentNumber = output;
        if (currentNumber.includes(".")) {
          return
        }
      }
      setOutput(output + value);
    }
  };
  let calcButtonNumbers = [];
  for (let i = 0; i <= 9; i++) {
    calcButtonNumbers.unshift(i);
  }
  let calcButtonText = calcButtonNumbers.concat([
    "+",
    "-",
    "*",
    "/",
    "=",
    ".",
    "C",
  ]);
  return (
    <div className={styles.CoolBorder}>
      <h1>Calculator</h1>
      <CalculatorDisplay output={output}></CalculatorDisplay>
      <div className={styles.ButtonWrapper}>
        {calcButtonText.map((item, index) => (
          <CalculatorButton
            onClick={handleButtonClick}
            buttonText={item}
            key={index}
          ></CalculatorButton>
        ))}
      </div>
    </div>
  );
}

export default Calculator;
