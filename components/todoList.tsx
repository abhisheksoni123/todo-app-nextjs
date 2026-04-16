import { Todo } from "./todoInput";

export function TodoList({
  todos,
  setTodos,
}: {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}) {
  console.log("todos in list", todos);

  async function handleToggle(id: string, completed: boolean) {
    try {
      setTodos((prev: Todo[]) =>
        prev.map((todo) =>
          todo._id === id ? { ...todo, completed: !completed } : todo,
        ),
      );

      await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ completed: !completed }),
      });
    } catch (error) {
      console.log("Error:", error);
    }
  }

  const handleDeleteTask = async (id: string) => {
    try {
      console.log("id to delete", id);
      setTodos((prev) => prev.filter((todo) => todo._id !== id));

      await fetch(`/api/todos/${id}`, {
        method: "Delete",
      });
    } catch (err) {
      console.log("error in delete", err);
    }
  };

  return (
    <div>
      {todos.length > 0 ? (
        <table className="w-full">
          <thead>
            <tr>
              <th className="border px-4 py-2">Sl No.</th>
              <th className="border px-4 py-2">Tasks</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {todos?.map((ele: any, index: number) => (
              <tr className="text-center" key={ele._id}>
                <td className="px-4 py-2 border">{index + 1}</td>
                <td className="px-4 py-2 border">{ele?.text}</td>
                <td className="px-4 py-2 border">
                  <input
                    type="checkbox"
                    checked={ele.completed}
                    name="todo"
                    onChange={() => handleToggle(ele._id, ele.completed)}
                  />
                </td>
                <td className="px-4 py-2 border">
                  <button
                    className="bg-gray-200 w-16 h-6 text-black text-sm rounded-sm"
                    onClick={() => handleDeleteTask(ele._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="border text-center py-4">
          <span>No tasks available</span>
        </div>
      )}
    </div>
  );
}
