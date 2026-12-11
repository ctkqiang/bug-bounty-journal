export interface Incident {
  id: string
  title: string
  date: string
  description: string
  originalUrl: string
  imageAsset?: string
  technicalDetails?: { label: string; value: string }[]
  dnsQuery?: string
  securityAnalysis?: string
  phases?: IncidentPhase[]
  preventionGuide?: string[]
  summary?: string
  tags: string[]
}

export interface IncidentPhase {
  phase: string
  color: string
  description: string
  dialogues?: { speaker: string; text: string; isAttacker: boolean }[]
  listItems?: string[]
  images?: { src: string; caption?: string; note?: string }[] | string[]
}
