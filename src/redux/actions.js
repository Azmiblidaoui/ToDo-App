export const ADD_TASK = "ADD_TASK";
export const TOGGLE_TASK = "TOGGLE_TASK";
export const EDIT_TASK = "EDIT_TASK";
export const FILTER_TASKS = "FILTER_TASKS";

export const addTask = (description) => {
  return {
    type: ADD_TASK,
    payload: {
      id: Math.random(),
      description,
      isDone: false,
    },
  };
};

export const toggleTask = (id) => {
  return {
    type: TOGGLE_TASK,
    payload: id,
  };
};

export const editTask = (id, newDescription) => {
  return {
    type: EDIT_TASK,
    payload: { id, newDescription },
  };
};

export const filterTasks = (filter) => {
  return {
    type: FILTER_TASKS,
    payload: filter, 
  };
};
