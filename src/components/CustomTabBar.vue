<template>
  <view class="tab-bar-container">
    <view class="tab-bar glass">
      <view 
        v-for="(item, index) in list" 
        :key="index"
        :class="['tab-item', { active: activeIndex === index }]"
        @tap="switchTab(index, item.pagePath)"
      >
        <view class="icon-wrapper flex-center">
          <view v-if="activeIndex === index" class="active-bg"></view>
          <image 
            class="tab-icon" 
            :src="activeIndex === index ? `/static/icons/${item.id}-active.png` : `/static/icons/${item.id}.png`"
            mode="aspectFit"
          />
        </view>
        <view class="dot-wrapper">
          <view v-if="activeIndex === index" class="dot"></view>
        </view>
        <text class="label">{{ item.text }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { } from 'vue'

const props = defineProps({
  activeIndex: {
    type: Number,
    default: 0
  }
})

const list = [
  { id: 'witness', text: '见证', pagePath: '/pages/landing/landing' },
  { id: 'explore', text: '探索', pagePath: '/pages/explore/explore' },
  { id: 'history', text: '足迹', pagePath: '/pages/history/history' },
  { id: 'profile', text: '个人', pagePath: '/pages/profile/profile' }
]

const switchTab = (index: number, path: string) => {
  if (props.activeIndex === index) return
  uni.switchTab({ url: path })
}
</script>

<style lang="scss" scoped>
.tab-bar-container {
  position: fixed;
  bottom: 40rpx;
  left: 32rpx;
  right: 32rpx;
  z-index: 1000;
  display: flex;
  justify-content: center;
}

.tab-bar {
  width: 100%;
  height: 140rpx;
  border-radius: 60rpx;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 0 40rpx;
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  
  .icon-wrapper {
    width: 64rpx;
    height: 64rpx;
    position: relative;
    margin-bottom: 8rpx;
    z-index: 1;
    
    .tab-icon {
      width: 40rpx;
      height: 40rpx;
    }

    .active-bg {
      position: absolute;
      inset: 0;
      background: $primary-gold;
      border-radius: 50%;
      z-index: -1;
    }
  }
  
  .dot-wrapper {
    height: 12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 2rpx;
  }

  .dot {
    width: 6rpx;
    height: 6rpx;
    background: $primary-gold;
    border-radius: 50%;
  }
  
  .label {
    font-size: 20rpx;
    color: $text-secondary;
    font-weight: 500;
  }
  
  &.active {
    .label { 
      color: $primary-gold;
      font-weight: bold;
    }
  }
}
</style>
