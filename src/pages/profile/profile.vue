<template>
  <view class="profile-container">
    <!-- Top Profile Card -->
    <view class="profile-header">
      <view class="header-gradient"></view>
      <view class="profile-info">
        <view class="avatar-wrapper">
          <view class="avatar-glow"></view>
          <view class="avatar-container">
            <image 
              class="avatar-image" 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Climber" 
              mode="aspectFill"
            />
          </view>
          <view class="level-badge">
            <text class="badge-icon">⭐</text>
          </view>
        </view>
        <text class="user-name">荒野先锋</text>
        <text class="user-level">Lv.8 高级登山专家</text>
      </view>
    </view>

    <!-- Quick Stats -->
    <view class="stats-row">
      <view class="stat-box">
        <text class="stat-label">已登顶</text>
        <view class="stat-value-row">
          <text class="stat-number">24</text>
          <text class="stat-unit">座</text>
        </view>
      </view>
      <view class="stat-box">
        <text class="stat-label">全球排名</text>
        <view class="stat-value-row">
          <text class="stat-number accent">前 5%</text>
        </view>
      </view>
    </view>

    <!-- Achievements Section -->
    <view class="achievements-section">
      <view class="section-header">
        <text class="section-title">成就勋章</text>
      </view>
      <view class="badge-grid">
        <view 
          v-for="badge in badges" 
          :key="badge.id" 
          class="badge-item"
        >
          <view class="badge-icon-wrapper">
            <text class="badge-emoji" :style="{ color: badge.iconColor }">{{ badge.emoji }}</text>
          </view>
          <text class="badge-name">{{ badge.name }}</text>
        </view>
      </view>
    </view>

    <!-- Menu List -->
    <view class="menu-section">
      <view 
        v-for="(item, index) in menuItems" 
        :key="index" 
        class="menu-item"
        @tap="handleMenuTap(item)"
      >
        <text class="menu-text">{{ item }}</text>
        <text class="menu-arrow">&gt;</text>
      </view>
    </view>

    <!-- Bottom Spacer -->
    <view class="bottom-spacer"></view>

    <!-- 自定义导航栏 -->
    <CustomTabBar :activeIndex="3" />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CustomTabBar from '@/components/CustomTabBar.vue'

const badges = ref([
  { id: 1, emoji: '🎖️', name: '雪山之子', iconColor: '#cc9900' },
  { id: 2, emoji: '💎', name: '6000M俱乐部', iconColor: '#a3d7ff' },
  { id: 3, emoji: '✨', name: '巅峰见证人', iconColor: '#ffffff' },
  { id: 4, emoji: '🌙', name: '夜登探险家', iconColor: '#94a3b8' },
])

const menuItems = ['装备中心', '离线地图', '海拔校准', '隐私与安全']

const handleMenuTap = (item: string) => {
  uni.showToast({
    title: `${item} 功能开发中`,
    icon: 'none'
  })
}
</script>

<style lang="scss" scoped>
.profile-container {
  min-height: 100vh;
  background-color: #0B0E14;
  display: flex;
  flex-direction: column;
}

.profile-header {
  position: relative;
  padding-top: 128rpx;
  padding-bottom: 64rpx;
  overflow: hidden;
}

.header-gradient {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 320rpx;
  background: linear-gradient(to bottom, rgba(163, 215, 255, 0.1), transparent);
}

.profile-info {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar-wrapper {
  position: relative;
}

.avatar-glow {
  position: absolute;
  top: -8rpx;
  left: -8rpx;
  right: -8rpx;
  bottom: -8rpx;
  background: linear-gradient(to right, #cc9900, #a3d7ff);
  border-radius: 50%;
  filter: blur(8rpx);
  opacity: 0.4;
}

.avatar-container {
  position: relative;
  width: 192rpx;
  height: 192rpx;
  border-radius: 50%;
  background-color: #1c1f26;
  border: 4rpx solid rgba(255, 255, 255, 0.2);
  overflow: hidden;
}

.avatar-image {
  width: 100%;
  height: 100%;
}

.level-badge {
  position: absolute;
  bottom: -8rpx;
  right: -8rpx;
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background-color: #cc9900;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4rpx solid #0B0E14;
}

.badge-icon {
  font-size: 24rpx;
}

.user-name {
  color: #ffffff;
  font-size: 48rpx;
  font-weight: bold;
  margin-top: 32rpx;
  letter-spacing: 0.05em;
}

.user-level {
  color: #94a3b8;
  font-size: 20rpx;
  font-weight: bold;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  margin-top: 8rpx;
}

.stats-row {
  display: flex;
  padding: 0 48rpx;
  gap: 32rpx;
  margin-bottom: 64rpx;
}

.stat-box {
  flex: 1;
  background: rgba(28, 31, 38, 0.5);
  border-radius: 32rpx;
  padding: 40rpx;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.stat-label {
  color: #64748b;
  font-size: 20rpx;
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 8rpx;
  display: block;
}

.stat-value-row {
  display: flex;
  align-items: flex-end;
  gap: 8rpx;
}

.stat-number {
  color: #ffffff;
  font-size: 48rpx;
  font-weight: bold;
  line-height: 1;
  
  &.accent {
    color: #a3d7ff;
  }
}

.stat-unit {
  color: #94a3b8;
  font-size: 24rpx;
  font-weight: bold;
  margin-bottom: 4rpx;
}

.achievements-section {
  padding: 0 48rpx;
  margin-bottom: 64rpx;
}

.section-header {
  margin-bottom: 32rpx;
}

.section-title {
  color: #ffffff;
  font-size: 28rpx;
  font-weight: bold;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  border-left: 4rpx solid #cc9900;
  padding-left: 24rpx;
}

.badge-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24rpx;
}

.badge-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16rpx;
}

.badge-icon-wrapper {
  width: 112rpx;
  height: 112rpx;
  border-radius: 32rpx;
  background-color: #1c1f26;
  border: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 4rpx 16rpx rgba(0, 0, 0, 0.5);
}

.badge-emoji {
  font-size: 60rpx;
}

.badge-name {
  color: #64748b;
  font-size: 20rpx;
  font-weight: bold;
  text-align: center;
  line-height: 1.2;
}

.menu-section {
  padding: 0 48rpx;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.menu-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(28, 31, 38, 0.3);
  border-radius: 24rpx;
  padding: 32rpx 40rpx;
  border: 1px solid rgba(255, 255, 255, 0.05);
  
  &:active {
    background: rgba(255, 255, 255, 0.05);
  }
}

.menu-text {
  color: #cbd5e1;
  font-size: 28rpx;
  font-weight: 500;
}

.menu-arrow {
  color: #475569;
  font-size: 36rpx;
}

.bottom-spacer {
  height: 256rpx;
}
</style>
