import { TodoType } from "./TodoApp";

type Props = {
  isOpen: boolean;
  todo: TodoType | null;
  onClose: () => void;
  onSave: () => void;
  setTodo: (todo: TodoType) => void;
};

export default function EditTaskModal({
  isOpen,
  todo,
  onClose,
  onSave,
  setTodo,
}: Props) {
  if (!isOpen || !todo) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 p-6 rounded-md w-[90%] max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-white text-xl mb-4">Editar tarea</h2>

        <input
          value={todo.title}
          onChange={(e) =>
            setTodo({ ...todo, title: e.target.value })
          }
          className="w-full mb-3 p-2 rounded bg-gray-800 text-white"
          placeholder="Título"
        />

        <textarea
          value={todo.description ?? ""}
          onChange={(e) =>
            setTodo({ ...todo, description: e.target.value })
          }
          className="w-full mb-4 p-2 rounded bg-gray-800 text-white"
          placeholder="Descripción"
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded"
          >
            Cancelar
          </button>

          <button
            onClick={onSave}
            className="px-4 py-2 bg-purple-700 text-white rounded"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}
