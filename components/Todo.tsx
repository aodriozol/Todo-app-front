import { FaCheckCircle, FaEdit, FaTrash } from "react-icons/fa";

type TodoProp = {
  todo: {
    id: number,
    title: string,
    description: string,
    completed:boolean
  };
  completeTodo: (id: number) => void;
  editTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
};

export default function Task({ todo, completeTodo, editTodo, deleteTodo }: TodoProp) {
  return (
    <div className="my-4 flex flex-col w-full bg-purple-900 p-2 rounded-md">
      <p
        className={`text-white ${
          todo.completed === true ? "line-through" : ""
        }`}
      >
        {todo.title}
        
      </p>
      <div className="flex items-center gap-2 text-xl cursor-pointer text-white transition duration-600">
        <FaCheckCircle
          className="hover:text-gray-200"
          onClick={() => completeTodo(todo.id)}
        />
        <FaEdit
          className="hover:text-gray-200"
          onClick={editTodo}
        />
        <FaTrash
          className="hover:text-gray-200"
          onClick={() => deleteTodo(todo.id)}
        />
      </div>

{todo.description && (
    <p
      className={`text-gray-400 text-sm mt-1 ${
        todo.completed ? "line-through opacity-50" : ""
      }`}
    >
      {todo.description}
    </p>
    )}
    </div>

  );
}
