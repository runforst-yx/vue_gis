<template>
  <div class="map-page flex h-[calc(100vh-56px)] flex-col gap-4 p-4">
    <el-alert
      title="Leaflet 地图模板"
      type="info"
      :closable="false"
      show-icon
      class="shrink-0"
      description="使用 OpenStreetMap 瓦片；可在 LeafletMap 组件中调整 center / zoom 或替换图层。"
    />
    <el-card shadow="never" class="min-h-0 flex-1">
      <LeafletMap class="h-full min-h-[400px]" />
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.map-page {
  :deep(.el-card__body) {
    height: 100%;
    box-sizing: border-box;
  }
}
</style>
