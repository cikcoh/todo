<template>
  <template v-if="task.status === TASK_TYPES.DONE">
    <v-card class="mt-2" rounded="lg" elevation="1" color="green-accent-1">
      <!-- Card header -->
      <v-card-item class="custom-card-item">
        <v-card-title class="font-weight-bold text-body-2">{{ task.title }}</v-card-title>
        <v-expand-transition>
          <v-card-text v-if="expanded" @click.stop="toggleExpand"
            class="font-weight-regular text-caption text-grey-darken-1" style="opacity: 1;">
            {{ task.description }}
          </v-card-text>
        </v-expand-transition>

        <v-card-subtitle v-if="!expanded" class="font-weight-regular text-caption text-grey-darken-1 truncate"
          style="opacity: 1;" @click="toggleExpand">
          {{ task.description }}
        </v-card-subtitle>

        <template v-slot:append>
          <v-chip color="green-darken-1" size="small" variant="flat" class="font-weight-bold">Done</v-chip>
        </template>
      </v-card-item>
    </v-card>
  </template>

  <template v-else>
    <v-card class="custom-card mt-2" rounded="lg" elevation="1" color="grey-lighten-5">
      <!-- Card header -->
      <v-card-item>
        <template v-slot:prepend>
          <v-checkbox v-model="task.isSelected" />
        </template>
        <v-card-title class="font-weight-bold text-body-2">{{ task.title }}</v-card-title>
        <v-expand-transition>
          <v-card-text v-if="expanded" @click.stop="toggleExpand"
            class="font-weight-regular text-caption text-grey-darken-1" style="opacity: 1;">
            {{ task.description }}
          </v-card-text>
        </v-expand-transition>
        <!-- default -->
        <v-card-subtitle v-if="!expanded" class="font-weight-regular text-caption text-grey-darken-1 truncate"
          style="opacity: 1;" @click="toggleExpand">
          {{ task.description }}
        </v-card-subtitle>

        <template v-slot:append>
          <v-chip :color="getPriorityColor(task.priority)" size="small" variant="flat" class="font-weight-bold">{{
            task.priority }}</v-chip>
        </template>
      </v-card-item>

      <!-- Footer -->
      <v-card-actions class="d-flex justify-space-between pt-0 pl-4 pr-4">
        <span :class="getDaysClass(task.daysDisplay)" class="font-weight-regular text-caption">{{ task.daysDisplay
        }}</span>
        <div class="d-flex ga-3">
          <v-btn icon="mdi-file-edit" color="blue" size="small" variant="text" @click="handleUpdate" />
          <v-btn icon="mdi-delete" color="red" size="small" variant="text" @click="handleDelete" />
        </div>
      </v-card-actions>
    </v-card>
  </template>

</template>


<script lang="ts">
import { defineComponent, ref } from "vue";
import { TASK_TYPES, TASK_DUE, TASK_PRIORITY } from "@/constants";

export default defineComponent({
  name: "TodoCard",
  props: {
    task: { type: Object, default: null }
  },
  setup(props, { emit }) {
    const expanded = ref(false)
    const toggleExpand = () => (expanded.value = !expanded.value)

    const handleUpdate = () => {
      emit("update-task", props.task);
    };

    const handleDelete = () => {
      emit("delete-task", props.task._id);
    };

    const getDaysClass = (text: string) => {
      if (!text) return 'text-grey-darken-1'
      if (text.includes(TASK_DUE.OVERDUE)) return 'text-red-darken-2'
      if (text.includes(TASK_DUE.TODAY)) return 'text-blue-darken-2'
      if (text.includes(TASK_DUE.LEFT)) return 'text-green-darken-2'
      return 'text-grey-darken-1'
    }

    const getPriorityColor = (priority: string) => {
      switch (priority.toLowerCase()) {
        case TASK_PRIORITY.HIGH.toLowerCase():
          return 'red-darken-2'
        case TASK_PRIORITY.MEDIUM.toLowerCase():
          return 'orange-darken-2'
        case TASK_PRIORITY.LOW.toLowerCase():
          return 'lime-darken-3'
        default:
          return 'grey'
      }
    }

    return {
      TASK_TYPES,
      expanded,
      toggleExpand,
      handleUpdate,
      handleDelete,
      getPriorityColor,
      getDaysClass
    }
  }
});
</script>

<style lang="scss" scoped>
.v-card-text {
  padding: 0px !important;
}

.custom-card {
  :deep(.v-card-item) {
    padding: 0px 16px !important;
  }

  :deep(.v-card-actions) {
    min-height: 20px !important;
  }

  :deep(.v-btn--icon.v-btn--density-default) {
    width: 16px !important;
    height: 16px !important;
  }

  :deep(.v-selection-control) {
    --v-selection-control-size: 16px !important;
  }

  :deep(.v-btn--icon.v-btn--density-default) {
    width: 16px !important;
    height: 16px !important;
  }
}
</style>
