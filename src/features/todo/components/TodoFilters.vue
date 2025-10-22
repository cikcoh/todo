<template>
  <div>
    <v-menu v-model="menu" :close-on-content-click="false" transition="scale-transition" offset-y>
      <template #activator="{ props }">
        <v-btn class="text-body-2 md:text-body-2 mt-4 font-weight-bold w-auto" append-icon="mdi-menu-down"
          v-bind="props" variant="flat" color="blue" rounded="xs">
          {{ filterLabel }}
        </v-btn>
      </template>
      <v-card min-width="100">
        <v-list>
          <v-list-item v-for="item in filter" :key="item" @click="handleSelection(item)">
            <v-list-item-title>{{ item }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-card>
    </v-menu>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { PropType } from "vue";

export default defineComponent({
  name: "TodoFilters",
  props: {
    filter: {
      type: Array as PropType<string[]>,
      default: () => ['All']
    }
  },
  setup(props, { emit }) {
    const menu = ref(false);
    const filterLabel = ref("All");

    const handleSelection = (item: string) => {
      filterLabel.value = item;
      menu.value = false;
      emit("update-filter", item)
    }

    return {
      menu,
      filterLabel,
      handleSelection
    }
  }
});
</script>

<style scoped>
/* Your styles here */
</style>
