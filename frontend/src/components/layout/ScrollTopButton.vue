<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowUp } from '@fortawesome/free-solid-svg-icons'

// shown once the page is scrolled past the first screen
const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > window.innerHeight * 0.6
}

function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Transition name="fade">
    <button
      v-if="visible"
      type="button"
      class="scroll-top"
      aria-label="Go to the top"
      title="Go to the top"
      @click="scrollToTop"
    >
      <FontAwesomeIcon :icon="faArrowUp" />
    </button>
  </Transition>
</template>

<style scoped>
.scroll-top {
  position: fixed;
  right: 2rem;
  bottom: 2rem;
  z-index: 40;
  display: flex;
  height: 3rem;
  width: 3rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border: 1px solid var(--color-border-hover);
  background: var(--color-background-hard);
  color: var(--color-kblue-50);
  box-shadow: 0 10px 30px -10px oklch(0% 0 0 / 0.6);
}
.scroll-top:hover {
  border-color: var(--color-kblue-200);
  background: var(--color-kblue-200);
  color: var(--color-kblue-700);
}
.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.2s,
    transform 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
