// import { useState } from 'react'
import { getTask } from "./services/api";

import { useQuery } from "@tanstack/react-query";
import TaskList from "./TaskLIst/TaskList";
// import type { Task } from "../type";
import css from "./App.module.css";
import { useState } from "react";
import Modal from "./Modal/Modal";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const { data, isLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTask,
  });
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <div className={css.container}>
      {isLoading && <strong> Loading...</strong>}
      {!isLoading && data && (
        <header className={css.header}>
          <button className={css.createbtn} onClick={openModal}>
            Create taske
          </button>
        </header>
      )}
      {data && !isLoading && <TaskList tasks={data} />}
      {isOpen && <Modal onClose={closeModal} />}
    </div>
  );
}

export default App;
