import type { Patient, Report, SelectedFinding } from '../types'

export const samplePatients: Patient[] = [
  {
    id: 'p001',
    name: '张伟',
    gender: '男',
    age: 35,
    phone: '13800138001',
    idCard: '110101199001011234',
    address: '北京市朝阳区建国路88号',
    createdAt: '2025-01-15T09:30:00.000Z'
  },
  {
    id: 'p002',
    name: '李娜',
    gender: '女',
    age: 28,
    phone: '13900139002',
    idCard: '110102199505155678',
    address: '北京市海淀区中关村大街1号',
    createdAt: '2025-01-16T10:15:00.000Z'
  },
  {
    id: 'p003',
    name: '王建国',
    gender: '男',
    age: 45,
    phone: '13700137003',
    idCard: '110103197903209012',
    address: '北京市西城区金融街15号',
    createdAt: '2025-01-17T14:00:00.000Z'
  },
  {
    id: 'p004',
    name: '陈美玲',
    gender: '女',
    age: 52,
    phone: '13600136004',
    idCard: '110104197208083456',
    address: '北京市东城区东长安街10号',
    createdAt: '2025-01-18T11:20:00.000Z'
  }
]

const findings1: SelectedFinding[] = [
  {
    findingId: 'impaction',
    toothPositions: ['48'],
    severity: '近中阻生',
    notes: '牙冠顶抵第二磨牙远中'
  },
  {
    findingId: 'caries',
    toothPositions: ['26', '36'],
    severity: '中龋',
    notes: '咬合面龋坏'
  }
]

const findings2: SelectedFinding[] = [
  {
    findingId: 'bone_resorption',
    toothPositions: ['31', '32', '41', '42'],
    severity: '中度吸收',
    notes: '水平型吸收'
  },
  {
    findingId: 'periodontitis',
    toothPositions: ['31', '32', '41', '42'],
    severity: '中度',
    notes: '牙周袋深度约5-6mm'
  }
]

const findings3: SelectedFinding[] = [
  {
    findingId: 'root_shadow',
    toothPositions: ['21'],
    severity: '根尖囊肿',
    notes: '边界清晰，可见硬化缘'
  }
]

export const sampleReports: Report[] = [
  {
    id: 'r001',
    patientId: 'p001',
    patientName: '张伟',
    patientGender: '男',
    patientAge: 35,
    examType: '全景片',
    toothPositions: ['48', '26', '36'],
    findings: findings1,
    technicianNotes: '患者张口受限，影像略有模糊，请医生结合临床判断。',
    highlighted: true,
    technicianName: '刘技师',
    status: 'pending_doctor',
    createdAt: '2025-06-19T09:00:00.000Z',
    updatedAt: '2025-06-19T09:00:00.000Z'
  },
  {
    id: 'r002',
    patientId: 'p002',
    patientName: '李娜',
    patientGender: '女',
    patientAge: 28,
    examType: '根尖片',
    toothPositions: ['31', '32', '41', '42'],
    findings: findings2,
    technicianNotes: '',
    highlighted: false,
    technicianName: '王技师',
    status: 'confirmed',
    doctorDiagnosis: '慢性牙周炎（中度）',
    doctorSuggestions: '建议进行牙周基础治疗，包括洁治、刮治和根面平整。术后定期复查，注意口腔卫生维护。',
    doctorName: '张医生',
    createdAt: '2025-06-18T14:30:00.000Z',
    updatedAt: '2025-06-18T16:00:00.000Z',
    confirmedAt: '2025-06-18T16:00:00.000Z'
  },
  {
    id: 'r003',
    patientId: 'p003',
    patientName: '王建国',
    patientGender: '男',
    patientAge: 45,
    examType: 'CBCT局部扫描',
    toothPositions: ['21'],
    findings: findings3,
    technicianNotes: 'CBCT显示21根尖区低密度影，范围约8mm×6mm，建议进一步检查。',
    highlighted: true,
    technicianName: '刘技师',
    status: 'pending_doctor',
    createdAt: '2025-06-19T10:45:00.000Z',
    updatedAt: '2025-06-19T10:45:00.000Z'
  },
  {
    id: 'r004',
    patientId: 'p004',
    patientName: '陈美玲',
    patientGender: '女',
    patientAge: 52,
    examType: '全景片',
    toothPositions: [],
    findings: [],
    technicianNotes: '全口检查，未见明显异常',
    highlighted: false,
    technicianName: '王技师',
    status: 'confirmed',
    doctorDiagnosis: '全口牙列未见明显异常',
    doctorSuggestions: '建议每半年进行一次口腔检查和洁治，保持良好的口腔卫生习惯。',
    doctorName: '李医生',
    createdAt: '2025-06-17T15:00:00.000Z',
    updatedAt: '2025-06-17T15:30:00.000Z',
    confirmedAt: '2025-06-17T15:30:00.000Z'
  }
]

export const sampleClinicInfo = {
  name: '康美口腔诊所',
  address: '北京市朝阳区健康路88号',
  phone: '010-88888888',
  doctorName: '张医生'
}
