import { TodoInput } from "@/components/todoInput";

export default function Home() {
  return (
    <div className="flex flex-col flex-1  bg-zinc-50 font-sans dark:bg-black">
      <img className="w-[15rem] h-[8rem] ml-4" src="todo-list.png" />
      <TodoInput />
    </div>
  );
}
