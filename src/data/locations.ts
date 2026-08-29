import type { Location } from '../types/game'

export const locations: Location[] = [
  [1, '白塔外围·旧工业带', '灰尘覆盖的旧机械仍在运转'],
  [2, '费沙旧城区', '层叠街巷中的残响'],
  [3, '边境补给线·赤沙关', '风沙与物资线交错'],
  [4, '东部废弃研究所', '封存实验区'],
  [5, '联邦灰墙战区', '失去边界的前线'],
  [6, '帝国永夜冻原', '长夜冻结感官'],
  [7, '雾港·镜潮航道', '潮汐倒映错误记忆'],
  [8, '初次共鸣遗址', '一切的回声起点'],
  [9, '费沙围城', '封锁圈逐步收紧'],
  [10, '无人区·镜海', '终点与起点重合'],
].map(([id, name, subtitle]) => ({ id: Number(id), name: String(name), subtitle: String(subtitle), unlocked: Number(id) === 1 }))
