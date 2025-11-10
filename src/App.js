import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import { useDispatch } from "react-redux";
import { filterTasks } from "./redux/actions";

function App() {
  const dispatch = useDispatch();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Redux ToDo App</h1>

      <AddTask />

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => dispatch(filterTasks("all"))}>All</button>
        <button onClick={() => dispatch(filterTasks("done"))}>Done</button>
        <button onClick={() => dispatch(filterTasks("not"))}>Not Done</button>
      </div>

      <ListTask />
    </div>
  );
}

export default App;
