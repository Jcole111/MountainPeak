<template>
  <view class="explore-container">
    <!-- 顶部欢迎区 -->
    <view class="header" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="user-info">
        <text class="tag">大本营</text>
        <text class="welcome">你好，登山者</text>
      </view>
      <view class="notice-btn glass">
        <image src="/static/icons/notice.png" class="notice-icon" mode="aspectFit" />
      </view>
    </view>

    <!-- 分类 Tabs -->
    <view class="tabs">
      <view 
        v-for="(tab, index) in tabs" 
        :key="index"
        :class="['tab-item', { active: currentTab === index }]"
        @tap="currentTab = index"
      >
        <text>{{ tab }}</text>
        <view class="indicator" v-if="currentTab === index"></view>
      </view>
    </view>

    <!-- 列表区 -->
    <scroll-view class="card-list" scroll-y>
      <view 
        class="mountain-card glass" 
        v-for="(item, index) in mountains" 
        :key="index"
        @tap="goToDetail(item)"
      >
        <view class="image-box">
          <image :src="item.image" mode="aspectFill" class="mt-img" />
          <view class="mt-badge glass">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
              <path d="M4 20L10 10L14 16L17 11L22 20H4Z" stroke="white" stroke-width="3" />
            </svg>
            <text>{{ item.altitude }}M · 难度 {{ item.difficulty }}</text>
          </view>
        </view>
        
        <view class="info-content">
          <view class="main-info">
            <view class="text-group">
              <text class="mt-name">{{ item.name }}</text>
              <text class="mt-desc">{{ item.subtitle }}</text>
            </view>
            <view class="ar-mini-btn flex-center">
              <image src="/static/icons/ar_black.png" class="ar-icon" mode="aspectFit" />
            </view>
          </view>
          
          <view class="footer-stats">
            <view class="stat-item">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M12 2V22M12 2L8 6M12 2L16 6" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
              </svg>
              <text>{{ item.temp }}°C</text>
            </view>
            <view class="stat-item">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L15 8M19 12L15 16" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
              </svg>
              <text>{{ item.wind }}KM/H</text>
            </view>
          </view>
        </view>
      </view>
      <view class="safe-bottom"></view>
    </scroll-view>

    <!-- 自定义导航栏 -->
    <CustomTabBar :activeIndex="1" />
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import CustomTabBar from '@/components/CustomTabBar.vue'

const statusBarHeight = ref(44)
const currentTab = ref(0)
const tabs = ['附近', '名山', '足迹']

interface Mountain {
  name: string;
  subtitle: string;
  altitude: string;
  difficulty: number;
  temp: number;
  wind: number;
  image: string;
}

const mountains = ref<Mountain[]>([
  {
    name: '四姑娘山 (幺妹峰)',
    subtitle: '蜀山之后',
    altitude: '6,250',
    difficulty: 4,
    temp: -12,
    wind: 14,
    image: '/static/images/siguniang.jpg'
  },
  {
    name: '梅里雪山',
    subtitle: '旷世秘境',
    altitude: '6,740',
    difficulty: 5,
    temp: -18,
    wind: 22,
    image: '/static/images/meili.jpg'
  }
])

onMounted(() => {
  const info = uni.getSystemInfoSync()
  statusBarHeight.value = info.statusBarHeight || 44
})

const goToDetail = (item: Mountain) => {
  uni.navigateTo({
    url: `/subpkg/detail/detail?name=${item.name}`
  })
}
</script>

<style lang="scss" scoped>
.explore-container {
  width: 100%;
  height: 100vh;
  background: #000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

.header {
  padding: 0 40rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  .user-info {
    display: flex;
    flex-direction: column;
    .tag {
      font-size: 20rpx;
      color: $text-secondary;
      margin-bottom: 4rpx;
    }
    .welcome {
      font-size: 36rpx;
      font-weight: bold;
    }
  }
  
  .notice-btn {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(255,255,255,0.1);

    .notice-icon {
      width: 40rpx;
      height: 40rpx;
    }
  }
}

.page-title {
  padding: 60rpx 40rpx 40rpx;
  font-size: 64rpx;
  font-weight: 900;
  letter-spacing: 2rpx;
}

.tabs {
  display: flex;
  padding: 0 40rpx;
  gap: 60rpx;
  margin-bottom: 40rpx;
  
  .tab-item {
    position: relative;
    padding-bottom: 12rpx;
    text {
      font-size: 32rpx;
      color: $text-secondary;
      font-weight: bold;
    }
    
    &.active {
      text { color: #FFF; }
      .indicator {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 6rpx;
        background: $primary-blue;
        border-radius: 10rpx;
      }
    }
  }
}

.card-list {
  flex: 1;
  padding: 0 32rpx;
  box-sizing: border-box;
  width: 100%;
}

.mountain-card {
  border-radius: 40rpx;
  margin-bottom: 40rpx;
  overflow: hidden;
  padding: 24rpx;
  box-sizing: border-box;
  width: 100%;
  
  .image-box {
    width: 100%;
    height: 380rpx;
    border-radius: 30rpx;
    overflow: hidden;
    position: relative;
    
    .mt-img {
      width: 100%;
      height: 100%;
    }
    
    .mt-badge {
      position: absolute;
      top: 24rpx;
      left: 24rpx;
      padding: 8rpx 16rpx;
      border-radius: 12rpx;
      display: flex;
      align-items: center;
      gap: 8rpx;
      font-size: 18rpx;
      font-weight: bold;
      background: rgba(0,0,0,0.4);
    }
  }
  
  .info-content {
    padding-top: 32rpx;
    
    .main-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .text-group {
        display: flex;
        flex-direction: column;
        .mt-name {
          font-size: 40rpx;
          font-weight: bold;
          margin-bottom: 8rpx;
        }
        .mt-desc {
          font-size: 24rpx;
          color: $text-secondary;
        }
      }
      
      .ar-mini-btn {
        width: 100rpx;
        height: 100rpx;
        background: $primary-blue;
        border-radius: 20rpx;
        box-shadow: 0 8rpx 20rpx rgba(163, 215, 255, 0.3);

        .ar-icon {
          width: 48rpx;
          height: 48rpx;
        }
      }
    }
    
    .footer-stats {
      display: flex;
      gap: 40rpx;
      margin-top: 32rpx;
      
      .stat-item {
        display: flex;
        align-items: center;
        gap: 12rpx;
        text {
          font-size: 22rpx;
          color: $text-secondary;
          font-weight: 600;
        }
      }
    }
  }
}

.safe-bottom {
  height: 200rpx;
}
</style>
