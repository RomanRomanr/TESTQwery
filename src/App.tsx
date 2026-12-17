// import { useState } from 'react'
import { getTask } from "./services/api";

import { useQuery } from "@tanstack/react-query";
import TaskList from "./TaskLIst/TaskList";
// import type { Task } from "../type";
import css from "./App.module.css";
import { useState } from "react";
import Modal from "./Modal/Modal";
import InpiutEl from "./assets/inputEl/input";
import { useDebouncedCallback } from "use-debounce";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [newValue, setNewValue] = useState('')
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["tasks", newValue],
    queryFn: () => getTask(newValue),
  });
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);
  const handleChangeValue = useDebouncedCallback( (newValue: string) => {
setNewValue(newValue)
  },
    800
  )
  return (
    <div className={css.container}>
      {isLoading && <strong> Loading...</strong>}
      {isError && <strong> Nothing found</strong>}
      <header className={css.header}>
        <InpiutEl fnChange={handleChangeValue} />
        <button className={css.createbtn} onClick={openModal}>
          Create taske
        </button>
      </header>
      {data && data.length === 0 && <strong> Nothing found</strong>}
      {data && !isLoading && <TaskList tasks={data} />}

      {isOpen && <Modal onClose={closeModal} />}
    </div>
  );
}

export default App;
