import dayjs from "dayjs";

import type { TaskResponse, TransformedTask } from "@/features/todo/types/todo";

export function transformTask(task: TaskResponse): TransformedTask {
  const dueDate = dayjs(task.dueDate);
  const today = dayjs();

  // date picker display "13 Oct"
  const formattedDueDate = dueDate.format("D MMM");

  // Remaining/Overdue text display
  const diff = dueDate.diff(today, "day");
  let daysDisplay = "";
  if (diff > 0) daysDisplay = `${diff} days left`;
  else if (diff === 0) daysDisplay = "Due today";
  else daysDisplay = `${Math.abs(diff)} days overdue`;

  // Since priority dropdown only cater for low/medium/high
  const formattedPriority = ["High", "Critical"].includes(task.priority)
    ? "High"
    : task.priority;

  const formattedStatus = ["Not Started", "In Progress"].includes(task.status)
    ? "Pending"
    : task.status;

  task._id = task._id ? task._id : task.id;

  return {
    ...task,
    isSelected: false,
    formattedDueDate,
    daysDisplay,
    formattedPriority,
    formattedStatus,
  };
}

export function transformTaskList(tasks: TaskResponse[]): TransformedTask[] {
  return tasks.map((task) => transformTask(task));
}
