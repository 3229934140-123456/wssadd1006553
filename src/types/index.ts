export interface Patient {
  id: string
  name: string
  gender: '男' | '女'
  age: number
  phone?: string
  idCard?: string
  address?: string
  createdAt: string
}

export type ExamType = '全景片' | '根尖片' | 'CBCT局部扫描' | '头颅侧位片' | '咬翼片'

export interface ToothPosition {
  id: string
  label: string
  quadrant?: number
}

export type ImpactionType = '垂直阻生' | '水平阻生' | '近中阻生' | '远中阻生' | '倒置阻生'

export type BoneResorptionDegree = '无吸收' | '轻度吸收' | '中度吸收' | '重度吸收'

export type RootShadowType = '无阴影' | '根尖周阴影' | '根尖周低密度影' | '根尖肉芽肿' | '根尖囊肿'

export interface FindingItem {
  id: string
  label: string
  category: string
  description?: string
}

export interface SelectedFinding {
  findingId: string
  toothPositions?: string[]
  severity?: string
  notes?: string
}

export interface ReportFinding {
  impaction?: {
    teeth: string[]
    type: ImpactionType
    description: string
  }
  rootShadow?: {
    teeth: string[]
    type: RootShadowType
    description: string
  }
  boneResorption?: {
    teeth: string[]
    degree: BoneResorptionDegree
    description: string
  }
  caries?: {
    teeth: string[]
    description: string
  }
  periodontitis?: {
    teeth: string[]
    description: string
  }
  other?: string
}

export type ReportStatus = 'draft' | 'pending_doctor' | 'confirmed'

export interface Report {
  id: string
  patientId: string
  patientName: string
  patientGender: string
  patientAge: number
  examType: ExamType
  toothPositions: string[]
  findings: SelectedFinding[]
  technicianNotes: string
  highlighted: boolean
  doctorDiagnosis?: string
  doctorSuggestions?: string
  doctorName?: string
  status: ReportStatus
  technicianName?: string
  createdAt: string
  updatedAt?: string
  confirmedAt?: string
}

export interface ClinicInfo {
  name: string
  address: string
  phone: string
  doctorName: string
}
