export interface Mountain {
  id: number
  name: string
  subtitle: string
  latitude: number      // 纬度
  longitude: number     // 经度
  officialAltitude: number  // 海拔（米）
  difficulty: number    // 难度等级 1-5
  image: string
  temp?: number        // 温度
  wind?: number        // 风速
}

export interface UserLocation {
  latitude: number
  longitude: number
  altitude: number
  accuracy: number
}

export interface MountainWithDistance extends Mountain {
  distance: number     // 距离（米）
  bearing: number      // 方位角（度）
}

export interface MountainPosition extends MountainWithDistance {
  x: number           // 屏幕 X 坐标
  y: number           // 屏幕 Y 坐标
}
