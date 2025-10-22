<template>
  <div>
    <v-card class="mx-auto" variant="flat" color="deep-purple-accent-2 rounded-lg">
      <v-card-item>
        <template v-slot:prepend>
          <v-avatar color="deep-purple-accent-2">
            <v-icon icon="mdi-checkbox-marked-circle-auto-outline"></v-icon>
          </v-avatar>
        </template>
        <v-card-title class="font-weight-bold text-body-2">Task Completed</v-card-title>
        <v-card-subtitle class="font-weight-bold" style="opacity: 1;">{{ completedCount }}</v-card-subtitle>
      </v-card-item>
    </v-card>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useTodoStore } from "../store/todo.store";
import { storeToRefs } from "pinia";

export default defineComponent({
  name: "TodoSummary",
  props: {
    // Your props here
  },
  setup() {
    const taskStore = useTodoStore();
    const { completedCount } = storeToRefs(taskStore);

    return {
      completedCount
    }
  }
});
</script>

<style scoped>
/* Your styles here */
</style>
