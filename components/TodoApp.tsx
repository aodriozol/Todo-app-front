import { useState, useEffect } from "react";
import Todo from "./Todo";
import api from "../src/api/axios"; // Importa la configuración de axios
import EditTaskModal from "./EditTaskModal";


export type TodoType = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

function TodoApp() {
  const [input, setInput] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [todos, setTodos] = useState<TodoType[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<TodoType | null>(null);


  // Cargar tareas al montar el componente (READ)
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get("/tasks"); // Ajusta la ruta a tu endpoint
        setTodos(response.data);
      } catch (error) {
        console.error("Error al cargar tareas:", error);
      }
    };
    fetchTasks();
  }, []);

  // Agregar tarea al Backend (CREATE)
  const addTask = async () => {
    if (!input.trim()) return;
    
    try {
      const response = await api.post("/tasks", {
        title: input,
        description: description,
        completed: false
      });
      
      // Actualizamos la lista con lo que nos devuelve el servidor
      setTodos((prevTodos) => [...prevTodos, response.data]);
      setInput("");
      setDescription("");
    } catch (error) {
      console.error("Error al crear tarea:", error);
    }
  };

  const openEditModal = (todo: TodoType) => {
  setEditingTodo(todo);
  setIsModalOpen(true);
};

const saveEdit = async () => {
  if (!editingTodo) return;

  try {
    await api.put(`/tasks/${editingTodo.id}`, {
      title: editingTodo.title,
      description: editingTodo.description,
    });

    setTodos(
      todos.map((todo) =>
        todo.id === editingTodo.id ? editingTodo : todo
      )
    );

    setIsModalOpen(false);
    setEditingTodo(null);
  } catch (error) {
    console.error("Error al editar tarea:", error);
  }
};



  //Actualizar estado en el Backend (UPDATE)
  const completeTodo = async (id: number) => {
    try {
      await api.put(`/tasks/${id}`, { completed: true });
      
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, completed: true } : todo
        )
      );
    } catch (error) {
      console.error("Error al completar tarea:", error);
    }
  };

  //Actualizar tarea en el Backend (UPDATE)
const updateTodo = async (id: number, title: string, description: string) => {
  try {
    await api.put(`/tasks/${id}`, {
      title,
      description,
    });

    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, title, description } : todo
      )
    );
  } catch (error) {
    console.error("Error al editar tarea:", error);
  }
};



  // 5. Eliminar del Backend (DELETE)
  const deleteTodo = async (id: number) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Error al eliminar tarea:", error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-purple-950 p-2">
      <div className="w-[90%] max-w-[500px] p-4 bg-slate-900 shadow-md rounded-md">
        <h1 className="text-center text-white text-3xl font-bold">Todos For The Day!</h1>
        <div className="flex gap-2 justify-center my-8">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            className="flex-[3] border-gray-500 outline-none border-2 p-2 focus:border-white placeholder-gray-500 text-white bg-transparent rounded-md"
            placeholder="Add Task Title"
          />
                   <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            type="text"
            className="flex-[3] border-gray-500 outline-none border-2 p-2 focus:border-white placeholder-gray-500 text-white bg-transparent rounded-md"
            placeholder="Add Task Description"
          />
          <button
            onClick={addTask}
            className="flex-[1] bg-purple-800 text-white cursor-pointer hover:bg-purple-900 text-sm font-semibold rounded-md transition-colors"
          >
            Add Todo
          </button>
        </div>
        <div>
          <h1 className="text-center text-white text-xl mb-4">Your Tasks</h1>
          {todos?.length > 0 ? (
            <div className="flex flex-col gap-3">
              {todos.map((todo) => (
                <Todo
                  todo={todo}
                  key={todo.id}
                  completeTodo={completeTodo}
                  editTodo={() => openEditModal(todo)}
                  deleteTodo={deleteTodo}
                />
              ))}
            </div>
          ) : (
            <h1 className="text-center text-white text-xl my-4 opacity-50">
              No tasks found. Add some!
            </h1>
          )}
        </div>
      </div>
        <EditTaskModal
        isOpen={isModalOpen}
        todo={editingTodo}    
        onClose={() => setIsModalOpen(false)}
        onSave={saveEdit}
        setTodo={(updatedTodo: TodoType) => setEditingTodo(updatedTodo)}
      />
    </div>
   
  );
} 


export default TodoApp;