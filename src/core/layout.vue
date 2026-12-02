<template>
  <q-layout view="hHh LpR fFr">
    <component :is="layout">
      <slot />
    </component>
  </q-layout>
</template>

<script>
import { watch, ref, markRaw } from "vue";
import { useRoute } from "vue-router";

export default {
  name: "Layout",
  setup() {
    const route = useRoute();
    let layout = ref(null);
    watch(
      () => {
        return route?.meta;
      },
      async (meta) => {
        if (meta && meta.layout) {
          const component = await import(`@/layouts/${meta.layout}.layout.vue`);
          layout.value = markRaw(component?.default);
        }
      },
      { immediate: true }
    );

    return { layout };
  },
};
</script>
