<template>
  <sidebar-menu />
  <footer-menu class="footer" />
  <q-page-container>
    <q-page padding>
      <q-separator inset />
      <slot />
    </q-page>
  </q-page-container>
</template>

<script>
export default {
  name: "panel-layout",
};
</script>
<style lang="scss">
html,
body {
  height: 100%;
  margin: 0;
}
.footer {
  display: none;
  @media (max-width: $breakpoint-sm-min) {
    display: block;
  }
}
</style>
