import React, { useState, useEffect, useRef } from "react";
import "./SortingVisualizer.css";

import {
  bubbleSort,
  selectionSort,
  insertionSort,
  mergeSort,
  quickSort,
  heapSort,
} from "../algorithms/sortingAlgorithms";

const ALGORITHMS = {
  "Bubble Sort": bubbleSort,
  "Selection Sort": selectionSort,
  "Insertion Sort": insertionSort,
  "Merge Sort": mergeSort,
  "Quick Sort": quickSort,
  "Heap Sort": heapSort,
};

const SortingVisualizer = () => {
  const [array, setArray] = useState([]);
  const [algorithm, setAlgorithm] = useState("Bubble Sort");
  const [speed, setSpeed] = useState(50); // Lower = faster
  const intervalRef = useRef(null);
  const generatorRef = useRef(null);

  useEffect(() => {
    resetArray();
  }, []);

  useEffect(() => {
    // Restart sorting with new speed if actively sorting
    if (generatorRef.current) {
      clearInterval(intervalRef.current);
      startSorting();
    }
    // eslint-disable-next-line
  }, [speed]);

  const resetArray = () => {
    const arr = Array.from({ length: 50 }, () => Math.floor(Math.random() * 500));
    setArray(arr);
    clearInterval(intervalRef.current);
    generatorRef.current = null;
  };

  const startSorting = () => {
    clearInterval(intervalRef.current);

    if (!generatorRef.current) {
      generatorRef.current = ALGORITHMS[algorithm](array);
    }

    const animate = () => {
      const { value, done } = generatorRef.current.next();
      if (done) {
        clearInterval(intervalRef.current);
        generatorRef.current = null;
      } else {
        setArray(value);
      }
    };

    intervalRef.current = setInterval(animate, speed);
  };

  return (
    <div className="container">
      <div className="controls">
        <select onChange={(e) => setAlgorithm(e.target.value)} value={algorithm}>
          {Object.keys(ALGORITHMS).map((algo) => (
            <option key={algo} value={algo}>
              {algo}
            </option>
          ))}
        </select>
        <button onClick={resetArray}>Reset</button>
        <button onClick={startSorting}>Start</button>
        <div className="slider-container">
          <label htmlFor="speedRange">Speed: {speed}ms</label>
          <input
            type="range"
            id="speedRange"
            min="5"
            max="200"
            step="5"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="bars">
        {array.map((val, idx) => (
          <div
            key={idx}
            className="bar"
            style={{
              height: `${val}px`,
              width: "8px",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default SortingVisualizer;
