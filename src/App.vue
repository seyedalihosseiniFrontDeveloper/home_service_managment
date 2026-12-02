<template>
  <Layout>
    <router-view />
  </Layout>
</template>

<script>
import { defineAsyncComponent, onBeforeMount } from "vue";
import { useQuasar } from "quasar";
const Layout = defineAsyncComponent(() => import("@/core/layout.vue"));

export default {
  components: { Layout },
  setup() {
    const $q = useQuasar();

    onBeforeMount(() => {});
    return {};
  },
};
</script>

<style lang="scss">
#app {
  text-align: center;
  color: #2c3e50;
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
