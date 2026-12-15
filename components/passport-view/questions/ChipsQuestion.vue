<template>
  <div class="chips-question">
    <template v-if="!hideQuestionDisplay">
      <p v-if="titleText" class="question-title">
        {{ titleText }}
        <span v-if="showQuestionCursor" class="typing-cursor">|</span>
      </p>
      <p v-if="descriptionText" class="question-description">
        {{ descriptionText }}
        <span v-if="showDescriptionCursor" class="typing-cursor">|</span>
      </p>
    </template>

    <div class="chips-wrap">
      <button
        v-for="opt in question.options"
        :key="opt.value"
        :class="['chip', { selected: isSelected(opt.value), 'chip-locked': isLockedTenure }]"
        :disabled="isLockedTenure"
        @click="toggle(opt.value)"
        type="button"
      >
        {{ opt.label }}
      </button>
    </div>

    <!-- Locked-tenure disclaimer + correction entry point (Ownership Profile's
         "What is the type of the ownership?" only - see isOwnershipTypeQuestion).
         The backend now resolves this automatically (Land Registry, then
         self-declare) and locks it so it isn't accidentally overwritten -
         this is the escape hatch for when that resolution was wrong. -->
    <div v-if="isLockedTenure" class="chips-lock-note">
      <span class="chips-lock-text">{{ lockDisclaimerText }}</span>
      <button type="button" class="chips-correct-link" @click="openCorrection">
        This isn't right? Correct it
      </button>
    </div>

    <!-- Step 1: pick the correct tenure -->
    <div v-if="showCorrectionPicker" class="chips-correction-panel">
      <div class="chips-correction-label">Select the correct tenure</div>
      <select v-model="correctionValue" class="chips-correction-select" :disabled="previewLoading">
        <option value="" disabled>Select…</option>
        <option v-for="t in TENURE_OPTIONS" :key="t" :value="t">{{ t }}</option>
      </select>
      <p v-if="correctionError" class="chips-correction-error">{{ correctionError }}</p>
      <div class="chips-correction-actions">
        <button type="button" class="chips-correction-btn chips-correction-btn--ghost" @click="closeCorrection">
          Cancel
        </button>
        <button
          type="button"
          class="chips-correction-btn chips-correction-btn--brand"
          :disabled="!correctionValue || previewLoading"
          @click="runPreview"
        >
          {{ previewLoading ? 'Checking…' : 'Continue' }}
        </button>
      </div>
    </div>

    <!-- Step 2: confirm, having seen the section-level impact -->
    <div v-if="showConfirmDialog" class="chips-correction-overlay">
      <div class="chips-correction-dialog">
        <div class="chips-correction-dialog-title">Confirm tenure change</div>
        <p class="chips-correction-dialog-body">
          Change tenure to <strong>{{ correctionValue }}</strong>?
        </p>
        <p v-if="previewResult?.willAddSection" class="chips-correction-dialog-note">
          This will add a new <strong>Leasehold</strong> section to your passport.
        </p>
        <p v-else-if="previewResult?.willRemoveSection" class="chips-correction-dialog-note">
          This will remove the <strong>Leasehold</strong> section from your passport.
        </p>
        <p v-if="correctionError" class="chips-correction-error">{{ correctionError }}</p>
        <div class="chips-correction-actions">
          <button type="button" class="chips-correction-btn chips-correction-btn--ghost" :disabled="confirmLoading" @click="showConfirmDialog = false">
            Cancel
          </button>
          <button type="button" class="chips-correction-btn chips-correction-btn--brand" :disabled="confirmLoading" @click="runConfirm">
            {{ confirmLoading ? 'Saving…' : 'Confirm change' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { isOwnershipTypeQuestion } from '~/utils/questionBranching'
import { usePassportApi } from '~/composables/usePassportApi'
import { TENURE_OPTIONS } from '~/utils/tenureOptions'

const props = defineProps({
  question: { type: Object, required: true },
  answer: { type: Array, default: () => [] },
  displayedQuestion: { type: String, default: '' },
  showQuestionCursor: { type: Boolean, default: false },
  displayedDescription: { type: String, default: '' },
  showDescriptionCursor: { type: Boolean, default: false },
  hideQuestionDisplay: { type: Boolean, default: false },
})
const emit = defineEmits(['update', 'corrected'])

const titleText = computed(
  () =>
    props.displayedQuestion ||
    props.question.title ||
    props.question.question ||
    '',
)

const descriptionText = computed(
  () => props.displayedDescription || props.question.description || '',
)

const isSelected = (value) =>
  Array.isArray(props.answer) ? props.answer.includes(value) : false

const toggle = (value) => {
  if (props.question.singleSelect) {
    const already = Array.isArray(props.answer) && props.answer.includes(value)
    emit('update', already ? [] : [value])
    return
  }
  const arr = Array.isArray(props.answer) ? [...props.answer] : []
  const idx = arr.indexOf(value)
  if (idx > -1) arr.splice(idx, 1)
  else arr.push(value)
  emit('update', arr)
}

// ── Locked-tenure correction (backend contract: GET /tasks/:id/questions
// now returns prefillSource/prefillSourceDate/locked on every question;
// only the Ownership Profile tenure question is ever locked). ───────────
const isLockedTenure = computed(
  () => !!props.question?.locked && isOwnershipTypeQuestion(props.question),
)

const PREFILL_SOURCE_LABELS = {
  LAND_REGISTRY_PPD: 'HM Land Registry',
  OS_PLACES: 'Ordnance Survey',
  EPC_REGISTER: 'the EPC register',
  SELF_DECLARE: 'you, on claim',
  OWNER_CORRECTED: 'your own correction',
}

const lockDisclaimerText = computed(() => {
  const source = props.question?.prefillSource
  const label = PREFILL_SOURCE_LABELS[source] || 'our records'
  const dateStr = formatPrefillDate(props.question?.prefillSourceDate)
  if (source === 'SELF_DECLARE') {
    return dateStr ? `You told us this on claim · ${dateStr}` : 'You told us this on claim'
  }
  return dateStr ? `From ${label} · resolved ${dateStr}` : `From ${label}`
})

function formatPrefillDate(value) {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

const showCorrectionPicker = ref(false)
const showConfirmDialog = ref(false)
const correctionValue = ref('')
const previewLoading = ref(false)
const confirmLoading = ref(false)
const previewResult = ref(null)
const correctionError = ref('')

function openCorrection() {
  correctionValue.value = ''
  correctionError.value = ''
  previewResult.value = null
  showCorrectionPicker.value = true
}
function closeCorrection() {
  showCorrectionPicker.value = false
  correctionError.value = ''
}

async function runPreview() {
  if (!correctionValue.value || !props.question?.id) return
  previewLoading.value = true
  correctionError.value = ''
  try {
    const { previewTenureCorrection } = usePassportApi()
    previewResult.value = await previewTenureCorrection(props.question.id, correctionValue.value)
    showCorrectionPicker.value = false
    showConfirmDialog.value = true
  } catch (e) {
    correctionError.value =
      e?.data?.message || e?.message || 'Could not check this change. Please try again.'
  } finally {
    previewLoading.value = false
  }
}

async function runConfirm() {
  if (!correctionValue.value || !props.question?.id) return
  confirmLoading.value = true
  correctionError.value = ''
  try {
    const { confirmTenureCorrection } = usePassportApi()
    const result = await confirmTenureCorrection(props.question.id, correctionValue.value)
    showConfirmDialog.value = false
    showCorrectionPicker.value = false
    emit('corrected', result)
  } catch (e) {
    correctionError.value =
      e?.data?.message || e?.message || 'Could not save this change. Please try again.'
  } finally {
    confirmLoading.value = false
  }
}
</script>

<style scoped>
.chips-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}
.chip {
  padding: 9px 15px;
  border-radius: 999px;
  border: 1px solid rgba(0, 161, 154, 0.2);
  background: rgba(0, 161, 154, 0.08);
  font-size: 13px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  color: #00a19a;
  transition: background 0.16s, border-color 0.16s, color 0.16s,
    transform 0.12s;
}

.chip:hover {
  background: rgba(0, 161, 154, 0.14);
  border-color: rgba(0, 161, 154, 0.34);
}

.chip:active {
  transform: scale(0.97);
}

.chip.selected {
  background: #00a19a;
  color: white;
  border-color: #00a19a;
  box-shadow: 0 8px 18px -8px rgba(0, 161, 154, 0.5);
}
.chip-locked {
  cursor: default;
}
.chip-locked:not(.selected) {
  opacity: 0.45;
}
.chip:disabled {
  cursor: default;
}

/* ── Locked disclaimer + correction entry point ──────────────────── */
.chips-lock-note {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
  font-size: 12.5px;
  color: #6b6783;
}
.chips-correct-link {
  background: transparent;
  border: none;
  padding: 0;
  color: #00a19a;
  font-weight: 700;
  font-size: 12.5px;
  cursor: pointer;
  font-family: inherit;
  text-decoration: underline;
}
.chips-correct-link:hover {
  color: #00857f;
}

/* ── Step 1: tenure picker ───────────────────────────────────────── */
.chips-correction-panel {
  margin-top: 14px;
  padding: 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
}
.chips-correction-label {
  font-size: 11px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 8px;
}
.chips-correction-select {
  width: 100%;
  padding: 10px 12px;
  border: 1.5px solid #00a19a;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  color: #231d45;
  background: #fff;
}
.chips-correction-select:disabled {
  opacity: 0.6;
}
.chips-correction-error {
  color: #b91c1c;
  font-size: 12.5px;
  margin: 10px 0 0;
}
.chips-correction-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 12px;
}
.chips-correction-btn {
  padding: 9px 16px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  border: 1.5px solid transparent;
}
.chips-correction-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.chips-correction-btn--ghost {
  background: #fff;
  color: #231d45;
  border-color: #e2e8f0;
}
.chips-correction-btn--brand {
  background: #00a19a;
  color: #fff;
}

/* ── Step 2: confirmation dialog ─────────────────────────────────── */
.chips-correction-overlay {
  position: fixed;
  inset: 0;
  background: rgba(35, 29, 69, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 16px;
}
.chips-correction-dialog {
  background: #fff;
  border-radius: 18px;
  padding: 22px;
  max-width: 380px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(35, 29, 69, 0.3);
}
.chips-correction-dialog-title {
  font-size: 17px;
  font-weight: 800;
  color: #231d45;
  margin-bottom: 10px;
}
.chips-correction-dialog-body {
  font-size: 13.5px;
  color: #475569;
  margin: 0 0 8px;
}
.chips-correction-dialog-note {
  font-size: 13px;
  color: #00857f;
  background: rgba(0, 161, 154, 0.08);
  border: 1px solid rgba(0, 161, 154, 0.2);
  border-radius: 10px;
  padding: 10px 12px;
  margin: 0;
}
.question-title {
  font-size: 24px;
  font-weight: 800;
  color: #231d45;
  margin: 0 0 10px 0;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.question-description {
  font-size: 15px;
  font-weight: 500;
  color: #8b8799;
  margin: 0 0 20px 0;
  line-height: 1.55;
}
</style>


