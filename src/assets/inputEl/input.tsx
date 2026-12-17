import { type ChangeEvent } from "react";
interface InpiutElProps {
  fnChange: (e: string) => void;
  
}
const InpiutEl = ({ fnChange } : InpiutElProps) => {
    const handleChange =
        (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
            fnChange(e.target.value);
        };
  return (
    <input type="text" onChange={handleChange} />
  );
};

export default InpiutEl;