<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import ScrollTopButton from '@/components/layout/ScrollTopButton.vue'
</script>

<template>
  <NavBar />

  <main class="mx-auto min-h-[calc(100vh-5rem)] max-w-7xl px-8 pt-20">
    <slot name="content"></slot>
  </main>

  <SiteFooter />
  <ScrollTopButton />
</template>
