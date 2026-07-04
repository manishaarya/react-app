import { About } from "../About"
import { render, screen } from "@testing-library/react"
import "@testing-library/jest-dom";

test("Test About us Page", () => {
  render(<About />)
  expect(screen.getByText("I am in About Us Page")).toBeInTheDocument()
})