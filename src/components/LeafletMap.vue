<script setup lang="ts">
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import iconUrl from 'leaflet/dist/images/marker-icon.png'
import shadowUrl from 'leaflet/dist/images/marker-shadow.png'
const props = withDefaults(
  defineProps<{
    center?: [number, number]
    zoom?: number
  }>(),
  {
    center: () => [39.9042, 116.4074],
    zoom: 12,
  }
)

const root = useTemplateRef('mapRoot')
let map: L.Map | null = null

function fixDefaultIcons() {
  delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: string })._getIconUrl
  L.Icon.Default.mergeOptions({ iconRetinaUrl, iconUrl, shadowUrl })
}

function initMap() {
  const el = root.value
  if (!el || map) return
  fixDefaultIcons()
  map = L.map(el).setView(props.center, props.zoom)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap',
    maxZoom: 19,
  }).addTo(map)
  L.marker(props.center).addTo(map).bindPopup('示例标记').openPopup()
}

function destroyMap() {
  map?.remove()
  map = null
}

onMounted(() => {
  initMap()
})

onUnmounted(() => {
  destroyMap()
})

watch(
  () => ({ center: props.center, zoom: props.zoom }),
  ({ center, zoom }) => {
    if (!map) return
    map.setView(center, zoom)
  }
)
</script>

<template>
  <div ref="mapRoot" class="leaflet-host h-full w-full min-h-[420px] rounded-md" />
</template>

<style scoped>
.leaflet-host :deep(.leaflet-container) {
  font-family: inherit;
}
</style>
