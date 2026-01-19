import type { Mountain } from '@/types'

/**
 * 中国著名山峰数据库
 * 坐标使用 GCJ-02（火星坐标系）
 */
export const MOUNTAINS: Mountain[] = [
  {
    id: 1,
    name: '四姑娘山 (幺妹峰)',
    subtitle: '蜀山之后',
    latitude: 31.0681,
    longitude: 102.9043,
    officialAltitude: 6250,
    difficulty: 4,
    image: '/static/images/siguniang.jpg',
    temp: -12,
    wind: 14
  },
  {
    id: 2,
    name: '梅里雪山',
    subtitle: '旷世秘境',
    latitude: 28.3897,
    longitude: 98.7467,
    officialAltitude: 6740,
    difficulty: 5,
    image: '/static/images/meili.jpg',
    temp: -18,
    wind: 22
  },
  {
    id: 3,
    name: '珠穆朗玛峰',
    subtitle: '世界之巅',
    latitude: 27.9881,
    longitude: 86.9250,
    officialAltitude: 8848,
    difficulty: 5,
    image: '/static/images/siguniang.jpg', // Fallback
    temp: -35,
    wind: 45
  },
  {
    id: 4,
    name: '贡嘎山',
    subtitle: '蜀山之王',
    latitude: 29.6000,
    longitude: 101.8833,
    officialAltitude: 7556,
    difficulty: 5,
    image: '/static/images/meili.jpg', // Fallback
    temp: -20,
    wind: 28
  },
  {
    id: 5,
    name: '南迦巴瓦峰',
    subtitle: '云中天堂',
    latitude: 29.6280,
    longitude: 94.9617,
    officialAltitude: 7782,
    difficulty: 5,
    image: '/static/images/siguniang.jpg', // Fallback
    temp: -22,
    wind: 32
  },
  {
    id: 6,
    name: '玉龙雪山',
    subtitle: '冰川之魂',
    latitude: 27.1194,
    longitude: 100.1806,
    officialAltitude: 5596,
    difficulty: 3,
    image: '/static/images/meili.jpg', // Fallback
    temp: -8,
    wind: 15
  },
  {
    id: 7,
    name: '哈巴雪山',
    subtitle: '虎跳明珠',
    latitude: 27.4000,
    longitude: 100.1333,
    officialAltitude: 5396,
    difficulty: 3,
    image: '/static/images/siguniang.jpg', // Fallback
    temp: -10,
    wind: 18
  },
  {
    id: 8,
    name: '雀儿山',
    subtitle: '川西群山之首',
    latitude: 32.0833,
    longitude: 99.0833,
    officialAltitude: 6168,
    difficulty: 4,
    image: '/static/images/meili.jpg', // Fallback
    temp: -15,
    wind: 25
  }
]
