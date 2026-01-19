<template>
  <view class="landing-container">
    <!-- 背景图与遮罩 -->
    <view class="bg-layer">
      <image class="bg-img" src="/static/images/landing_bg.jpg" mode="aspectFill" />
      <view class="vignette"></view>
      <view class="bottom-gradient"></view>
    </view>

    <!-- 顶部状态栏区域 -->
    <view class="status-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="header-content">
        <text class="time">{{ currentTime }}</text>
        
        <view class="altitude-widget glass">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" class="icon-mt">
            <path d="M4 20L10 10L14 16L17 11L22 20H4Z" stroke="#D4AF37" stroke-width="2" stroke-linejoin="round"/>
          </svg>
          <view class="alt-info">
            <text class="alt-label">实时海拔</text>
            <text class="alt-value">7,556m</text>
          </view>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M12 4L12 20M12 4L8 8M12 4L16 8" stroke="#D4AF37" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </view>

        <view class="settings-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="white" stroke-width="2"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="white" stroke-width="2"/>
          </svg>
        </view>
      </view>
    </view>

    <!-- 中间标题 -->
    <view class="content-wrapper">
      <view class="titles flex-col-center">
        <text class="subtitle">与 巅 峰 见 证 同 行</text>
        <text class="main-title title-serif">见证每一座巅峰</text>
      </view>
    </view>

    <!-- 底部探索按钮 -->
    <view class="action-footer flex-col-center">
      <view class="explore-btn-outer" @tap="handleExplore">
        <view class="pulse-ring"></view>
        <view class="explore-btn-inner flex-col-center">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path d="M3 7V5C3 3.89543 3.89543 3 5 3H7" stroke="black" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M17 3H19C20.1046 3 21 3.89543 21 5V7" stroke="black" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M21 17V19C21 20.1046 20.1046 21 19 21H17" stroke="black" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M3 17V19C3 20.1046 3.89543 21 5 21H7" stroke="black" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M12 9V15M9 12H15" stroke="black" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
          <text class="btn-label">探索</text>
        </view>
      </view>
      <text class="hint">点击开启 AR 实景识别</text>
    </view>

    <!-- 自定义导航栏 -->
    <CustomTabBar :activeIndex="0" />
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import CustomTabBar from '@/components/CustomTabBar.vue'

const currentTime = ref('10:42')
const statusBarHeight = ref(44)

onMounted(() => {
  const info = uni.getSystemInfoSync()
  statusBarHeight.value = info.statusBarHeight || 44
  updateTime()
  setInterval(updateTime, 1000)
})

const updateTime = () => {
  const now = new Date()
  currentTime.value = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
}

const handleExplore = () => {
  uni.navigateTo({ url: '/subpkg/ar-mode/ar-mode' })
}
</script>

<style lang="scss" scoped>
.landing-container {
  width: 100%;
  height: 100vh;
  position: relative;
  background: #000;
  overflow: hidden;
}

.bg-layer {
  position: absolute;
  inset: 0;
  .bg-img {
    width: 100%;
    height: 100%;
  }
  .vignette {
    position: absolute;
    inset: 0;
    z-index: 1;
  }
  .bottom-gradient {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 400rpx;
    z-index: 2;
  }
}

.status-bar {
  position: relative;
  z-index: 10;
  padding: 0 40rpx;
  
  .header-content {
    height: 88rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .time {
    font-size: 32rpx;
    font-weight: 600;
  }
}

.altitude-widget {
  padding: 8rpx 24rpx;
  border-radius: 100rpx;
  display: flex;
  align-items: center;
  gap: 12rpx;
  
  .alt-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    .alt-label {
      font-size: 16rpx;
      color: $text-secondary;
      font-weight: 600;
    }
    .alt-value {
      font-size: 26rpx;
      color: $primary-gold;
      font-weight: bold;
      line-height: 1.1;
    }
  }
}

.content-wrapper {
  position: relative;
  z-index: 10;
  margin-top: 160rpx;
  
  .subtitle {
    font-size: 26rpx;
    color: $primary-gold;
    letter-spacing: 0.3em;
    margin-bottom: 30rpx;
  }
  
  .main-title {
    font-size: 88rpx;
    text-shadow: 0 4rpx 20rpx rgba(0,0,0,0.5);
  }
}

.action-footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding-bottom: 240rpx; 
  z-index: 10;
}

.explore-btn-outer {
  width: 200rpx;
  height: 200rpx;
  position: relative;
  
  .pulse-ring {
    position: absolute;
    inset: -20rpx;
    border: 2rpx solid rgba(212, 175, 55, 0.3);
    border-radius: 50%;
    animation: ring-pulse 2s infinite;
  }
  
  .explore-btn-inner {
    width: 100%;
    height: 100%;
    background: #FFF;
    border-radius: 50%;
    border: 8rpx solid $primary-gold;
    box-shadow: 0 0 40rpx rgba(212, 175, 55, 0.5);
    
    .btn-label {
      color: #000;
      font-size: 24rpx;
      font-weight: bold;
      margin-top: 8rpx;
      letter-spacing: 0.1em;
    }
  }
}

.hint {
  margin-top: 60rpx;
  font-size: 20rpx;
  color: $text-secondary;
  letter-spacing: 0.2em;
}

@keyframes ring-pulse {
  0% { transform: scale(1); opacity: 0.8; }
  100% { transform: scale(1.3); opacity: 0; }
}
</style>
