<script setup lang="ts">
import PageView from './PageView.vue'
import HomeHero from '@/components/home/HomeHero.vue'
import HomeSteps from '@/components/home/HomeSteps.vue'
import HomeRecentAnalyses from '@/components/home/HomeRecentAnalyses.vue'
import HomeFooter from '@/components/home/HomeFooter.vue'
</script>

<template>
  <PageView>
    <template v-slot:content>
      <HomeHero />
      <HomeSteps />
      <HomeRecentAnalyses />
      <HomeFooter />
    </template>
  </PageView>
</template>
