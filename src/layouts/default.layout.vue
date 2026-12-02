<template>
  <q-page-container>
    <slot />
  </q-page-container>
</template>
<script>
export default {
  name: "default-layout",
};
</script>
<style lang="scss">
html,
body {
  height: 100%;
  margin: 0;
}
</style>
