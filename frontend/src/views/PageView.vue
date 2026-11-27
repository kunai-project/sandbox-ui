<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
</script>

<template>
  <NavBar />

  <main class="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl px-6 pt-16">
    <slot name="content"></slot>
  </main>
</template>
