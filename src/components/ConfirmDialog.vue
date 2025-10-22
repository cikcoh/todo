<template>
  <v-dialog v-model="show" max-width="400">
    <v-card>
      <v-card-title class="text-h6">{{ title }}</v-card-title>
      <v-card-text>{{ message }}</v-card-text>
      <v-card-actions class="justify-end">
        <v-btn text @click="cancel">Cancel</v-btn>
        <v-btn color="red" text @click="confirm">Confirm</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { defineComponent, ref, watch } from 'vue'

export default defineComponent({
  name: "ConfirmDialog",
  props: {
    modelValue: { type: Boolean, default: false },
    title: { type: String, default: 'Are you sure?' },
    message: { type: String, default: '' }
  },
  setup(props, { emit }) {
    const show = ref(props.modelValue)

    // child is updated
    watch(() => props.modelValue, val => show.value = val)

    // notify parent
    watch(show, newVal => emit('update:modelValue', newVal))

    const confirm = () => {
      emit('confirm')
      show.value = false
    }

    const cancel = () => {
      show.value = false
    }

    return {
      show,
      confirm,
      cancel
    }
  }
});
</script>

<style scoped>
/* Your styles here */
</style>
