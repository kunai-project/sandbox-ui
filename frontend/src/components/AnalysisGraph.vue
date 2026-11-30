<script setup lang="ts">
/**
 * Static process graph (graph.svg from kunai-sandbox, drawn by Graphviz).
 * The SVG itself is shown untouched; this component only frames it:
 * canvas in the active theme's colors (in dark mode only the black edges and
 * edge labels are lightened; nodes keep their colors), pan/zoom,
 * toolbar and real fullscreen.
 */
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import SvgPanZoom from 'svg-pan-zoom'
import svgPanZoom from 'svg-pan-zoom'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCompress,
  faCrosshairs,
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

// zoom in close on the first node, the one at the top of the tree, shown at the
// top of the frame
function focusFirstNode() {
  const pz = panZoomInstance.value
  const box = svgContainer.value
  if (!pz || !box) return
  const nodes = Array.from(box.querySelectorAll<SVGGElement>('g.node'))
  if (!nodes.length) return
  const target = nodes.reduce((top, n) =>
    n.getBoundingClientRect().top < top.getBoundingClientRect().top ? n : top,
  )

  const frameRect = box.getBoundingClientRect()
  const anchor = { x: frameRect.width / 2, y: frameRect.height * 0.18 }

  // 1. node at the anchor point, 2. zoom so the node takes ~35% of the width
  let node = target.getBoundingClientRect()
  pz.panBy({
    x: frameRect.left + anchor.x - (node.left + node.width / 2),
    y: frameRect.top + anchor.y - (node.top + node.height / 2),
  })
  node = target.getBoundingClientRect()
  const factor = (frameRect.width * 0.35) / Math.max(node.width, 1)
  pz.zoomAtPoint(Math.min(pz.getZoom() * factor, 10), anchor)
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
      <button
        type="button"
        title="Zoom on the first node"
        aria-label="Zoom on the first node"
        @click="focusFirstNode"
      >
        <FontAwesomeIcon :icon="faCrosshairs" />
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
/* Dark theme: nodes keep Graphviz's own colors. Only the black parts of the
   edges (lines, arrowheads, labels) would vanish on the dark canvas, so only
   those are lightened, and dark blue / purple edges get lighter tones.
   Global block: the SVG is injected with v-html, outside Vue's scope. */
[data-theme='dark'] .graph-frame g.edge [stroke='black'] {
  stroke: #c9d8e4;
}
[data-theme='dark'] .graph-frame g.edge [fill='black'] {
  fill: #c9d8e4;
}
[data-theme='dark'] .graph-frame g.edge text:not([fill]),
[data-theme='dark'] .graph-frame g.edge text[fill='black'] {
  fill: #e3eef6;
}
[data-theme='dark'] .graph-frame g.edge [stroke='blue'] {
  stroke: #7cb8ff;
}
[data-theme='dark'] .graph-frame g.edge [fill='blue'] {
  fill: #7cb8ff;
}
[data-theme='dark'] .graph-frame g.edge [stroke='purple'] {
  stroke: #d29bff;
}
[data-theme='dark'] .graph-frame g.edge [fill='purple'] {
  fill: #d29bff;
}
</style>
