<script setup lang="ts">
defineProps<{
  /** draws the logo stroke on mount (home hero) */
  animated?: boolean
  /** draws and erases the stroke in a loop (loading states) */
  loading?: boolean
}>()
</script>

<template>
  <svg
    :class="{ 'kunai-animated': animated, 'kunai-loading': loading }"
    viewBox="0 0 6.3499999 6.35"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:svg="http://www.w3.org/2000/svg"
  >
    <defs id="defs1" />
    <path
      id="ellipse17-7-7"
      class="kunai-stroke"
      pathLength="1"
      style="
        display: inline;
        fill: none;
        fill-opacity: 0.807843;
        stroke: #ffffff;
        stroke-width: 0.118588;
        stroke-linecap: round;
        stroke-opacity: 1;
      "
      d="M 3.250267,1.6578385 3.3968729,0.21761009 1.6752731,2.3536047 1.9636917,3.106105 0.88775359,5.6046596 c -0.15419696,-0.015097 -0.2995617,0.070119 -0.35823365,0.2100062 -0.0736496,0.1758418 0.0127049,0.3780285 0.19285685,0.4515488 0.18002264,0.073462 0.38558091,-0.00938 0.45924201,-0.1850693 0.011299,-0.026955 0.018837,-0.054531 0.022853,-0.08217 M 2.8394395,1.6539807 2.4951334,2.4585084 3.4118939,2.4583627 3.7548505,1.6570103 Z m 1.8786277,0.00662 -0.8997826,0.7979064 1.1334341,6.36e-5 0.8980689,-0.7938804 z M 2.2552395,3.019027 0.97970768,5.9988516 1.8946279,6.0022968 2.4700301,4.657984 3.1043162,4.0922809 c 0.1028464,-0.057173 0.2007823,-0.088688 0.2971047,-0.088338 0.2468302,8.856e-4 0.3269665,0.2500803 0.3245672,0.4670073 l -0.01305,1.5379581 0.9994265,0.00344 0.010845,-1.9269888 C 4.7280429,3.6514802 4.6850581,3.1849627 4.325786,3.024154 L 4.317696,3.018864 C 3.6302446,3.0186883 2.9427918,3.0185052 2.2553384,3.0188428 Z"
    />
  </svg>
</template>

<style scoped>
/* stroke draw-on: pathLength="1" normalizes the path, so dash 1 / offset 1 hides it */
.kunai-animated .kunai-stroke {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: kunai-draw 1.6s cubic-bezier(0.65, 0, 0.35, 1) 0.2s forwards;
}
.kunai-loading .kunai-stroke {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: kunai-loop 1.8s ease-in-out infinite;
}
@keyframes kunai-loop {
  0% {
    stroke-dashoffset: 1;
  }
  50% {
    stroke-dashoffset: 0;
  }
  100% {
    stroke-dashoffset: -1;
  }
}
@keyframes kunai-draw {
  to {
    stroke-dashoffset: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .kunai-animated .kunai-stroke,
  .kunai-loading .kunai-stroke {
    animation: none;
    stroke-dashoffset: 0;
  }
}
</style>
