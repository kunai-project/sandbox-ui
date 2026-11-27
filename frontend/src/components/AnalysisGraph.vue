<script setup lang="ts">
/**
 * Static process graph (graph.svg from kunai-sandbox, drawn by Graphviz).
 * The SVG itself is shown untouched; this component only frames it:
 * canvas in the active theme's colors (in dark mode Graphviz's black lines and
 * text and white node fills are recolored by CSS, other colors kept), pan/zoom,
 * toolbar and real fullscreen.
 */
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import SvgPanZoom from 'svg-pan-zoom'
import svgPanZoom from 'svg-pan-zoom'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCompress,
  faExpand,
  faMagnifyingGlassMinus,
  faMagnifyingGlassPlus,
  faUpRightAndDownLeftFromCenter,
} from '@fortawesome/free-solid-svg-icons'

const props = defineProps<{ svgUrl: string }>()
const frame = ref<HTMLElement | null>(null)
const svgContainer = ref<HTMLElement | null>(null)
const svgContent = ref<string | null>(null)
const panZoomInstance = ref<SvgPanZoom.Instance | null>(null)
const fullscreen = ref(false)

const fetchSvg = async () => {
  try {
    if (svgContent.value) {
      return
    }
    const response = await fetch(props.svgUrl)

    if (!response.ok) throw new Error('Failed to load SVG')
    svgContent.value = await response.text()

    // Wait for the SVG to be rendered in the DOM
    await nextTick()

    // Initialize svg-pan-zoom after the SVG is properly injected
    initializeSvgPanZoom()
    fitView()
  } catch (error) {
    console.error('Error fetching SVG:', error)
  }
}

const initializeSvgPanZoom = () => {
  if (!svgContainer.value) return

  const svgElement = svgContainer.value.querySelector('svg')
  if (svgElement) {
    panZoomInstance.value = svgPanZoom(svgElement, {
      zoomEnabled: true,
      controlIconsEnabled: false,
      fit: true,
      center: true,
      minZoom: 0.1,
      maxZoom: 10,
    })
  } else {
    console.error('SVG element not found inside container.')
  }
}

function fitView() {
  const pz = panZoomInstance.value
  if (!pz) return
  pz.resize()
  pz.fit()
  pz.center()
  pz.zoomBy(0.92) // a margin so the outer nodes do not touch the frame
}

// real fullscreen (browser Fullscreen API); Esc leaves it
async function toggleFullscreen() {
  if (document.fullscreenElement) await document.exitFullscreen()
  else await frame.value?.requestFullscreen()
}

function onFullscreenChange() {
  fullscreen.value = document.fullscreenElement === frame.value
  // the canvas changed size: refit once the browser has laid it out (twice: the
  // fullscreen transition can settle after the first frame)
  requestAnimationFrame(fitView)
  setTimeout(fitView, 250)
}

onMounted(() => {
  fetchSvg()
  document.addEventListener('fullscreenchange', onFullscreenChange)
})

onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', onFullscreenChange)
  panZoomInstance.value?.destroy()
})

// Watch for changes in `svgUrl` and re-fetch the SVG
watch(() => props.svgUrl, fetchSvg)
</script>

<template>
  <div ref="frame" class="graph-frame" :class="{ fullscreen }">
    <div class="toolbar" role="toolbar" aria-label="Graph controls">
      <button type="button" title="Zoom in" aria-label="Zoom in" @click="panZoomInstance?.zoomIn()">
        <FontAwesomeIcon :icon="faMagnifyingGlassPlus" />
      </button>
      <button type="button" title="Zoom out" aria-label="Zoom out" @click="panZoomInstance?.zoomOut()">
        <FontAwesomeIcon :icon="faMagnifyingGlassMinus" />
      </button>
      <button type="button" title="Fit to view" aria-label="Fit to view" @click="fitView">
        <FontAwesomeIcon :icon="faUpRightAndDownLeftFromCenter" />
      </button>
      <span class="separator" aria-hidden="true"></span>
      <button
        type="button"
        :title="fullscreen ? 'Exit fullscreen (Esc)' : 'Fullscreen'"
        :aria-label="fullscreen ? 'Exit fullscreen' : 'Fullscreen'"
        @click="toggleFullscreen"
      >
        <FontAwesomeIcon :icon="fullscreen ? faCompress : faExpand" />
      </button>
    </div>

    <p class="help">Scroll to zoom · drag to move</p>

    <div ref="svgContainer" class="canvas">
      <svg v-html="svgContent" class="h-full w-full"></svg>
    </div>
  </div>
</template>

<style scoped>
/* canvas in the active theme, with a faint grid */
.graph-frame {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 1.25rem;
  background-color: var(--surface-card);
  background-image:
    linear-gradient(var(--graph-grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--graph-grid) 1px, transparent 1px);
  background-size: 28px 28px;
}
.graph-frame.fullscreen {
  border: 0;
  border-radius: 0;
  background-color: var(--color-background);
}
.canvas {
  height: 100%;
  width: 100%;
  cursor: grab;
}
.canvas:active {
  cursor: grabbing;
}
.toolbar {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.3rem;
  border: 1px solid var(--color-border-hover);
  border-radius: 0.8rem;
  background: var(--color-background-hard);
  box-shadow: 0 8px 20px -12px oklch(0% 0 0 / 0.5);
}
.toolbar button {
  display: flex;
  height: 2.1rem;
  width: 2.1rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.55rem;
  color: var(--color-muted);
}
.toolbar button:hover {
  background: var(--surface-hover);
  color: var(--color-kblue-50);
}
.separator {
  height: 1.3rem;
  width: 1px;
  margin: 0 0.2rem;
  background: var(--color-border-hover);
}
.help {
  position: absolute;
  bottom: 0.9rem;
  left: 1rem;
  z-index: 1;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background: var(--color-background-hard);
  font-size: 0.75rem;
  color: var(--color-muted);
  pointer-events: none;
}
</style>

<style>
/* Dark theme: Graphviz draws in black on white. Recolor only those two colors
   (lines, arrows, text, node fills); red and grey are kept, blue and green
   only get brighter.
   Global block: the SVG is injected with v-html, outside Vue's scope. */
[data-theme='dark'] .graph-frame [stroke='black'] {
  stroke: #c9d8e4;
}
[data-theme='dark'] .graph-frame polygon[fill='black'],
[data-theme='dark'] .graph-frame path[fill='black'] {
  fill: #c9d8e4;
}
[data-theme='dark'] .graph-frame polygon[fill='white'],
[data-theme='dark'] .graph-frame path[fill='white'] {
  fill: #0f2433;
}
/* same hues, brighter so they stay readable on the dark canvas */
[data-theme='dark'] .graph-frame [stroke='blue'] {
  stroke: #60a5fa;
}
[data-theme='dark'] .graph-frame [fill='blue'] {
  fill: #60a5fa;
}
[data-theme='dark'] .graph-frame [stroke='green'] {
  stroke: #4ade80;
}
[data-theme='dark'] .graph-frame [fill='green'] {
  fill: #4ade80;
}
[data-theme='dark'] .graph-frame text:not([fill]),
[data-theme='dark'] .graph-frame text[fill='black'] {
  fill: #e3eef6;
}
</style>
