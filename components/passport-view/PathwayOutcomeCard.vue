<template>
  <div class="pwo-card" :class="`pwo-card--${status.toLowerCase()}`">
    <div class="pwo-header">
      <span class="pwo-title">What happens next</span>
      <span class="pwo-pill" :class="`pwo-pill--${(effectiveSeverity || status).toLowerCase()}`">{{ pillLabel }}</span>
    </div>

    <p class="pwo-explanation">{{ outcomeExplanation }}</p>

    <div v-if="showHandover && pathway.stopPoint" class="pwo-handover">
      <h4 class="pwo-handover-title">Options a conveyancer may recommend</h4>
      <p class="pwo-handover-text">{{ pathway.stopPoint }}</p>
    </div>

    <p class="pwo-disclaimer">UMU gives information, not legal advice.</p>

    <button type="button" class="pwo-continue-btn" @click="$emit('continue')">Continue</button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ResolutionPathway } from '~/composables/usePathways'

const props = defineProps<{
  pathway: ResolutionPathway
  status: 'RESOLVED' | 'CHECK' | 'FLAG' | 'ESCALATE'
}>()

defineEmits<{ (e: 'continue'): void }>()

const PILL_LABELS: Record<string, string> = {
  RESOLVED: 'Resolved',
  CHECK: 'Check before you sell',
  FLAG: 'For a conveyancer',
  ESCALATE: 'Needs a conveyancer',
}

// Two pathways (P09 irregular boundary, P39 replacement glazing) use their
// own fine-grained outcome codes instead of the 4 generic ones above (see
// the backend's pathway-outcome-codes.ts, which this mirrors) - without a
// mapping for those, the card fell back to showing the raw backend code
// ("date_unknown") as the pill label with no explanation at all (client bug
// report, 2026-12-09).
const CODE_SEVERITY: Record<string, keyof typeof PILL_LABELS> = {
  ordinary: 'RESOLVED',
  moved_explained: 'RESOLVED',
  check: 'CHECK',
  conflict: 'CHECK',
  mismatch: 'FLAG',
  historic: 'CHECK',
  historic_mismatch: 'FLAG',
  dispute: 'ESCALATE',
  dispute_mismatch: 'ESCALATE',
  no_work: 'RESOLVED',
  date_unknown: 'CHECK',
  before: 'RESOLVED',
  record_added: 'RESOLVED',
  record_held: 'CHECK',
  searching: 'CHECK',
  check_record: 'CHECK',
  missing_record: 'FLAG',
}

const CODE_EXPLANATION: Record<string, string> = {
  ordinary: "An unusual outline can be part of the property's layout. You say the plan appears to match and nobody has questioned it. No issue is identified from these answers.",
  moved_explained: 'You say a fence or feature moved, but the plan appears to match and there is no dispute. Note what moved, when, and any agreement or older photo that explains it.',
  check: 'You have not established a mismatch or a current dispute. Check the uncertain point and keep a short note. Most title plans show general boundaries rather than an exact legal line.',
  conflict: 'You said the land looks different from the plan, but also that it appears to match. Check those two answers. The difference may be just the shape or the level of detail on the plan.',
  mismatch: 'A visual difference is a reason to check the records, not proof that you do not own the land. Identify the precise area so the right explanation or next step can be found.',
  historic: 'You say the disagreement was resolved in writing and no current plan mismatch is reported. Keep what was agreed, its date and any supporting plan. The history may still need explaining to a future buyer.',
  historic_mismatch: 'Keep the written resolution, and separately identify the land that still appears different from the plan. Resolving a disagreement does not automatically resolve a title question.',
  dispute: 'Record what each person says, when the disagreement began, and what has already been discussed. Preserve the evidence before choosing a route. Do not move a fence or send a formal notice on the basis of this guidance.',
  dispute_mismatch: "Keep this as one boundary case with two concerns: the disagreement and the area that appears different from the plan. Record each person's position and mark the precise area in the evidence.",
  no_work: 'No replacement glazing is reported. This flow does not create a missing-certificate warning.',
  date_unknown: 'Find the work date before deciding which record is relevant. You can save the uncertainty without declaring a defect.',
  before: 'The post-April-2002 replacement-glazing record prompt does not apply to this reported date. Separate listed-building, lease, safety or other work concerns still stand.',
  record_added: 'The relevant compliance record is attached. The missing-paperwork action is answered, subject to checking scope and relevance; no potential-problem message is generated solely for this glazing record.',
  record_held: 'Add the relevant record when ready. Having it but not yet uploading it is an upload task, not a reported compliance problem.',
  searching: 'You are still looking for the record. Start with installation and scheme records; this alone does not establish unapproved work.',
  check_record: 'Check whether the paper is a compliance record, an installation invoice or a warranty. They answer different questions.',
  missing_record: "Replacement glazing from 1 April 2002 is reported and you confirm that no relevant record can be found. A future buyer may ask how the work's approval/compliance position is supported. Start resolving this one point now.",
}

const effectiveSeverity = computed(
  () => (PILL_LABELS[props.status] ? props.status : CODE_SEVERITY[props.status]) as typeof props.status | undefined,
)
const pillLabel = computed(() => {
  if (effectiveSeverity.value) return PILL_LABELS[effectiveSeverity.value]
  // Unrecognised code - better a readable guess than the raw backend string.
  return props.status.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase())
})
const showHandover = computed(() => effectiveSeverity.value === 'FLAG' || effectiveSeverity.value === 'ESCALATE')

const outcomeExplanation = computed(() => {
  if (CODE_EXPLANATION[props.status]) return CODE_EXPLANATION[props.status]
  switch (props.status) {
    case 'RESOLVED':
      return `Nothing further to address for "${props.pathway.name}" - your evidence is saved in your passport.`
    case 'CHECK':
      return `This is known and documented, or there's still a homeowner step to finish for "${props.pathway.name}".`
    case 'FLAG':
      return `You've done everything you can yourself for "${props.pathway.name}" - this is now ready for a conveyancer to review.`
    case 'ESCALATE':
      return `"${props.pathway.name}" needs a legal judgement before selling. Please speak to a conveyancer.`
    default:
      return `Here's what happens next for "${props.pathway.name}".`
  }
})
</script>

<style scoped>
.pwo-card {
  margin-top: 16px;
  padding: 20px;
  background: #fff;
  border: 1px solid #e6e4de;
  border-radius: 16px;
}
.pwo-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.pwo-title {
  font-size: 15px;
  font-weight: 800;
  color: #231d45;
}
.pwo-pill {
  font-size: 12px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 20px;
}
.pwo-pill--resolved {
  background: #e6f6ee;
  color: #137a4b;
}
.pwo-pill--check,
.pwo-pill--flag {
  background: #fff4e0;
  color: #a15c00;
}
.pwo-pill--escalate {
  background: #fdecec;
  color: #d93025;
}
.pwo-explanation {
  font-size: 14px;
  color: #4a4b52;
  line-height: 1.5;
  margin: 0 0 14px;
}
.pwo-handover {
  padding: 12px 14px;
  background: #f7f6f3;
  border-radius: 10px;
  margin-bottom: 14px;
}
.pwo-handover-title {
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #6b7089;
  margin: 0 0 6px;
}
.pwo-handover-text {
  font-size: 13px;
  color: #4a4b52;
  line-height: 1.5;
  margin: 0;
}
.pwo-disclaimer {
  font-size: 11.5px;
  color: #9a9a9a;
  margin: 0 0 14px;
}
.pwo-continue-btn {
  padding: 10px 20px;
  background: #00a19a;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
}
</style>
