import TaskManager from "./components/TaskManager";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black h-full">
      <main className="flex w-full max-w-3xl flex-col items-center justify-center py-16 px-16 bg-white dark:bg-black sm:items-start gap-3">
        <h1 className="text-5xl font-bold text-center sm:text-left text-green-500">
          Task Manager
        </h1>
        <p className="text-lg text-center sm:text-left text-muted-foreground text-blue-500">
          A simple task manager to help you organize your daily tasks.
        </p>
      </main>
      <TaskManager />
    </div>
  );
}
