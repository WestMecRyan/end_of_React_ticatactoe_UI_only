// CalculatorButton.jsx
import { useState } from "react";
import styles from "./CalculatorButton.module.css";

function CalculatorButton({ buttonText, onClick }) {
  return (
    <div onClick={() => onClick(buttonText)} className={styles.CoolBorder}>
      {buttonText}
    </div>
  );
}

export default CalculatorButton;
