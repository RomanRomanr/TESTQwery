import { type ChangeEvent } from "react";
import css from "./input.module.css"
interface InpiutElProps {
  fnChange: (e: string) => void;
  
}
const InpiutEl = ({ fnChange } : InpiutElProps) => {
    const handleChange =
        (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
            fnChange(e.target.value);
        };
  return (
    <input
      className={css.inputApp}
      type="text"
      placeholder="Search tasks..."
      onChange={handleChange}
    />
  );
};

export default InpiutEl;