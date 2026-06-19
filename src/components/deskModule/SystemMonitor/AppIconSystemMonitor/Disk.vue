<script setup lang="ts">
import GenericProgress from '../components/GenericProgress/index.vue'
import { correctionNumberByCardStyle } from './common'
import type { PanelPanelConfigStyleEnum } from '@/enums'
import { bytesToSize } from '@/utils/cmn'
import { getDiskStateByPath } from '@/api/system/systemMonitor'
import { usePollingData } from '@/hooks/usePollingData'

interface Prop {
  cardTypeStyle: PanelPanelConfigStyleEnum
  refreshInterval: number
  textColor: string
  progressColor: string
  progressRailColor: string
  path: string
}

const props = defineProps<Prop>()
const diskState = usePollingData<SystemMonitor.DiskInfo>(
  () => getDiskStateByPath<SystemMonitor.DiskInfo>(props.path),
  props.refreshInterval,
)
</script>

<template>
  <GenericProgress
    :progress-color="progressColor"
    :progress-rail-color="progressRailColor"
    :progress-height="5"
    :percentage="correctionNumberByCardStyle(diskState?.usedPercent || 0, cardTypeStyle)"
    :card-type-style="cardTypeStyle"
    :info-card-right-text="`${bytesToSize(diskState?.used || 0)}/${bytesToSize(diskState?.free || 0)}`"
    :info-card-left-text="diskState?.mountpoint"
    :text-color="textColor"
  />
</template>
