import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Calculator from "./projects/calculator/components/Calculator.jsx";
import Home from "./projects/home/components/Home.jsx";
import GridWrapper from "./projects/gridwrapper/components/GridWrapper.jsx";
import Game from "./projects/tictactoe/components/Game.jsx";
import "./App.css";
import styles from "./Browser.module.css";
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav className={styles.ProjectNav}>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/calculator">Calculator</Link>
            </li>
            <li>
              <Link to="/gridwrapper">GridWrapper</Link>
            </li>
            <li>
              <Link to="/game">Tic Tac Toe</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/calculator" element={<Calculator />}></Route>
          <Route path="/gridwrapper" element={<GridWrapper />}></Route>
          <Route path="/game" element={<Game />}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
