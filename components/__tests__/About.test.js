import { About } from "../About"
import { render, screen } from "@testing-library/react";
  

test("Test About us Page", ()=> {
render(<About/>);
const text1 = screen.findAllByText('I am in About Us Page');
console.log(text1);
})