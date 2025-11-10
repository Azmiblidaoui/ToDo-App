import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/actions";

function Task({ task }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  return (
    <div style={{ margin: "10px 0" }}>
      {editing ? (
        <div>
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
          <button
            onClick={() => {
              dispatch(editTask(task.id, newDesc));
              setEditing(false);
            }}
          >
            Save
          </button>
        </div>
      ) : (
        <div>
          <span
            style={{
              textDecoration: task.isDone ? "line-through" : "",
              marginRight: "15px",
            }}
          >
            {task.description}
          </span>

          <button onClick={() => dispatch(toggleTask(task.id))}>
            {task.isDone ? "Undo" : "Done"}
          </button>

          <button onClick={() => setEditing(true)}>Edit</button>
        </div>
      )}
    </div>
  );
}

export default Task;
