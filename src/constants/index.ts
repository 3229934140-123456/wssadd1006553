import type { ExamType, FindingItem } from '../types'

export const EXAM_TYPES: ExamType[] = ['全景片', '根尖片', 'CBCT局部扫描', '头颅侧位片', '咬翼片']

export const TOOTH_POSITIONS = [
  { id: '18', label: '18 右上第三磨牙', quadrant: 1 },
  { id: '17', label: '17 右上第二磨牙', quadrant: 1 },
  { id: '16', label: '16 右上第一磨牙', quadrant: 1 },
  { id: '15', label: '15 右上第二前磨牙', quadrant: 1 },
  { id: '14', label: '14 右上第一前磨牙', quadrant: 1 },
  { id: '13', label: '13 右上尖牙', quadrant: 1 },
  { id: '12', label: '12 右上侧切牙', quadrant: 1 },
  { id: '11', label: '11 右上中切牙', quadrant: 1 },
  { id: '21', label: '21 左上中切牙', quadrant: 2 },
  { id: '22', label: '22 左上侧切牙', quadrant: 2 },
  { id: '23', label: '23 左上尖牙', quadrant: 2 },
  { id: '24', label: '24 左上第一前磨牙', quadrant: 2 },
  { id: '25', label: '25 左上第二前磨牙', quadrant: 2 },
  { id: '26', label: '26 左上第一磨牙', quadrant: 2 },
  { id: '27', label: '27 左上第二磨牙', quadrant: 2 },
  { id: '28', label: '28 左上第三磨牙', quadrant: 2 },
  { id: '38', label: '38 左下第三磨牙', quadrant: 3 },
  { id: '37', label: '37 左下第二磨牙', quadrant: 3 },
  { id: '36', label: '36 左下第一磨牙', quadrant: 3 },
  { id: '35', label: '35 左下第二前磨牙', quadrant: 3 },
  { id: '34', label: '34 左下第一前磨牙', quadrant: 3 },
  { id: '33', label: '33 左下尖牙', quadrant: 3 },
  { id: '32', label: '32 左下侧切牙', quadrant: 3 },
  { id: '31', label: '31 左下中切牙', quadrant: 3 },
  { id: '41', label: '41 右下中切牙', quadrant: 4 },
  { id: '42', label: '42 右下侧切牙', quadrant: 4 },
  { id: '43', label: '43 右下尖牙', quadrant: 4 },
  { id: '44', label: '44 右下第一前磨牙', quadrant: 4 },
  { id: '45', label: '45 右下第二前磨牙', quadrant: 4 },
  { id: '46', label: '46 右下第一磨牙', quadrant: 4 },
  { id: '47', label: '47 右下第二磨牙', quadrant: 4 },
  { id: '48', label: '48 右下第三磨牙', quadrant: 4 }
]

export const FINDING_ITEMS: FindingItem[] = [
  { id: 'impaction', label: '阻生齿', category: '牙齿形态', description: '智齿或其他牙齿阻生' },
  { id: 'root_shadow', label: '根尖阴影', category: '根尖病变', description: '根尖周低密度影' },
  { id: 'bone_resorption', label: '牙槽骨吸收', category: '牙周病变', description: '牙槽骨高度降低' },
  { id: 'caries', label: '龋齿', category: '牙齿病变', description: '牙体硬组织破坏' },
  { id: 'periodontitis', label: '牙周炎', category: '牙周病变', description: '牙周组织炎症' },
  { id: 'cyst', label: '颌骨囊肿', category: '颌骨病变', description: '颌骨内囊性病变' },
  { id: 'tumor', label: '肿瘤性病变', category: '颌骨病变', description: '可疑肿瘤性病变' },
  { id: 'fracture', label: '骨折', category: '外伤', description: '颌骨或牙齿骨折' },
  { id: 'impacted_tooth', label: '埋伏牙', category: '牙齿形态', description: '牙齿未正常萌出' },
  { id: 'supernumerary', label: '多生牙', category: '牙齿形态', description: '额外牙齿' },
  { id: 'root_resorption', label: '牙根吸收', category: '牙根病变', description: '牙根外吸收或内吸收' },
  { id: 'pulp_calcification', label: '牙髓钙化', category: '牙髓病变', description: '牙髓腔钙化' },
  { id: 'sinusitis', label: '上颌窦炎', category: '鼻窦病变', description: '上颌窦黏膜增厚' },
  { id: 'tmj_disorder', label: '颞下颌关节紊乱', category: '关节病变', description: 'TMJ结构异常' }
]

export const IMPACTION_TYPES = ['垂直阻生', '水平阻生', '近中阻生', '远中阻生', '倒置阻生'] as const

export const BONE_RESORPTION_DEGREES = ['无吸收', '轻度吸收', '中度吸收', '重度吸收'] as const

export const ROOT_SHADOW_TYPES = ['无阴影', '根尖周阴影', '根尖周低密度影', '根尖肉芽肿', '根尖囊肿'] as const

export const CARIES_TYPES = ['浅龋', '中龋', '深龋', '继发龋'] as const

export const generateReportDraft = (
  examType: string,
  toothPositions: string[],
  findings: any[],
  toothLabels: Map<string, string>
): string => {
  const lines: string[] = []

  lines.push(`【检查类型】${examType}`)
  lines.push('')

  if (toothPositions.length > 0) {
    const teeth = toothPositions.map(id => toothLabels.get(id) || id).join('、')
    lines.push(`【检查牙位】${teeth}`)
    lines.push('')
  }

  lines.push('【影像所见】')

  if (findings.length === 0) {
    lines.push('未见明显异常。')
  } else {
    findings.forEach((finding: any) => {
      const findingItem = FINDING_ITEMS.find(f => f.id === finding.findingId)
      if (!findingItem) return

      const teethStr = finding.toothPositions && finding.toothPositions.length > 0
        ? finding.toothPositions.map((id: string) => toothLabels.get(id) || id).join('、')
        : ''

      let desc = ''
      switch (finding.findingId) {
        case 'impaction':
          desc = `${teethStr}可见${finding.severity || '阻生'}，牙冠朝向${finding.notes || ''}。`
          break
        case 'root_shadow':
          desc = `${teethStr}根尖区可见${finding.severity || '低密度阴影'}，边界${finding.notes || '尚清晰'}。`
          break
        case 'bone_resorption':
          desc = `${teethStr}牙槽骨呈${finding.severity || '中度'}吸收，吸收方式为${finding.notes || '水平型'}。`
          break
        case 'caries':
          desc = `${teethStr}可见${finding.severity || '中'}龋坏，龋坏深度${finding.notes || '达牙本质层'}。`
          break
        case 'periodontitis':
          desc = `${teethStr}牙周膜间隙增宽，牙槽骨${finding.severity || '中度'}吸收，符合牙周炎表现。`
          break
        case 'cyst':
          desc = `${teethStr}区域可见囊性低密度影，边界${finding.notes || '清晰'}，大小约${finding.severity || '待测量'}。`
          break
        case 'tumor':
          desc = `${teethStr}区域可见占位性病变，性质${finding.notes || '待进一步检查'}。`
          break
        case 'fracture':
          desc = `${teethStr}可见骨折线，骨折端${finding.notes || '无明显移位'}。`
          break
        case 'impacted_tooth':
          desc = `${teethStr}为埋伏牙，位于${finding.notes || '牙槽骨内'}。`
          break
        case 'supernumerary':
          desc = `${teethStr}区域可见多生牙，形态${finding.notes || '呈锥形'}。`
          break
        case 'root_resorption':
          desc = `${teethStr}牙根可见${finding.severity || '轻度'}吸收。`
          break
        case 'pulp_calcification':
          desc = `${teethStr}牙髓腔内可见钙化影，髓腔${finding.notes || '缩小'}。`
          break
        case 'sinusitis':
          desc = `${finding.notes || '同侧'}上颌窦黏膜增厚，窦腔密度增高，符合鼻窦炎表现。`
          break
        case 'tmj_disorder':
          desc = `颞下颌关节${finding.notes || '结构紊乱'}，关节间隙${finding.severity || '不对称'}。`
          break
        default:
          desc = `${findingItem.label}：${finding.notes || ''}`
      }
      lines.push(desc)
    })
  }

  lines.push('')
  lines.push('【初步印象】')
  lines.push('请医生结合临床进一步诊断。')

  return lines.join('\n')
}
