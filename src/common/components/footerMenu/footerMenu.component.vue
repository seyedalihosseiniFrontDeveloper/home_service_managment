<template>
  <q-footer bordered class="mobile-footer">
    <q-tabs
      :model-value="activeTab"
      dense
      no-caps
      class="mobile-footer__tabs"
      active-color="primary"
      indicator-color="transparent"
      align="justify"
      narrow-indicator
    >
      <q-route-tab
        v-for="item in menuItems"
        :key="item.name"
        :name="item.name"
        :to="item.to"
        :icon="item.icon"
        :label="item.label"
        exact
        class="mobile-footer__tab"
      />

      <q-tab
        name="logout"
        icon="logout"
        label="خروج"
        class="mobile-footer__tab"
        @click="handleLogout"
      />
    </q-tabs>
  </q-footer>
</template>

<script src="./footerMenu.component.js"></script>

<style lang="scss" scoped src="./footerMenu.component.scss"></style>
