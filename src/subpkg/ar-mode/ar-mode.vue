<template>
  <view class="ar-container">
    <!-- Camera View -->
    <camera 
      class="camera-view" 
      device-position="back" 
      flash="off"
      @error="handleCameraError"
    >
      <!-- Canvas Overlay for Ridge Lines -->
      <canvas 
        class="canvas-overlay" 
        canvas-id="arCanvas"
        :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }"
      ></canvas>

      <!-- Mountain Labels -->
      <view class="labels-container">
        <view 
          v-for="mountain in visibleMountains" 
          :key="mountain.id"
          class="mountain-label"
          :style="{ left: mountain.x + 'px', top: mountain.y + 'px' }"
          @tap="handleIdentify(mountain)"
        >
          <view class="label-content">
            <text class="label-tag">峰顶识别</text>
            <text class="label-name">{{ mountain.name }}</text>
            <view class="label-info-row">
              <view class="label-altitude">
                <text class="altitude-icon">⛰️</text>
                <text class="altitude-text">{{ mountain.officialAltitude }}m</text>
              </view>
              <view class="label-distance">
                <text class="distance-icon">📍</text>
                <text class="distance-text">{{ Math.round(mountain.distance / 1000) }}km</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- Top Controls -->
      <view class="top-controls">
        <view class="close-button" @tap="handleBack">
          <text class="close-icon">✕</text>
        </view>
        
        <view class="orientation-display">
          <text class="orientation-label">实时朝向</text>
          <text class="orientation-value">{{ Math.round(orientation.alpha) }}°</text>
        </view>
      </view>

      <!-- Center Reticle -->
      <view class="center-reticle" :class="{ scanning: isScanning }">
        <view class="reticle-outer"></view>
        <view class="reticle-inner"></view>
      </view>

      <!-- Bottom Controls -->
      <view class="bottom-controls">
        <view class="capture-button">
          <view class="capture-inner"></view>
        </view>
        <text class="status-text">识别中心已就绪</text>
      </view>

      <!-- Scanning Effect -->
      <view v-if="isScanning" class="scan-line"></view>
    </camera>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { MOUNTAINS } from '@/data/mountains'
import { calculateDistance, calculateBearing, formatDistance } from '@/utils/geo'
import type { UserLocation, MountainPosition } from '@/types'

const orientation = ref({ alpha: 0, beta: 0, gamma: 0 })
const isScanning = ref(true)
const visibleMountains = ref<MountainPosition[]>([])
const canvasWidth = ref(375)
const canvasHeight = ref(667)
const userLocation = ref<UserLocation | null>(null)
const isLoadingLocation = ref(true)

let compassWatcher: number | null = null

onMounted(() => {
  // Get screen dimensions
  const systemInfo = uni.getSystemInfoSync()
  canvasWidth.value = systemInfo.windowWidth
  canvasHeight.value = systemInfo.windowHeight
  
  // Get user location
  uni.getLocation({
    type: 'gcj02',
    altitude: true,
    success: (res) => {
      userLocation.value = {
        latitude: res.latitude,
        longitude: res.longitude,
        altitude: res.altitude || 0,
        accuracy: res.accuracy
      }
      isLoadingLocation.value = false
      updateMountainPositions()
      
      console.log('User location:', userLocation.value)
    },
    fail: (err) => {
      console.error('Location error:', err)
      isLoadingLocation.value = false
      uni.showToast({
        title: '请开启位置权限',
        icon: 'none',
        duration: 3000
      })
      
      // 使用模拟位置（成都）用于测试
      userLocation.value = {
        latitude: 30.6598,
        longitude: 104.0633,
        altitude: 500,
        accuracy: 100
      }
      updateMountainPositions()
    }
  })
  
  // Start compass
  uni.startCompass({
    success: () => {
      uni.onCompassChange((res: any) => {
        orientation.value.alpha = res.direction
        if (userLocation.value) {
          updateMountainPositions()
        }
      })
    },
    fail: (err) => {
      console.error('Compass error:', err)
    }
  })
  
  // Stop scanning animation after delay
  setTimeout(() => {
    isScanning.value = false
  }, 2500)
})

onUnmounted(() => {
  if (compassWatcher) {
    clearInterval(compassWatcher)
  }
  uni.stopCompass()
})

const updateMountainPositions = () => {
  if (!userLocation.value) return
  
  const screenWidth = canvasWidth.value
  const screenHeight = canvasHeight.value
  const centerX = screenWidth / 2
  const centerY = screenHeight * 0.35
  
  const visible: MountainPosition[] = []
  
  MOUNTAINS.forEach((mountain) => {
    // Calculate distance
    const distance = calculateDistance(
      userLocation.value!.latitude,
      userLocation.value!.longitude,
      mountain.latitude,
      mountain.longitude
    )
    
    // Only show mountains within 200km
    if (distance > 200000) return
    
    // Calculate bearing (方位角)
    const bearing = calculateBearing(
      userLocation.value!.latitude,
      userLocation.value!.longitude,
      mountain.latitude,
      mountain.longitude
    )
    
    // Current device direction
    const deviceDirection = orientation.value.alpha
    
    // Calculate angle difference
    let angleDiff = (bearing - deviceDirection + 540) % 360 - 180
    
    // Only show mountains in field of view (±30°)
    if (Math.abs(angleDiff) < 30) {
      // Horizontal position based on angle
      const x = centerX + angleDiff * 10
      
      // Vertical position based on altitude and distance
      const altitudeFactor = mountain.officialAltitude / 1000
      const distanceFactor = Math.max(0, 1 - distance / 100000)
      const y = centerY - altitudeFactor * distanceFactor * 15
      
      visible.push({
        ...mountain,
        x,
        y,
        distance,
        bearing
      })
    }
  })
  
  visibleMountains.value = visible
}

const handleBack = () => {
  uni.navigateBack()
}

const handleIdentify = (mountain: MountainPosition) => {
  uni.navigateTo({
    url: `/subpkg/detail/detail?id=${mountain.id}&name=${mountain.name}`
  })
}

const handleCameraError = (e: any) => {
  console.error('Camera error:', e)
  uni.showToast({
    title: '相机访问失败',
    icon: 'none'
  })
}
</script>

<style lang="scss" scoped>
.ar-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  background-color: #000000;
  overflow: hidden;
}

.camera-view {
  width: 100%;
  height: 100%;
  position: relative;
}

.canvas-overlay {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 5;
}

.labels-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 10;
}

.mountain-label {
  position: absolute;
  transform: translateX(-50%);
  pointer-events: auto;
  transition: transform 0.2s;
  
  &:active {
    transform: translateX(-50%) scale(0.95);
  }
}

.label-content {
  background: rgba(28, 31, 38, 0.75);
  backdrop-filter: blur(32rpx);
  padding: 16rpx 32rpx;
  border-radius: 24rpx;
  border: 1px solid rgba(163, 215, 255, 0.4);
  box-shadow: 0 0 30rpx rgba(163, 215, 255, 0.3);
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.label-tag {
  font-size: 20rpx;
  font-weight: 900;
  color: #a3d7ff;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  line-height: 1;
}

.label-name {
  color: #ffffff;
  font-size: 28rpx;
  font-weight: bold;
  white-space: nowrap;
}

.label-info-row {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.label-altitude {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.altitude-icon {
  font-size: 20rpx;
  color: #cc9900;
}

.altitude-text {
  font-size: 20rpx;
  font-family: monospace;
  color: rgba(255, 255, 255, 0.7);
}

.label-distance {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.distance-icon {
  font-size: 18rpx;
}

.distance-text {
  font-size: 20rpx;
  font-family: monospace;
  color: #a3d7ff;
  font-weight: bold;
}

.top-controls {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
  padding: 48rpx;
  padding-top: 96rpx;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.close-button {
  width: 80rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(32rpx);
}

.close-icon {
  color: #ffffff;
  font-size: 40rpx;
}

.orientation-display {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8rpx;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(32rpx);
  padding: 16rpx 24rpx;
  border-radius: 24rpx;
  border: 1px solid rgba(255, 255, 255, 0.1);
  text-align: right;
}

.orientation-label {
  font-size: 16rpx;
  font-weight: bold;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  line-height: 1;
}

.orientation-value {
  font-size: 28rpx;
  font-family: monospace;
  color: #a3d7ff;
  font-weight: bold;
}

.center-reticle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 15;
  width: 384rpx;
  height: 384rpx;
  transition: all 1s;
  
  &.scanning {
    transform: translate(-50%, -50%) scale(1.1);
    opacity: 1;
  }
  
  &:not(.scanning) {
    opacity: 0.4;
  }
}

.reticle-outer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 4rpx solid rgba(163, 215, 255, 0.3);
  border-radius: 50%;
}

.reticle-inner {
  position: absolute;
  top: 32rpx;
  left: 32rpx;
  right: 32rpx;
  bottom: 32rpx;
  border: 2rpx dashed rgba(163, 215, 255, 0.2);
  border-radius: 50%;
  animation: spin 10s linear infinite;
}

.bottom-controls {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 20;
  padding: 64rpx;
  padding-bottom: 256rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32rpx;
}

.capture-button {
  width: 128rpx;
  height: 128rpx;
  border-radius: 50%;
  border: 8rpx solid #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.5);
  transition: transform 0.2s;
  
  &:active {
    transform: scale(0.9);
  }
}

.capture-inner {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: #ffffff;
  transition: background-color 0.2s;
}

.capture-button:active .capture-inner {
  background: #a3d7ff;
}

.status-text {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.4);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.2em;
}

.scan-line {
  position: absolute;
  top: -10%;
  left: 0;
  width: 100%;
  height: 10%;
  background: linear-gradient(to bottom, transparent, rgba(163, 215, 255, 0.1), transparent);
  pointer-events: none;
  animation: scan 2s ease-in-out infinite;
  z-index: 25;
}

@keyframes scan {
  0% {
    top: -10%;
  }
  100% {
    top: 100%;
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
