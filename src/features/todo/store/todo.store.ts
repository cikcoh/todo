import { defineStore } from "pinia";
import dayjs from "dayjs";
import API from "@/services/apiService";
import { cloneDeep } from "lodash";
import { TASK_TYPES } from "@/constants";

import type {
  TaskPayload,
  TaskResponse,
  TransformedTask,
  TodoState,
} from "@/features/todo/types/todo";

import { transformTask, transformTaskList } from "@/utils/taskTransformer";

export const useTodoStore = defineStore("todo", {
  state: (): TodoState => ({
    todos: [] as TransformedTask[],
  }),

  getters: {
    completedCount: (state) =>
      state.todos.filter(
        (task: TransformedTask) => task.status === TASK_TYPES.DONE
      ).length,

    selectedTaskCount: (state) =>
      state.todos.filter((task: TransformedTask) => task.isSelected).length,

    getPendingTasks: (state) =>
      state.todos
        .filter(
          (task: TransformedTask) => task.formattedStatus === TASK_TYPES.PENDING
        )
        .sort(
          (a: TransformedTask, b: TransformedTask) =>
            new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
        ),

    getCompletedTasks: (state) =>
      state.todos
        .filter(
          (task: TransformedTask) => task.formattedStatus === TASK_TYPES.DONE
        )
        .sort(
          (a: TransformedTask, b: TransformedTask) =>
            new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
        ),

    getOverdueTasks: (state) =>
      state.todos
        .filter(
          (task: TransformedTask) =>
            task.formattedStatus === TASK_TYPES.PENDING &&
            task.daysDisplay.includes("overdue")
        )
        .sort(
          (a: TransformedTask, b: TransformedTask) =>
            new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
        ),

    getAllTasks: (state) =>
      [...state.todos].sort((a, b) => {
        // Sort by completion status
        if (a.status !== b.status) {
          return a.status === TASK_TYPES.DONE ? 1 : -1; // completed goes below
        }

        const da = dayjs(a.dueDate);
        const db = dayjs(b.dueDate);

        return dayjs(a.dueDate).valueOf() - dayjs(b.dueDate).valueOf();
      }),
  },

  actions: {
    async fetchTodos() {
      const res = await API.get<TaskResponse[]>("/todos");
      this.todos = transformTaskList(res.data);
    },
    async addTodo(newTodo: TaskPayload) {
      const res = await API.post("/todos", newTodo);
      this.todos.push(transformTask(res.data.data));
    },
    async updateTodo(id: number, updated: TaskPayload) {
      const res = await API.put(`/todos/${id}`, updated);
      const index = this.todos.findIndex((t: any) => t._id === id);
      if (index !== -1) {
        this.todos[index] = transformTask(res.data.data);
      }
    },
    async deleteTodo(id: number) {
      await API.delete(`/todos/${id}`);
      this.todos = this.todos.filter((t: any) => t._id !== id);
    },
    async updateCompleteTask() {
      const completeTasks = cloneDeep(
        this.todos.filter((t: any) => t.isSelected)
      );
      const requests = completeTasks.map((task: any) => {
        task.status = TASK_TYPES.DONE;
        task.isSelected = false;
        let payload = {
          status: TASK_TYPES.DONE,
        };
        API.put(`/todos/${task._id}`, payload);
      });

      const responses = await Promise.all(requests);
      responses.forEach((res: any, index: number) => {
        const originalId = completeTasks[index]._id;
        const stateIndex = this.todos.findIndex(
          (t: any) => t._id === originalId
        );
        if (stateIndex !== -1) {
          this.todos[stateIndex] = {
            ...this.todos[stateIndex],
            ...completeTasks[index],
          };
        }
      });
    },
  },
});
