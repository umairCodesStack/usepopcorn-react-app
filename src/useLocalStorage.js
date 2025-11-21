import { useState, useEffect } from "react";
export function useLocalStorage(initialState) {
  const [value, setValue] = useState(function () {
    const stored = localStorage.getItem("watched");
    return JSON.parse(stored) || [];
  });
  useEffect(
    function () {
      //Method 02
      localStorage.setItem("watched", JSON.stringify(value));
    },
    [value, setValue]
  );
  return [value, setValue];
}
