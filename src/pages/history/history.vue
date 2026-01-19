<template>
  <view class="history-container">
    <!-- Header -->
    <view class="header">
      <text class="page-title">巅峰足迹</text>
      <text class="stats-text">已见证 {{ totalPeaks }} 座高峰 · 累计海拔 {{ totalAltitude }}m</text>
    </view>

    <!-- Records List -->
    <scroll-view class="records-list" scroll-y>
      <view 
        v-for="record in records" 
        :key="record.id"
        class="record-card"
      >
        <view class="card-image-section">
          <image 
            class="record-image" 
            :src="record.img" 
            mode="aspectFill"
          />
          <view class="image-gradient"></view>
          <view class="image-info">
            <text class="record-name">{{ record.name }}</text>
            <text class="record-altitude">{{ record.alt }}</text>
          </view>
          <view class="verified-badge">
            <text class="badge-text">已认证</text>
          </view>
        </view>
        <view class="card-footer">
          <view class="date-section">
            <text class="date-label">见证日期</text>
            <text class="date-value">{{ record.date }}</text>
          </view>
          <view class="share-button" @tap="handleShare(record)">
            <text class="share-icon">📤</text>
            <text class="share-text">分享证书</text>
          </view>
        </view>
      </view>

      <!-- Empty State -->
      <view class="empty-state">
        <text class="empty-icon">🏔️</text>
        <text class="empty-text">探索更多未见之巅</text>
      </view>

      <!-- Bottom Spacer -->
      <view class="bottom-spacer"></view>
    </scroll-view>

    <!-- 自定义导航栏 -->
    <CustomTabBar :activeIndex="2" />
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import CustomTabBar from '@/components/CustomTabBar.vue'

interface Record {
  id: number
  name: string
  date: string
  alt: string
  img: string
}

const records = ref<Record[]>([
  { 
    id: 1, 
    name: '四姑娘山', 
    date: '2024.11.15', 
    alt: '6,250M', 
    img: '/static/images/siguniang.jpg' 
  },
  { 
    id: 2, 
    name: '梅里雪山', 
    date: '2024.09.22', 
    alt: '6,740M', 
    img: '/static/images/meili.jpg' 
  },
])

const totalPeaks = computed(() => 12)
const totalAltitude = computed(() => '42,800')

const handleShare = (record: Record) => {
  uni.showToast({
    title: '分享功能开发中',
    icon: 'none'
  })
}
</script>

<style lang="scss" scoped>
.history-container {
  width: 100%;
  min-height: 100vh;
  background-color: #0B0E14;
  display: flex;
  flex-direction: column;
  padding-bottom: 256rpx;
  box-sizing: border-box;
  overflow-x: hidden;
}

.header {
  width: 100%;
  padding: 96rpx 48rpx 48rpx;
  box-sizing: border-box;
}

.page-title {
  color: #a3d7ff;
  font-size: 64rpx;
  font-weight: 900;
  line-height: 1.2;
  letter-spacing: -0.02em;
  display: block;
}

.stats-text {
  color: #94a3b8;
  font-size: 28rpx;
  margin-top: 8rpx;
  font-weight: 500;
  display: block;
}

.records-list {
  flex: 1;
  width: 100%;
  padding: 0 48rpx;
  box-sizing: border-box;
}

.record-card {
  width: 100%;
  background: rgba(28, 31, 38, 0.75);
  backdrop-filter: blur(32rpx);
  border-radius: 32rpx;
  border: 1px solid rgba(255, 255, 255, 0.05);
  overflow: hidden;
  margin-bottom: 48rpx;
  transition: transform 0.2s;
  box-sizing: border-box;
  
  &:active {
    transform: scale(0.98);
  }
}

.card-image-section {
  position: relative;
  height: 384rpx;
}

.record-image {
  width: 100%;
  height: 100%;
  filter: grayscale(50%);
  transition: filter 0.5s;
}

.record-card:active .record-image {
  filter: grayscale(0%);
}

.image-gradient {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
}

.image-info {
  position: absolute;
  bottom: 32rpx;
  left: 32rpx;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.record-name {
  color: #ffffff;
  font-size: 40rpx;
  font-weight: bold;
}

.record-altitude {
  color: #a3d7ff;
  font-size: 24rpx;
  font-weight: bold;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.verified-badge {
  position: absolute;
  top: 32rpx;
  right: 32rpx;
  background-color: #cc9900;
  color: #0B0E14;
  padding: 8rpx 24rpx;
  border-radius: 60rpx;
}

.badge-text {
  font-size: 20rpx;
  font-weight: 900;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32rpx;
  background: rgba(28, 31, 38, 0.5);
}

.date-section {
  display: flex;
  flex-direction: column;
}

.date-label {
  color: #64748b;
  font-size: 20rpx;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.date-value {
  color: rgba(255, 255, 255, 0.8);
  font-size: 28rpx;
  font-family: monospace;
}

.share-button {
  display: flex;
  align-items: center;
  gap: 8rpx;
  color: #a3d7ff;
}

.share-icon {
  font-size: 36rpx;
}

.share-text {
  font-size: 28rpx;
  font-weight: bold;
}

.empty-state {
  padding: 96rpx 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: 0.3;
}

.empty-icon {
  font-size: 120rpx;
  margin-bottom: 32rpx;
}

.empty-text {
  font-size: 28rpx;
  font-weight: bold;
  letter-spacing: 0.3em;
  text-transform: uppercase;
}

.bottom-spacer {
  height: 160rpx;
}
</style>
