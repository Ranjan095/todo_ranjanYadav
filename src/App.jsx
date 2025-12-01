import { api } from "./api";
import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

function App() {
  const todos = useSelector((store) => store.todo.todos);
  const dispatch = useDispatch();

  const [filterData, setFilterData] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [newTodo, setNewTodo] = useState("");

  const filter = searchParams.get("filter") || "all";

  // Fetch todos
  useEffect(() => {
    setLoading(true);
    api.fetch("/todos").then((data) => {
      dispatch({ type: "GET_TODOS", payload: data });
      setFilterData(data);
      setLoading(false);
    });
  }, [dispatch]);

  // Sync filter with URL & todos
  useEffect(() => {
    if (filter === "all") {
      setFilterData(todos);
    } else if (filter === "completed") {
      setFilterData(todos.filter((t) => t.completed === true));
    } else if (filter === "pending") {
      setFilterData(todos.filter((t) => t.completed === false));
    }
  }, [filter, todos]);

  // Add Todo
  const handleAddTodo = () => {
    if (!newTodo.trim()) return;

    const todoObj = {
      id: Date.now(),
      title: newTodo,
      completed: false,
    };

    api.fetch("/add-todo", {
      method: "POST",
      body: JSON.stringify(todoObj),
    });

    dispatch({ type: "ADD_TODO", payload: todoObj });
    setNewTodo("");
  };

  // Toggle
  const handleToggle = (id) => {
    dispatch({ type: "TOGGLE_TODO", payload: id });
  };

  // Delete
  const handleDelete = (id) => {
    api.fetch("/delete-todo", {
      method: "POST",
      body: JSON.stringify({ id }),
    });

    dispatch({ type: "DELETE_TODO", payload: id });
  };

  // Set filter value in URL
  const handleFilter = (value) => {
    setSearchParams({ filter: value });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="w-full max-w-xl bg-white shadow-xl rounded-xl p-6 border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          TODO App
        </h1>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-4">
          <button
            className={`p-2 border rounded-md font-semibold ${filter === "all"
                ? "bg-blue-500 text-white"
                : "bg-gray-200"
              }`}
            onClick={() => handleFilter("all")}
          >
            All
          </button>

          <button
            className={`p-2 border rounded-md font-semibold ${filter === "pending"
                ? "bg-blue-500 text-white"
                : "bg-gray-200"
              }`}
            onClick={() => handleFilter("pending")}
          >
            Pending
          </button>

          <button
            className={`p-2 border rounded-md font-semibold ${filter === "completed"
                ? "bg-blue-500 text-white"
                : "bg-gray-200"
              }`}
            onClick={() => handleFilter("completed")}
          >
            Completed
          </button>
        </div>

        {/* Add Todo */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter todo..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2 
                       shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                       transition-all"
          />
          <button
            onClick={handleAddTodo}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow 
                       hover:bg-indigo-700 transition-all"
          >
            Add
          </button>
        </div>

        {loading && (
          <p className="text-gray-600 text-2xl text-center">Loading...</p>
        )}

        {/* Todo List */}
        <ul className="space-y-3">
          {filterData?.map((todo) => (
            <li
              key={todo.id}
              className="p-4 bg-gray-50 rounded-lg shadow flex justify-between items-center border"
            >
              <div>
                <p className="text-gray-800 font-semibold">{todo.title}</p>
                <p className="text-gray-500 text-sm">ID: {todo.id}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleToggle(todo.id)}
                  className={`px-3 py-2 rounded-lg text-white text-sm font-medium transition-all
                    ${todo.completed
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-yellow-500 hover:bg-yellow-600"
                    }
                  `}
                >
                  {todo.completed ? "✔ Completed" : "Toggle"}
                </button>

                <button
                  onClick={() => handleDelete(todo.id)}
                  className="px-3 py-2 rounded-lg bg-red-600 text-white text-sm font-medium 
                             hover:bg-red-700 transition-all"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
