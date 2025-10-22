<template>
  <v-container fluid class="pa-4">
    <v-row>
      <v-col cols="12" lg="8">
        <v-row align="start" justify="center" class="gap-4">
          <v-col cols="12" md="6">
            <template v-if="showForm || !mobile">
              <v-card variant="flat" class="mb-4 border-0 pl-0">
                <v-card-title class="text-body-1 font-weight-bold">New Task</v-card-title>
              </v-card>
            </template>
            <template v-else-if="mobile && !showForm">
              <v-card variant="flat" class="mb-4 border-0 pl-0">
                <v-card-title class="text-body-1 font-weight-bold">To-do Task</v-card-title>
              </v-card>
            </template>
            <div class="">
              <TodoSummary class="mb-4"></TodoSummary>
              <v-btn rounded="lg" variant="outlined" color="deep-purple-accent-2" block
                class="text-caption mt-4 font-weight-bold" v-if="!showForm" @click="handleCreate">Create New
                Task</v-btn>
            </div>
            <TodoForm v-if="showForm" @cancel="handleCloseForm" @submit="handleSubmitForm" :task="formTask"></TodoForm>
          </v-col>
          <v-col cols="12" md="6">
            <ConfirmDialog v-model="confirmDelete" title="Delete Task?" message="This action cannot be undone"
              @confirm="handleTaskDeletion" />

            <template v-if="!mobile">
              <v-card variant="flat" class="mb-4 border-0 pl-0">
                <v-card-title class="text-body-1 font-weight-bold">To-do Task</v-card-title>
              </v-card>
            </template>

            <v-row v-if="getAllTasks.length">
              <v-col class="text-right">
                <TodoFilters :filter="filterList" @update-filter="setFilterType"></TodoFilters>
              </v-col>
            </v-row>
            <v-row v-if="selectedTaskCount > 0">
              <v-col class="text-right">
                <v-btn rounded="xs" variant="flat" color="green"
                  class="text-body-2 md:text-body-2 mt-4 font-weight-bold w-auto" @click="handleCompleteTask">Mark as
                  Done</v-btn>
              </v-col>
            </v-row>
            <template v-if="loading">
              <SkeletonLoader variant="task-list"></SkeletonLoader>
            </template>
            <template v-else-if="!loading && finalTasks.length && (!mobile || (mobile && !showForm))">
              <TodoCard v-for="task in finalTasks" :key="task._id" :task="task" @update-task="handleTaskUpdate"
                @delete-task="promptDelete">
              </TodoCard>
            </template>
            <template v-else-if="!loading && !finalTasks.length && (!mobile || (mobile && !showForm))">
              <p class="text-body-2 md:text-body-2 mt-4 font-weight-bold w-auto">Not found</p>
              <SkeletonLoader variant="empty-list"></SkeletonLoader>
            </template>

          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, computed } from "vue";
import { useDisplay } from 'vuetify'
import TodoSummary from "../components/TodoSummary.vue";
import TodoCard from "../components/TodoCard.vue";
import TodoForm from "../components/TodoForm.vue";
import TodoFilters from "../components/TodoFilters.vue";
import ConfirmDialog from "@/components/ConfirmDialog.vue";
import SkeletonLoader from "@/components/SkeletonLoader.vue";
import { useTodoStore } from "../store/todo.store";
import { useApiStore } from "@/stores/api.store";
import { storeToRefs } from "pinia";
import { omit } from 'lodash'
import type { TaskPayload } from "../types/todo";
import { TASK_FILTERS, TASK_TYPES } from "@/constants";

export default defineComponent({
  name: "TodoPage",
  components: {
    TodoCard,
    TodoForm,
    TodoSummary,
    TodoFilters,
    ConfirmDialog,
    SkeletonLoader
  },
  props: {
    // Your props here
  },
  setup() {
    const showForm = ref(false);
    const taskToDelete = ref<number | null>(null);
    const confirmDelete = ref(false);
    const taskStore = useTodoStore();
    const apiStore = useApiStore();
    const { getPendingTasks, getCompletedTasks, getOverdueTasks, getAllTasks, selectedTaskCount } = storeToRefs(taskStore);
    const { loading } = storeToRefs(apiStore);
    const display = useDisplay()
    const { mobile } = display;
    const formTask = ref(undefined);
    const filterList = TASK_FILTERS;
    const finalType = ref(TASK_TYPES.ALL);

    const setFilterType = (type: string) => {
      finalType.value = type;
    }

    const finalTasks = computed(() => {
      switch (finalType.value) {
        case TASK_TYPES.PENDING:
          return getPendingTasks.value;
        case TASK_TYPES.OVERDUE:
          return getOverdueTasks.value;
        case TASK_TYPES.DONE:
          return getCompletedTasks.value;
        default:
          return getAllTasks.value;
      }
    })

    const handleCompleteTask = () => {
      taskStore.updateCompleteTask();
    }

    const handleCloseForm = () => {
      showForm.value = false;
    }

    const handleCreate = () => {
      formTask.value = undefined;
      showForm.value = true
    }

    const handleSubmitForm = (task: any) => {
      const payload = omit(task, ['_id']) as TaskPayload;
      if (!!task._id) {
        taskStore.updateTodo(task._id, payload);
      } else {
        payload.status = "Not Started";
        taskStore.addTodo(payload);
      }
      showForm.value = false;
    }

    const handleTaskUpdate = (task: any) => {
      formTask.value = task;
      showForm.value = true
    }

    const promptDelete = (taskId: number) => {
      taskToDelete.value = taskId;
      confirmDelete.value = true
    }

    const handleTaskDeletion = () => {
      if (taskToDelete.value !== null) {
        taskStore.deleteTodo(taskToDelete.value)
      }
    }

    onMounted(() => {
      taskStore.fetchTodos();
    })

    return {
      loading,
      display,
      mobile,
      formTask,
      showForm,
      finalTasks,
      filterList,
      selectedTaskCount,
      confirmDelete,
      getAllTasks,
      setFilterType,
      promptDelete,
      handleCompleteTask,
      handleCreate,
      handleTaskUpdate,
      handleSubmitForm,
      handleTaskDeletion,
      handleCloseForm
    }

  },
});
</script>

<style scoped>
.v-card-title {
  padding: 0px !important;
}
</style>
