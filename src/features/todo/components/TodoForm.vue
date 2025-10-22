<template>
  <v-form ref="formRef">

    <v-text-field v-model="form.title" placeholder="Write new task..." variant="outlined" density="comfortable"
      :rules="titleRules" required />

    <v-textarea v-model="form.description" placeholder="Write notes here..." variant="outlined" density="comfortable"
      rows="2" class="custom-gap" :rules="descRules" />

    <v-row dense class="w-100">
      <!-- priority dropdown -->
      <v-col cols="6">
        <v-menu v-model="menuPriority" :close-on-content-click="false" transition="scale-transition" offset-y>
          <template #activator="{ props }">
            <v-btn class="text-body-2 font-weight-bold w-100" append-icon="mdi-menu-down" v-bind="props" variant="flat"
              color="grey-lighten-2" rounded="lg">
              {{ form.priority }}
            </v-btn>
          </template>
          <v-card min-width="100">
            <v-list>
              <v-list-item v-for="item in priorities" :key="item" @click="savePriority(item)">
                <v-list-item-title>{{ item }}</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-card>
        </v-menu>
      </v-col>

      <!-- date picker -->
      <v-col cols="6">
        <v-menu v-model="menu" :close-on-content-click="false" transition="scale-transition" offset-y>
          <template #activator="{ props }">
            <v-btn class="text-body-2 font-weight-bold w-100" append-icon="mdi-calendar-alert" v-bind="props"
              variant="flat" color="grey-lighten-2" rounded="lg" :disabled="!!form._id">
              {{ formattedDate }}
            </v-btn>
          </template>

          <v-date-picker v-model="form.dueDate" :min="minDate" :max="maxDate" elevation="24"
            @update:model-value="saveDate" />
        </v-menu>
      </v-col>

    </v-row>
    <v-row dense class="w-100">
      <v-col cols="6">
        <v-btn rounded="lg" variant="outlined" color="deep-purple-accent-2" block
          class="text-caption mt-2 font-weight-bold" @click="onCancel">
          Cancel
        </v-btn>
      </v-col>

      <v-col cols="6">
        <v-btn :disabled="!isFormValid" rounded="lg" variant="flat" color="deep-purple-accent-2" block
          class="text-caption mt-2 font-weight-bold" @click="onSubmit">
          {{ form._id ? 'Update' : 'Add' }}
        </v-btn>
      </v-col>
    </v-row>
  </v-form>
</template>

<script lang="ts">
import { ref, defineComponent, computed } from "vue";
import type { VForm } from 'vuetify/components'
import dayjs from 'dayjs'
import { TASK_PRIORITY } from "@/constants";

export default defineComponent({
  name: "TodoForm",
  props: {
    task: { type: Object, default: null }
  },
  setup(props, { emit }) {

    const menu = ref(false)
    const menuPriority = ref(false)
    const formRef = ref<VForm | null>(null)
    const formattedDate = ref(props.task ? dayjs(props.task.dueDate).format('D MMM') : dayjs().format('D MMM'))
    const minDate = dayjs().format('YYYY-MM-DD')
    const maxDate = dayjs().add(30, 'day').format('YYYY-MM-DD')
    const priorities = [TASK_PRIORITY.LOW, TASK_PRIORITY.MEDIUM, TASK_PRIORITY.HIGH]

    const form = ref({
      _id: props.task ? props.task._id : '',
      title: props.task ? props.task.title : '',
      description: props.task ? props.task.description : '',
      priority: props.task ? props.task.priority : TASK_PRIORITY.LOW,
      dueDate: props.task ? dayjs(props.task.dueDate).format('YYYY-MM-DD') : minDate
    })

    const resetForm = {
      _id: '',
      title: '',
      description: '',
      priority: TASK_PRIORITY.LOW,
      dueDate: minDate
    }

    // Validation rules
    const titleRules = [
      v => !!v || 'Title is required',
      v => v.length >= 3 || 'Min 3 characters',
      v => v.length <= 30 || 'Max 30 characters',
      v => /^[a-zA-Z0-9\s.,'-]+$/.test(v) || 'Invalid characters'
    ]

    const descRules = [
      v => !!v || 'Notes is required',
      v => v.length >= 10 || 'Min 10 characters',
      v => v.length <= 100 || 'Max 100 characters',
      v => /^[a-zA-Z0-9\s.,'-]+$/.test(v) || 'Invalid characters'
    ]

    const priorityRules = [
      v => !!v || 'Priority is required',
    ]

    const dateRules = [
      v => !!v || 'Priority is required',
    ]

    // Vuetify’s built-in form validity (auto updates when fields change)
    const isFormValid = computed(() => formRef.value?.isValid ?? false)

    const saveDate = (val: string) => {
      formattedDate.value = dayjs(val).format('D MMM')
      menu.value = false; // close menu
    }

    const savePriority = (val: string) => {
      form.value.priority = val;
      menuPriority.value = false; // close menu
    }

    const onSubmit = async () => {
      const { valid } = await formRef?.value?.validate()
      if (valid) {
        emit('submit', { ...form.value })
        form.value = { ...resetForm }
        formRef.value?.resetValidation()
      }
    }

    const onCancel = () => {
      emit('cancel')
      form.value = { ...resetForm }
      formRef.value?.resetValidation()
    }

    return {
      menu,
      menuPriority,
      formattedDate,
      form,
      formRef,
      isFormValid,
      priorities,
      titleRules,
      descRules,
      dateRules,
      priorityRules,
      minDate,
      maxDate,
      onSubmit,
      onCancel,
      saveDate,
      savePriority,
    }
  }
});

</script>

<style scoped>
/* .custom-gap {
  margin-top: -8px;
} */
</style>
