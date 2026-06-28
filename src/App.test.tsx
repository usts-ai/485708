import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le titre ImmoLink", () => {
  render(<App />);
  const brandElement = screen.getAllByText(/ImmoLink/i);
  expect(brandElement.length).toBeGreaterThan(0);
});
