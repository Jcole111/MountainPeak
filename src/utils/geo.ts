/**
 * 地理计算工具
 * 用于计算距离、方位角等
 */

/**
 * 计算两点间的距离（单位：米）
 * 使用 Haversine 公式
 * @param lat1 起点纬度
 * @param lon1 起点经度
 * @param lat2 终点纬度
 * @param lon2 终点经度
 * @returns 距离（米）
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000 // 地球半径（米）
  const φ1 = (lat1 * Math.PI) / 180
  const φ2 = (lat2 * Math.PI) / 180
  const Δφ = ((lat2 - lat1) * Math.PI) / 180
  const Δλ = ((lon2 - lon1) * Math.PI) / 180

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return R * c
}

/**
 * 计算方位角（单位：度，0-360）
 * 0° = 正北, 90° = 正东, 180° = 正南, 270° = 正西
 * @param lat1 起点纬度
 * @param lon1 起点经度
 * @param lat2 终点纬度
 * @param lon2 终点经度
 * @returns 方位角（度）
 */
export function calculateBearing(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const φ1 = (lat1 * Math.PI) / 180
  const φ2 = (lat2 * Math.PI) / 180
  const Δλ = ((lon2 - lon1) * Math.PI) / 180

  const y = Math.sin(Δλ) * Math.cos(φ2)
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ)
  const θ = Math.atan2(y, x)

  return (((θ * 180) / Math.PI) + 360) % 360
}

/**
 * 格式化距离为人类可读的字符串
 * @param meters 距离（米）
 * @returns 格式化的距离字符串
 */
export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)}m`
  } else if (meters < 10000) {
    return `${(meters / 1000).toFixed(1)}km`
  } else {
    return `${Math.round(meters / 1000)}km`
  }
}

/**
 * 获取方向的中文名称
 * @param bearing 方位角（度）
 * @returns 方向名称
 */
export function getDirectionName(bearing: number): string {
  const directions = ['北', '东北', '东', '东南', '南', '西南', '西', '西北']
  const index = Math.round(bearing / 45) % 8
  return directions[index]
}
