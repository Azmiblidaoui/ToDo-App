import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

function ListTask() {
  const { tasks, filter } = useSelector((state) => state);

  const filteredTasks = tasks.filter((t) => {
    if (filter === "done") return t.isDone;
    if (filter === "not") return !t.isDone;
    return true;
  });

  return (
    <div>
      {filteredTasks.map((t) => (
        <Task key={t.id} task={t} />
      ))}
    </div>
  );
}

export default ListTask;
