<template>
  <q-drawer
    v-model="drawer"
    show-if-above
    :width="270"
    :breakpoint="620"
    class="sidebar-drawer"
  >
    <div class="sidebar-header">
      <div class="sidebar-logo">
        <q-icon name="home_repair_service" size="28px" />
      </div>

      <div class="sidebar-brand">
        <strong>خدمات منزل</strong>
        <span>{{ roleLabel }}</span>
      </div>
    </div>

    <div class="sidebar-user">
      <q-avatar size="44px" color="blue-1" text-color="primary">
        <q-icon name="person" size="25px" />
      </q-avatar>

      <div class="user-info">
        <strong>{{ currentUserName }}</strong>
        <span>{{ roleLabel }}</span>
      </div>
    </div>

    <q-separator class="sidebar-separator" />

    <q-scroll-area class="sidebar-menu">
      <q-list padding>
        <q-item
          v-for="item in menuItems"
          :key="item.name"
          clickable
          v-ripple
          :to="item.to"
          :active="route.path === item.to"
          active-class="sidebar-item-active"
          class="sidebar-item"
        >
          <q-item-section avatar>
            <q-icon :name="item.icon" size="21px" />
          </q-item-section>

          <q-item-section>
            <q-item-label>{{ item.label }}</q-item-label>
          </q-item-section>

          <q-item-section v-if="item.badge" side>
            <q-badge color="primary" rounded>
              {{ item.badge }}
            </q-badge>
          </q-item-section>
        </q-item>
      </q-list>
    </q-scroll-area>

    <div class="sidebar-footer">
      <q-item clickable v-ripple class="logout-item" @click="handleLogout">
        <q-item-section avatar>
          <q-icon name="logout" color="negative" size="21px" />
        </q-item-section>

        <q-item-section>
          <q-item-label class="text-negative text-weight-bold">
            خروج از حساب کاربری
          </q-item-label>
        </q-item-section>
      </q-item>
    </div>
  </q-drawer>
</template>

<script src="./sidebarMenu.component.js"></script>

<style lang="scss" scoped src="./sidebarMenu.component.scss"></style>
