# TabBar 图标优化指南

## 问题
当前的 tabBar 图标文件都超过了微信小程序的 40kb 限制。

## 解决方案

你需要将当前的图标压缩或替换为更小的版本。以下是几种方法：

### 方法 1: 使用在线工具压缩（推荐）
1. 访问 https://tinypng.com/ 或 https://imagecompressor.com/
2. 上传 `static/icons` 目录下的所有 PNG 文件
3. 下载压缩后的文件，替换原文件
4. 确保每个文件小于 40kb

### 方法 2: 使用更小尺寸的图标
微信小程序 tabBar 图标建议尺寸：
- 推荐尺寸：81px * 81px
- 最大尺寸：40kb

当前图标太大的原因可能是：
- 分辨率过高
- 没有优化压缩

### 方法 3: 使用 iconfont（推荐）
1. 访问 https://www.iconfont.cn/
2. 搜索并下载合适的图标（如：mountain, compass, footprint, user）
3. 选择 81x81 尺寸的 PNG 格式
4. 替换到 `static/icons` 目录

## 临时解决方案
我已经在下面创建了 8 个简化的 base64 内联图标供你临时使用。
