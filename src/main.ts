import { initialCreateTaskForm } from "./components/create-task-form";
import { initialTaskList } from "./components/task-list";
import { initialLucide } from "./lib/lucide";

document.addEventListener("DOMContentLoaded", () => {
  initialLucide();
  initialCreateTaskForm();
  initialTaskList();
});
