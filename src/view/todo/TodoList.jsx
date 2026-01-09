import React, { useState, useEffect } from "react";
import useUserStore from "../../store/userStore";

const TodoList = () => {
  const [newTask, setNewTask] = useState("");

  const tasks = useUserStore((s) => s.tasks);
  const [deleteTask, setDeleteTask] = useState(false);
  const { setTasks, clearTasks } = useUserStore((s) => s);

  const addTask = () => {
    const text =newTask.trim();
    if(text ==="") return;
    setTasks((t) => {
      const newTask = { id: tasks.length+1, text, completed: false };
      const next = [newTask, ...(t || [])];
      if (next.length > 4) next.pop();
      return next;
    });
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks((t) => 
      t.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  const removeTask = (id) => {
    setTasks((t) => t.filter((task) =>
       task.id !== id
   ));
  };

  const onEnter = (e) => {
    if (e.key === "Enter") addTask();
  };

  useEffect(() => {
    if (!tasks || tasks.length === 0) {
      setTasks([]);
    }
  }, []);

  return (
    <div className="flex items-center flex-col p-4 bg-white shadow-xl rounded-xl w-96 mx-auto mt-10 gap-4">
      <h3 className="text-lg font-medium underline">Learn Vite with React</h3>

      <div className="w-full flex gap-2">
        <input
          type="text"
          placeholder="Add a new task"
          className="border px-3 py-2 rounded-full w-full"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={onEnter}
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-3 py-2 rounded-full"
        >
          Add
        </button>
        <button onClick={() => clearTasks()} className="bg-red-500 text-white px-3 py-2 rounded-full">
          Clear
        </button>
      </div>

      <div className="w-full">
        {tasks.length === 0 ? (
          <p className="text-center text-gray-500">No tasks</p>
        ) : (
          tasks.slice(0,4).map((task) => (
            <div key={task.id} className="flex items-center justify-between gap-3 px-4 py-2 w-full">
              <div className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="rounded"
                />
                <p className={`font-semibold text-sm ${task.completed ? "text-gray-400" : ""}`}>{task.text}</p>
                <p className="text-xs text-gray-500">{task.completed ? "Completed" : "Incomplete"}</p>
              </div>
              <div className="flex items-center justify-end">
                <button onClick={() => setDeleteTask(true)} className="text-red-500 font-bold">...</button>
              </div>
                {deleteTask && <div className="">
                  are you sure to delete?
                  <button onClick={() => {removeTask(task.id); setDeleteTask(false);}} className="text-red-500 font-bold mx-2">Yes</button>
                  <button onClick={() => setDeleteTask(false)} className="text-blue-500 font-bold">No</button>
                </div>
          }
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;
