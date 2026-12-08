<script setup lang="ts">
const { user, logout } = useAuth()
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <NuxtLink to="/" class="brand">
        <span class="brand-dot" />
        <span>WorkFlow</span>
      </NuxtLink>

      <nav class="nav">
        <NuxtLink to="/requests" class="nav-link" active-class="active">Заявки</NuxtLink>
        <NuxtLink to="/requests/new" class="nav-link" active-class="active">+ Новая заявка</NuxtLink>
        <NuxtLink
          v-if="user?.role === 'Admin'"
          to="/admin/users"
          class="nav-link"
          active-class="active"
        >
          Пользователи (Admin)
        </NuxtLink>
        <NuxtLink to="/help" class="nav-link" style="margin-top: 16px; border-top: 1px solid var(--border-color); padding-top: 14px">
          База знаний и FAQ
        </NuxtLink>
      </nav>

      <div v-if="user" class="user-box">
        <div class="user-name">{{ user.fullName }}</div>
        <div class="user-role">{{ user.role }} • {{ user.email }}</div>
        <button class="btn btn-secondary" style="width: 100%; margin-top: 10px" @click="logout">
          Выйти
        </button>
      </div>
    </aside>

    <main class="content">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}
.sidebar {
  width: 250px;
  background-color: var(--bg-sidebar);
  border-right: 1px solid var(--border-color);
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 700;
  padding: 0 8px 24px;
}
.brand-dot {
  width: 12px;
  height: 12px;
  border-radius: 4px;
  background: var(--accent);
}
.nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}
.nav-link {
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 14px;
}
.nav-link:hover,
.nav-link.active {
  background-color: var(--bg-surface);
  color: var(--text-primary);
}
.user-box {
  border-top: 1px solid var(--border-color);
  padding-top: 16px;
}
.user-name {
  font-size: 14px;
  font-weight: 600;
}
.user-role {
  font-size: 12px;
  color: var(--text-secondary);
}
.content {
  flex: 1;
  padding: 32px;
  max-width: 1200px;
}
</style>
