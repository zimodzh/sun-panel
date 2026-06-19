<script setup lang="ts">
import GenericProgress from '../components/GenericProgress/index.vue'
import { correctionNumberByCardStyle } from './common'
import { getMemonyState } from '@/api/system/systemMonitor'
import type { PanelPanelConfigStyleEnum } from '@/enums'
import { bytesToSize } from '@/utils/cmn'
import { usePollingData } from '@/hooks/usePollingData'

interface Prop {
  cardTypeStyle: PanelPanelConfigStyleEnum
  refreshInterval: number
  textColor: string
  progressColor: string
  progressRailColor: string
}

const props = defineProps<Prop>()
const memoryState = usePollingData<SystemMonitor.MemoryInfo>(
  () => getMemonyState<SystemMonitor.MemoryInfo>(),
  props.refreshInterval,
)
</script>

<template>
  <GenericProgress
    :progress-color="progressColor"
    :progress-rail-color="progressRailColor"
    :progress-height="5"
    :percentage="correctionNumberByCardStyle(memoryState?.usedPercent || 0, cardTypeStyle)"
    :card-type-style="cardTypeStyle"
    :info-card-right-text="`${bytesToSize(memoryState?.used || 0)}/${bytesToSize((memoryState?.total || 0) - (memoryState?.used || 0) || 0)}`"
    info-card-left-text="RAM"
    :text-color="textColor"
  />
</template>
