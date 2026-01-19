<template>
  <view class="detail-container">
    <!-- 顶部大图 -->
    <view class="hero-section">
      <image src="../static/images/mt_detail.png" mode="aspectFill" class="hero-img" />
      <view class="vignette"></view>
      
      <!-- 导航栏按钮 -->
      <view class="nav-header" :style="{ paddingTop: statusBarHeight + 'px' }">
        <view class="back-btn glass flex-center" @tap="goBack">
          <image src="/static/icons/back.png" class="back-icon" mode="aspectFit" />
        </view>
      </view>

      <!-- 标题区域 -->
      <view class="title-box">
        <text class="mt-name">四姑娘山</text>
        <view class="location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="#a3d7ff" stroke-width="2"/>
            <circle cx="12" cy="10" r="3" stroke="#a3d7ff" stroke-width="2"/>
          </svg>
          <text>邛崃山脉，四川</text>
        </view>
      </view>
    </view>

    <!-- 内容滚动区 -->
    <scroll-view class="content-scroll" scroll-y>
      <!-- 数据卡片 -->
      <view class="stats-grid">
        <view class="stat-card glass flex-col-center">
          <text class="label">官方海拔</text>
          <text class="value">6250 M</text>
        </view>
        <view class="stat-card glass flex-col-center">
          <text class="label">测量海拔</text>
          <text class="value accent">6248 M</text>
        </view>
        <view class="stat-card glass flex-col-center">
          <text class="label">见证人数</text>
          <text class="value">12,856</text>
        </view>
      </view>

      <!-- 详情介绍 -->
      <view class="section">
        <view class="section-header">
          <view class="line"></view>
          <text>详情介绍</text>
        </view>
        <text class="description">
          四姑娘山被誉为“蜀山之后”，是川西高原上最璀璨的明珠。由四座连绵不断的山峰组成，其独特的地理构造形成了险峻的花岗岩壁与壮丽的悬空冰川，是高海拔技术性攀登的顶级目的地。
        </text>
      </view>

      <!-- 存档展示 (占位) -->
      <view class="section">
        <view class="section-header flex-between">
          <view class="flex-center">
            <view class="line"></view>
            <text>AR 识别存档</text>
          </view>
          <text class="more">查看全部</text>
        </view>
        <view class="archive-list">
          <view class="arch-item glass"></view>
          <view class="arch-item glass"></view>
          <view class="arch-item glass"></view>
        </view>
      </view>
      
      <view class="safe-bottom"></view>
    </scroll-view>

    <!-- 悬浮操作区 -->
    <view class="action-dock">
      <view class="location-box glass flex-between">
        <view class="lat-long">
          <text class="l-label">当前经纬度</text>
          <text class="l-val">31°06'45"N, 102°54'12"E</text>
        </view>
        <view class="live-badge flex-center">
          <view class="dot"></view>
          <text>实时</text>
        </view>
      </view>
      
      <button class="witness-btn flex-center">
        <image src="/static/icons/ar_black.png" class="ar-icon" mode="aspectFit" />
        <text>识别并见证</text>
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const statusBarHeight = ref(44)

onMounted(() => {
  const info = uni.getSystemInfoSync()
  statusBarHeight.value = info.statusBarHeight || 44
})

const goBack = () => {
  uni.navigateBack()
}
</script>

<style lang="scss" scoped>
.detail-container {
  width: 750rpx;
  height: 100vh;
  background: #000;
  position: relative;
}

.hero-section {
  width: 100%;
  height: 600rpx;
  position: relative;
  
  .hero-img {
    width: 100%;
    height: 100%;
  }
}

.nav-header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 40rpx;
  z-index: 10;
  
  .back-btn {
    width: 80rpx;
    height: 80rpx;
    border-radius: 20rpx;
    background: rgba(0,0,0,0.4);

    .back-icon {
      width: 48rpx;
      height: 48rpx;
    }
  }
}

.title-box {
  position: absolute;
  bottom: 40rpx;
  left: 40rpx;
  z-index: 10;
  
  .mt-name {
    font-size: 72rpx;
    font-weight: 900;
    margin-bottom: 12rpx;
    display: block;
  }
  
  .location {
    display: flex;
    align-items: center;
    gap: 12rpx;
    text {
      font-size: 28rpx;
      color: $primary-blue;
      font-weight: 600;
    }
  }
}

.content-scroll {
  height: calc(100vh - 600rpx);
  padding: 40rpx 40rpx 0;
  box-sizing: border-box;
}

.stats-grid {
  display: flex;
  gap: 20rpx;
  margin-bottom: 60rpx;
  
  .stat-card {
    flex: 1;
    height: 160rpx;
    border-radius: 24rpx;
    
    .label {
      font-size: 20rpx;
      color: $text-secondary;
      margin-bottom: 12rpx;
    }
    
    .value {
      font-size: 32rpx;
      font-weight: 800;
      &.accent { color: $primary-blue; }
    }
  }
}

.section {
  margin-bottom: 60rpx;
  
  .section-header {
    display: flex;
    align-items: center;
    margin-bottom: 30rpx;
    
    .line {
      width: 6rpx;
      height: 32rpx;
      background: $primary-blue;
      margin-right: 16rpx;
      border-radius: 4rpx;
    }
    
    text {
      font-size: 32rpx;
      font-weight: bold;
    }
    
    .more {
      font-size: 24rpx;
      color: $text-secondary;
    }
  }
  
  .description {
    font-size: 28rpx;
    color: $text-secondary;
    line-height: 1.8;
  }
}

.archive-list {
  display: flex;
  gap: 20rpx;
  .arch-item {
    width: 220rpx;
    height: 140rpx;
    border-radius: 20rpx;
  }
}

.action-dock {
  position: absolute;
  bottom: 40rpx;
  left: 32rpx;
  right: 32rpx;
  z-index: 100;
  
  .location-box {
    margin-bottom: 24rpx;
    padding: 24rpx 32rpx;
    border-radius: 32rpx;
    
    .lat-long {
      .l-label {
        font-size: 18rpx;
        color: $text-hint;
        display: block;
        margin-bottom: 4rpx;
      }
      .l-val {
        font-size: 24rpx;
        font-weight: bold;
      }
    }
    
    .live-badge {
      background: rgba(30, 60, 50, 0.4);
      padding: 8rpx 20rpx;
      border-radius: 100rpx;
      border: 1px solid rgba(0, 255, 127, 0.2);
      gap: 8rpx;
      .dot {
        width: 12rpx;
        height: 12rpx;
        background: #00ff7f;
        border-radius: 50%;
        box-shadow: 0 0 10rpx #00ff7f;
      }
      text {
        font-size: 18rpx;
        color: #00ff7f;
        font-weight: bold;
      }
    }
  }
}

.witness-btn {
  width: 100%;
  height: 110rpx;
  background: #a3d7ff; // Using $primary-blue value directly or ensure it exists
  border-radius: 32rpx;
  color: #000;
  font-weight: 800;
  font-size: 32rpx;
  gap: 16rpx;
  box-shadow: 0 20rpx 40rpx rgba(163, 215, 255, 0.3);
  border: none;

  .ar-icon {
    width: 48rpx;
    height: 48rpx;
  }
}

.safe-bottom {
  height: 240rpx;
}
</style>
