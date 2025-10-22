<template>
  <div>
    <template v-if="variant === 'empty-list'">
      <v-card v-for="n in 3" :key="n" class="mt-2" rounded="lg" color="grey-lighten-5">
        <v-card-item>
          <template v-slot:prepend>
            <v-skeleton-loader type="chip" width="16" height="16" :boilerplate="true" />
          </template>
          <v-skeleton-loader type="list-item-two-line" class="mb-1" :boilerplate="true" />
          <template v-slot:append>
            <v-skeleton-loader type="text" width="50" :boilerplate="true" />
          </template>
        </v-card-item>
      </v-card>
    </template>
    <template v-else-if="variant === 'task-list'">
      <v-card v-for="n in 3" :key="n" class="mt-2" rounded="lg" color="grey-lighten-5">
        <v-card-item>
          <template v-slot:prepend>
            <v-skeleton-loader type="chip" width="16" height="16" elevation="12" />
          </template>
          <v-skeleton-loader type="list-item-two-line" class="mb-1" elevation="12" />
          <template v-slot:append>
            <v-skeleton-loader type="text" width="50" elevation="12" />
          </template>
        </v-card-item>
      </v-card>
    </template>
    <template v-else>
      <v-skeleton-loader type="paragraph" />
    </template>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "SkeletonLoader",
  props: {
    variant: { type: String, default: 'paragraph' }
  },
  setup() {
    // Your code here
  }
});
</script>

<style scoped>
/* Your styles here */
</style>
