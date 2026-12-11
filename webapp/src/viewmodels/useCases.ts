import { ref, computed } from 'vue'
import { cases, caseStats } from '@/data/cases'
import { caseEnOverlays } from '@/i18n/content'
import type { VulnerabilityCase, CaseStats, Severity } from '@/models/Case'

export function useCases() {
  const allCases = ref<VulnerabilityCase[]>(cases)
  const stats = ref<CaseStats>(caseStats)
  const searchQuery = ref('')
  const severityFilter = ref<Severity | 'all'>('all')

  const filteredCases = computed(() => {
    const q = searchQuery.value.trim().toLowerCase()
    return allCases.value.filter((c) => {
      const en = caseEnOverlays[c.id]
      const matchesSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.target.toLowerCase().includes(q) ||
        (c.cnvdId?.toLowerCase().includes(q) ?? false) ||
        (c.framework?.toLowerCase().includes(q) ?? false) ||
        c.tags.some((t) => t.label.toLowerCase().includes(q)) ||
        (en?.title.toLowerCase().includes(q) ?? false) ||
        (en?.description.toLowerCase().includes(q) ?? false) ||
        (en?.country.toLowerCase().includes(q) ?? false)
      const matchesSeverity = severityFilter.value === 'all' || c.severity === severityFilter.value
      return matchesSearch && matchesSeverity
    })
  })

  const getCaseById = (id: string): VulnerabilityCase | undefined => {
    return allCases.value.find((c) => c.id === id)
  }

  const severityLabel = (severity: Severity): string => {
    const labels: Record<Severity, string> = {
      critical: '严重',
      high: '高危',
      medium: '中危',
      low: '低危'
    }
    return labels[severity]
  }

  return {
    allCases,
    stats,
    searchQuery,
    severityFilter,
    filteredCases,
    getCaseById,
    severityLabel
  }
}
