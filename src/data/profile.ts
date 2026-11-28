// 内容逐字取自项目根目录 profile.md，不在此处补写

export type Profile = {
  name: string
  role: string
  focus: string
}

export type TimelineEntry = {
  period: string
  title: string
  detail: string
}

export type Project = {
  name: string
  description?: string
}

export const profile: Profile = {
  name: 'Ronnie',
  role: 'slam 感知算法工程师',
  focus: '视觉语言导航 3d Gaussian',
}

export const education: TimelineEntry[] = [
  {
    period: '2020-2023',
    title: '武汉理工大学',
    detail: '电子信息硕士：slam定位与建图方向',
  },
  {
    period: '2015-2019',
    title: '郑州轻工业大学',
    detail: '自动化',
  },
]

export const work: TimelineEntry[] = [
  {
    period: '2023.06-2026.04',
    title: 'aa',
    detail: 'slam/感知算法工程师',
  },
]

export const projects: Project[] = [
  {
    name: 'vln',
  },
]
