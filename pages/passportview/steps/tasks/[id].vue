<template>
  <div v-if="!showSectionComplete" class="tk-root">

    <!-- ── Web nav ──────────────────────────────────────────────────── -->
    <header class="hsw-nav">
      <div class="hsw-shell hsw-nav-inner">
        <button class="hsw-brand" type="button" @click="navigateTo('/claim')">
          <img src="/op-icons/umu-mark.png" alt="" class="hsw-brand-logo" />
          <span>umovingu</span>
        </button>
        <div class="hsw-actions">
          <button class="hsw-back" type="button" @click="navigateTo(backToStepsUrl)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to section
          </button>
          <PassportNavButton />
          <ProfileMenu />
        </div>
      </div>
    </header>

    <div class="tk-split">

      <!-- ── Left dark sidebar ─────────────────────────────────────── -->
      <aside class="tk-side">
        <span class="side-badge">
          <span class="dot"></span>
          {{ currentStep?.title || '' }}
        </span>

        <div class="side-icon">
          <OPIcon
            v-if="currentStep?.icon"
            :name="currentStep.icon"
            class="w-[48px] h-[48px]"
          />
        </div>

        <h1 class="side-title">{{ currentStep?.title || '' }}</h1>
        <p class="side-sub">{{ toSentenceCase(currentTask?.title) }}</p>

        <div class="side-divider"></div>

        <div class="side-progress" data-tour="q-progress">
          <div class="side-ring" :style="{ '--p': taskProgress }">
            <span>{{ totalQuestions - remainingQuestions }}/{{ totalQuestions }}</span>
          </div>
          <div class="side-progress-text">
            <small>Task Progress</small>
            <strong>
              {{ remainingQuestions }}
              {{ remainingQuestions === 1 ? 'question' : 'questions' }} remaining
            </strong>
            <span>~{{ estimatedMinutesLeft }} min left</span>
          </div>
        </div>

      </aside>

      <!-- ── Right content ─────────────────────────────────────────── -->
      <main class="tk-main">
        <div class="tk-content">
          <!-- Help + Property Photos moved here from the left rail (client
               feedback, 2026-10-06: on a narrower window the rail could
               crowd the question itself down past the fold - matches
               mobile-webapp, where this sits at the top of the question
               column, not in a separate side panel). -->
          <div class="side-actions" data-tour="q-help-video">
            <button class="side-btn ghost" @click="openHelp">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              Help
            </button>
          </div>

          <!-- Property photos upload — only for "What we love about our home?" task -->
          <div
            v-if="currentTask?.key === 'give_your_home_a_story'"
            class="property-photos-section"
          >
            <h3 class="property-photos-title">Property Photos</h3>
            <p class="property-photos-sub">
              Upload photos of your property (outside, rooms, garden), or a PDF such as a
              floor plan or brochure. Photos will appear in your listing.
            </p>
            <p class="property-photos-hint">{{ UPLOAD_HINT_IMAGES_AND_PDF }}</p>

            <div v-if="propertyImages.length > 0" class="property-photos-grid">
              <div
                v-for="(img, index) in propertyImages"
                :key="img"
                class="property-photo-item"
              >
                <a
                  v-if="isPropertyFileTile(img)"
                  :href="img"
                  target="_blank"
                  rel="noopener"
                  class="property-file-tile"
                  :title="`Open ${uploadFileName(img)}`"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="property-file-icon">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <span class="property-file-kind">{{ isPdfUpload(img) ? 'PDF' : 'File' }}</span>
                  <span class="property-file-name">{{ uploadFileName(img) }}</span>
                  <span class="property-file-open">Open ↗</span>
                </a>
                <img
                  v-else
                  :src="img"
                  :alt="`Photo ${index + 1}`"
                  class="property-photo-thumb"
                  @error="onPropertyPhotoError(img)"
                />
                <button
                  class="property-photo-delete"
                  @click="removePropertyImage(index)"
                  title="Remove"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <line x1="18" y1="6" x2="6" y2="18" stroke="white" stroke-width="2.5" stroke-linecap="round" />
                    <line x1="6" y1="6" x2="18" y2="18" stroke="white" stroke-width="2.5" stroke-linecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            <div class="property-photos-actions">
              <label class="add-photos-btn" :class="{ disabled: uploadingImages }">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
                </svg>
                {{ uploadingImages ? 'Uploading...' : 'Add Photos or PDF' }}
                <input
                  type="file"
                  :accept="UPLOAD_ACCEPT_IMAGES_AND_PDF"
                  multiple
                  class="hidden-file-input"
                  :disabled="uploadingImages"
                  @change="handlePropertyImageUpload"
                />
              </label>
            </div>
            <ul v-if="propertyUploadErrors.length" class="property-photos-errors" role="alert">
              <li v-for="(msg, i) in propertyUploadErrors" :key="i">{{ msg }}</li>
            </ul>
          </div>

          <!-- The section's Notes task isn't a real, counted question (see
               numberedSectionQuestions) - it has its own full-screen drawer
               with its own open/close affordance, so the "Question N of M"
               header/progress chrome above it is redundant and, worse, used
               to show the wrong "Question 1" it was explicitly excluded
               from (client bug report, 2026-10-08). -->
          <template v-if="currentQuestionType !== 'note'">
          <span class="eyebrow">This section</span>

          <div class="q-head" data-tour="q-nav">
            <div class="q-head-left">
              <h2 class="q-head-title">Question {{ questionNumber }}</h2>
              <div class="q-head-sub">
                {{ questionNumber }} of {{ sectionQuestionCount }} in this section
              </div>
            </div>
            <div class="q-nav">
              <button
                v-if="currentQuestionIndex !== 0"
                class="q-nav-btn ghost-muted"
                @click="goToPreviousQuestion"
              >
                ← Previous
              </button>
              <button
                v-if="currentQuestionIndex < totalQuestions - 1"
                class="q-nav-btn"
                @click="skipQuestion"
              >
                Skip →
              </button>
            </div>
          </div>

          <div v-if="totalQuestions > 0" class="q-segments" aria-hidden="true">
            <span
              v-for="(q, i) in numberedSectionQuestions"
              :key="q.id"
              class="q-seg"
              :class="{
                skipped: !currentQuestions.includes(q),
                done: i + 1 < questionNumber,
                current: i + 1 === questionNumber,
              }"
            />
          </div>
          <div v-if="totalQuestions > 0" class="q-seg-labels">
            <span>Question {{ questionNumber }} of {{ sectionQuestionCount }}</span>
            <span>{{ remainingQuestions }} remaining</span>
          </div>
          </template>

          <!-- "What is this?" tip, as in the app. Suppressed for question types
               whose own component already renders an inner "What is this?"
               (see TYPES_WITH_INNER_TIP), otherwise the same help text shows
               twice. Text, address, chips, multi-text, multi-field and
               collaborators questions have no inner tip, so this is theirs. -->
          <div v-if="showOuterTip" class="qtip">
            <div class="qtip-ic">
              <img src="/op-icons/homescore/lightbulb.png" alt="" />
            </div>
            <div class="qtip-body">
              <strong>What is this?</strong>
              <p>{{ tipBody }}</p>
              <button
                v-if="serviceOrderItemId"
                type="button"
                class="qtip-order-btn"
                @click="navigateToServiceOrderForTask"
              >
                Ask UmovingU to arrange this instead
              </button>
            </div>
          </div>

          <div class="question-section">
            <div v-if="currentQuestion" class="question-content">
              <div
                v-if="showOptions"
                class="answer-section answer-section--visible"
              >
                <div
                  v-if="
                    currentQuestionType !== 'multipart' ||
                    currentQuestion?.repeatable
                  "
                  class="question-card"
                >
                  <component
                    :key="currentQuestion?.id"
                    :is="getQuestionComponent"
                    :question="currentQuestion"
                    :answer="currentQuestion.answer"
                    :display="
                      currentQuestion.display || currentQuestion.type?.toLowerCase()
                    "
                    :passport-id="route.query.propertyId || ''"
                    :property-facts="propertyFacts"
                    :displayed-question="displayedQuestion"
                    :show-question-cursor="showQuestionCursor"
                    :displayed-description="displayedDescription"
                    :show-description-cursor="showDescriptionCursor"
                    :displayed-help="displayedHelp"
                    :show-help-cursor="showHelpCursor"
                    :show-order-cta="!!serviceOrderItemId"
                    @update="updateAnswer"
                    @part-ready-to-advance="onPartReadyToAdvance"
                    @order-cta="navigateToServiceOrderForTask"
                    @corrected="onTenureCorrected"
                  />
                </div>
                <component
                  v-else
                  :key="currentQuestion?.id"
                  :is="getQuestionComponent"
                  :question="currentQuestion"
                  :answer="currentQuestion.answer"
                  :display="
                    currentQuestion.display || currentQuestion.type?.toLowerCase()
                  "
                  :passport-id="route.query.propertyId || ''"
                  :property-facts="propertyFacts"
                  :displayed-question="displayedQuestion"
                  :show-question-cursor="showQuestionCursor"
                  :displayed-description="displayedDescription"
                  :show-description-cursor="showDescriptionCursor"
                  :displayed-help="displayedHelp"
                  :show-help-cursor="showHelpCursor"
                  :show-order-cta="!!serviceOrderItemId"
                  @update="updateAnswer"
                  @part-ready-to-advance="onPartReadyToAdvance"
                  @order-cta="navigateToServiceOrderForTask"
                  @corrected="onTenureCorrected"
                />

                <div v-if="hasAdditionalInfo" class="question-card">
                  <TextUploadQuestion
                    :question="{
                      description:
                        'Please provide additional supporting information',
                      uploadInstruction: currentQuestion.uploadInstruction,
                      instructionText: currentQuestion.instructionText,
                      placeholder: currentQuestion.placeholder,
                    }"
                    :answer="additionalInfoAnswer"
                    :display="additionalInfoDisplay"
                    @update="updateAdditionalInfo"
                  />
                </div>

                <!-- Resolution pathway (client handoff, 2026-09-29): opened
                     inline below the question when the just-saved answer
                     matched a known trigger. Most questions aren't mapped to
                     pathway content yet, so this stays empty for now.
                     Matches the source prototype's own flow: every answered
                     step stays on screen (not collapsed away) and stays
                     editable - picking a different answer on an earlier one
                     supersedes whatever came after it, exactly like the
                     prototype's cascading resets. New steps append below,
                     they don't replace what's already shown. -->
                <TransitionGroup v-if="activePathway" name="pw-step" tag="div" class="pw-flow">
                  <PathwayStepCard
                    v-for="(visible, i) in pathwayVisibleSteps"
                    :key="`${visible.stepId}:${pathwayAttempt}`"
                    :passport-id="String(route.query.propertyId || '')"
                    :pathway="activePathway.pathway"
                    :current-step-id="visible.stepId"
                    :step-position="i"
                    :total-steps="pathwayVisibleSteps.length"
                    :selected-label="visible.answerLabel"
                    :answered-evidence-file-urls="visible.evidenceFileUrls"
                    :answered-notes="visible.notes"
                    @answer="onPathwayAnswer"
                    @defer="onPathwayDefer"
                  />
                  <PathwayOutcomeCard
                    v-if="activePathway.journey.status !== 'IN_PROGRESS'"
                    key="outcome"
                    :pathway="activePathway.pathway"
                    :status="activePathway.journey.status"
                    @continue="onPathwayContinue"
                  />
                </TransitionGroup>
              </div>
            </div>
          </div>

          <button
            v-if="!activePathway"
            class="submit-btn"
            data-tour="q-save"
            @click="saveAnswer"
            :disabled="!isAnswerValid || isSaving"
            :class="{ 'submit-btn--saving': isSaving }"
          >
            <span v-if="isSaving" class="submit-btn-spinner" />
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
            {{ isSaving ? 'Saving…' : 'Save and go to next question' }}
          </button>
          <p v-if="saveError" class="submit-error" role="alert">
            {{ saveError }}
          </p>
          <p v-if="!isAnswerValid && submitHint" class="submit-hint">
            {{ submitHint }}
          </p>
        </div>
      </main>

    </div>


  </div>

  <div v-if="showSectionComplete">
    <SectionCompleteCelebration
      v-model="showSectionComplete"
      :section-bonus-points="sectionBonusPoints"
      :total-points-before="totalPointsBefore"
      :total-points-after="totalPointsAfter"
      @continue="handleContinue"
    />
  </div>

  <OnboardingTour
    ref="questionTourRef"
    :steps="questionTourSteps"
    storage-key="umu_tour_question_v1"
  />

  <HelpDrawer
    :show="showHelp"
    :content="activeHelpContent"
    mode="seller"
    @close="showHelp = false"
  />

  <ArrangeServiceModal
    :show="showArrangeServiceModal"
    :passport-id="String(route.query.propertyId || '')"
    :section="currentStep?.key || ''"
    :item-id="serviceOrderItemId || ''"
    :item-label="serviceOrderItemId ? SERVICE_ORDER_ITEM_LABELS[serviceOrderItemId] : ''"
    :property-address="propertyFacts?.addressLine1 || ''"
    :postcode="propertyFacts?.postcode || ''"
    @close="showArrangeServiceModal = false"
  />

</template>

<script setup>
definePageMeta({ title: 'Passport Questions' })
import { usePassportRuntime } from '~/composables/usePassportRuntime'
import ArrangeServiceModal from '~/components/passport-view/ArrangeServiceModal.vue'
import {
  UPLOAD_ACCEPT_IMAGES_AND_PDF,
  UPLOAD_HINT_IMAGES_AND_PDF,
  UPLOAD_MAX_MB,
  validateUploadFile,
  withInferredType,
  isPdfUpload,
  uploadFileName,
} from '~/utils/uploadRules'
import SectionCompleteCelebration from '~/components/passport-view/SectionCompleteCelebration.vue'
import RadioQuestion from '~/components/passport-view/questions/RadioQuestion.vue'
import TextUploadQuestion from '~/components/passport-view/questions/TextUploadQuestion.vue'
import CheckboxQuestion from '~/components/passport-view/questions/CheckboxQuestion.vue'
import ChipsQuestion from '~/components/passport-view/questions/ChipsQuestion.vue'
import NoteQuestion from '~/components/passport-view/questions/NoteQuestion.vue'
import DateQuestion from '~/components/passport-view/questions/DateQuestion.vue'
import ScaleQuestion from '~/components/passport-view/questions/ScaleQuestion.vue'
import MultipartQuestion from '~/components/passport-view/questions/MultipartQuestion.vue'
import RepeatableItemQuestion from '~/components/passport-view/questions/RepeatableItemQuestion.vue'
import MultiTextInputQuestion from '@/components/passport-view/questions/MultiTextInputQuestion.vue'
import MultiFieldFormQuestion from '@/components/passport-view/questions/MultiFieldFormQuestion.vue'
import BoundaryResponsibilityQuestion from '~/components/passport-view/questions/BoundaryResponsibilityQuestion.vue'
import OPIcon from '~/components/ui/OPIcon.vue'
import HelpDrawer from '~/components/passport-view/HelpDrawer.vue'
import ProfileMenu from '~/components/core/ProfileMenu.vue'
import OnboardingTour from '~/components/ui/OnboardingTour.vue'
import { toSentenceCase } from '~/utils/titleCase'
import {
  normalizeUploadUrl,
  normalizeUploadUrls,
  toStoredUploadPath,
} from '~/utils/normalizeUploadUrl'
import PassportNavButton from '~/components/core/PassportNavButton.vue'
import PathwayStepCard from '~/components/passport-view/PathwayStepCard.vue'
import PathwayOutcomeCard from '~/components/passport-view/PathwayOutcomeCard.vue'
import { usePathways } from '~/composables/usePathways'

const route = useRoute()
const router = useRouter()

const {
  currentStep,
  currentTask,
  currentQuestions,
  currentQuestionIndex,
  currentQuestion,
  allSectionQuestions,
  setCurrentStep,
  setCurrentTask,
  loadPassport,
  loadQuestions,
  loadSectionQuestions,
  goToQuestion,
  saveAnswer: apiSaveAnswer,
  completeTask,
  moveToNextQuestion,
  moveToPreviousQuestion,
} = usePassportRuntime()

const showSectionComplete = ref(false)
const sectionBonusPoints = ref(0)
const totalPointsBefore = ref(0)
const totalPointsAfter = ref(0)
const isSaving = ref(false)

// A failed save used to be logged to the console only - the button went back
// to "Save" and nothing else happened, so the question just looked stuck.
const saveError = ref('')
function saveErrorMessage(err) {
  const status = err?.response?.status ?? err?.statusCode
  if (status === 401) return 'Your session has expired. Please sign in again.'
  const msg = err?.data?.message
  const text = Array.isArray(msg) ? msg.join(', ') : msg
  if (typeof text === 'string' && text.trim()) return `Couldn't save: ${text}`
  return "Couldn't save your answer. Please check your connection and try again."
}

// Resolution pathway opened by the last-saved answer, if any (client
// handoff, 2026-09-29). null for the overwhelming majority of questions,
// which aren't mapped to pathway content yet — see usePathways.ts.
const { getGuidanceAndPathway, advanceJourney, deferJourney } = usePathways()
const activePathway = ref(null) // { pathway, journey } | null
let pendingFinishAfterSaveQuestionId = null

// The full pathway flow rendered as one continuous, always-visible list —
// every already-answered step, in order, plus the live unanswered one at
// the end (only while the journey is still IN_PROGRESS). Matches the source
// prototype: nothing collapses or disappears as you progress, and every
// entry stays clickable (see PathwayStepCard) so an earlier answer can be
// changed, which supersedes whatever was answered after it.
const pathwayVisibleSteps = computed(() => {
  if (!activePathway.value) return []
  const { journey } = activePathway.value
  const steps = journey.stepAnswers.map((a) => ({
    stepId: a.stepId,
    answerLabel: a.answerLabel,
    evidenceFileUrls: a.evidenceFileUrls,
    notes: a.notes ?? '',
  }))
  if (journey.status === 'IN_PROGRESS') {
    steps.push({ stepId: journey.currentStepId, answerLabel: '', evidenceFileUrls: [], notes: '' })
  }
  return steps
})

// Bumped when advancing a pathway step fails, and folded into the step
// card's :key below - on failure activePathway never changes (so neither
// the key's stepId nor the card's selectedLabel prop would otherwise
// change), and PathwayStepCard's busy flag was set the moment the option
// was clicked, before the request failed - without this every button on
// that step would stay disabled forever after one failed save.
const pathwayAttempt = ref(0)

async function onPathwayAnswer(payload) {
  if (!activePathway.value) return
  const passportId = String(route.query.propertyId || '')
  try {
    const journey = await advanceJourney(
      passportId,
      activePathway.value.journey.id,
      payload.stepId,
      payload.answerLabel,
      payload.evidenceFileUrls,
      payload.notes,
    )
    activePathway.value = { pathway: activePathway.value.pathway, journey }
    if (journey.status !== 'IN_PROGRESS') {
      // Reached an outcome — PathwayOutcomeCard now shows; the passport
      // flow itself resumes when the homeowner taps "Continue" there.
    }
  } catch (err) {
    console.error('Failed to advance pathway:', err)
    pathwayAttempt.value++
  }
}

async function onPathwayDefer() {
  if (!activePathway.value) return
  const passportId = String(route.query.propertyId || '')
  try {
    await deferJourney(passportId, activePathway.value.journey.id)
  } catch (err) {
    console.error('Failed to defer pathway:', err)
  } finally {
    // "I'll do this later" doesn't block the rest of the passport — the
    // journey stays CHECK and resumable, but this question is done with.
    await continueAfterPathway()
  }
}

async function onPathwayContinue() {
  await continueAfterPathway()
}

// Restore an already-open (or already-resolved) pathway when navigating
// back to a question that has one, e.g. after a reload, Previous/Skip, or
// simply revisiting the section later — checkPathwayThenFinish() only ever
// runs right after a fresh save, so without this a journey that was opened
// earlier becomes invisible the moment you leave the question, even though
// it's still sitting IN_PROGRESS server-side.
watch(
  currentQuestion,
  async (q) => {
    activePathway.value = null
    saveError.value = ''
    if (!q?.id || !q?.answer) return
    try {
      const { journey, pathway } = await getGuidanceAndPathway(q.id, '')
      if (journey && pathway) activePathway.value = { pathway, journey }
    } catch (err) {
      console.error('Pathway restore failed (non-blocking):', err)
    }
  },
  { immediate: true },
)

async function continueAfterPathway() {
  activePathway.value = null
  const questionId = pendingFinishAfterSaveQuestionId
  pendingFinishAfterSaveQuestionId = null
  if (questionId) await finishAfterSave(questionId)
}

// Shared by every save path (the explicit Save button and every auto-save
// type below) so a resolution pathway can open from ANY question type, not
// just the ones with an explicit Save click - RADIO in particular is the
// type most pathway triggers map to. Replaces a bare `await
// finishAfterSave(questionId)` right after a successful apiSaveAnswer.
async function checkPathwayThenFinish(questionId, answerValueForGuidance) {
  try {
    const value =
      typeof answerValueForGuidance === 'string'
        ? answerValueForGuidance
        : JSON.stringify(answerValueForGuidance)
    // The answer is already saved by now - this lookup only decides whether a
    // pathway opens. Capped so a slow reply can't hold "Saving…" up forever.
    const { journey, pathway } = await Promise.race([
      getGuidanceAndPathway(questionId, value),
      sleep(8000).then(() => {
        throw new Error('Pathway lookup timed out')
      }),
    ])
    if (journey && pathway) {
      activePathway.value = { pathway, journey }
      pendingFinishAfterSaveQuestionId = questionId
      return
    }
  } catch (err) {
    console.error('Pathway guidance lookup failed (non-blocking):', err)
  }
  await finishAfterSave(questionId)
}

// Running points balance shown on the per-question points card, plus the
// transient "Answer Saved" state it flashes into after each save. Live
// from page load, updated optimistically on every answer.
const runningBalance = ref(0)
const justSaved = ref(false)
const lastSavedPoints = ref(0)
const balanceBeforeSave = ref(0)
const pointsCardEl = ref(null)
let justSavedTimeout = null

// The points card sits above the question, which on long forms (multipart,
// repeatable items) can be well below the fold — without this, saving while
// scrolled down silently advances and the "Saved" animation plays entirely
// off-screen.
function scrollToPointsCard() {
  const el = pointsCardEl.value?.$el
  if (!el || typeof el.scrollIntoView !== 'function') return
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

function recordPointsEarned(pointsAwarded) {
  // 0 means the backend's idempotency guard fired (question already
  // answered before) — nothing new was earned, so don't flash "Saved".
  if (!pointsAwarded) return
  balanceBeforeSave.value = runningBalance.value
  runningBalance.value += pointsAwarded
  lastSavedPoints.value = pointsAwarded
  justSaved.value = true
  scrollToPointsCard()
  if (justSavedTimeout) clearTimeout(justSavedTimeout)
  // Long enough to read the SAVED! state and watch the balance count-up
  // (1600ms, see QuestionPointsCard's startCountUp) finish with a beat to
  // spare, rather than reverting to the next question mid-animation.
  justSavedTimeout = setTimeout(() => {
    justSaved.value = false
  }, 3200)
}

// What we already hold for this passport's property - address, UPRN, title
// number, type (OS Places / EPC / HM Land Registry enrichment) - passed down
// so the "address of the property" question confirms it instead of asking the
// owner to retype it. route.query.propertyId carries the PASSPORT id (see
// navigateToStep in pages/passportview/[id].vue). If the facts endpoint has
// nothing, the passport record's own address still fills the question.
const propertyFacts = ref(null)

async function loadPropertyFacts() {
  const id = route.query.propertyId
  const token =
    typeof window !== 'undefined' ? getToken() : null
  if (!id || !token) return
  const cfg = useRuntimeConfig()
  const headers = { Authorization: `Bearer ${token}` }
  try {
    const facts = await $fetch(
      `${cfg.public.apiBase}/passport/${id}/property-facts`,
      { headers },
    )
    if (facts && (facts.addressLine1 || facts.postcode)) {
      propertyFacts.value = facts
      return
    }
  } catch {
    /* fall through to the passport record */
  }
  try {
    const res = await $fetch(`${cfg.public.apiBase}/passport/${id}`, {
      headers,
    })
    propertyFacts.value = {
      addressLine1: res?.addressLine1,
      city: res?.city,
      postcode: res?.postcode,
    }
  } catch {
    /* non-critical - the question just shows "Address on file" */
  }
}

async function loadRunningBalance() {
  const token =
    typeof window !== 'undefined' ? getToken() : null
  if (!token) return
  try {
    const cfg = useRuntimeConfig()
    const res = await $fetch(`${cfg.public.apiBase}/rewards/balance`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    runningBalance.value = res?.balance ?? 0
  } catch {
    /* card just starts at 0 — non-critical */
  }
}

onBeforeUnmount(() => {
  if (justSavedTimeout) clearTimeout(justSavedTimeout)
})
const additionalInfoAnswer = ref(null)

const showHelp = ref(false)

// Use question-level content if available, fall back to step (section) level
const activeHelpContent = computed(
  () =>
    currentQuestion.value?.helpContent ??
    currentStep.value?.helpContent ??
    null,
)
const hasHelp = computed(() => !!activeHelpContent.value)

function openHelp() {
  showHelp.value = true
}

const stepId = route.query.stepId
const taskId = route.params.id

const backToStepsUrl = computed(() => {
  return `/passportview/steps/${stepId}?propertyId=${route.query.propertyId}`
})

const displayedQuestion = ref('')
const displayedDescription = ref('')
const displayedHelp = ref('')

const showQuestionCursor = ref(false)
const showDescriptionCursor = ref(false)
const showHelpCursor = ref(false)

const showOptions = ref(false)

// ── Property image upload (give_your_home_a_story task) ────────────────────
const { getPropertyImages, updatePropertyImages, uploadPropertyImage } =
  usePassportApi()
const uploadApiBase = String(useRuntimeConfig().public.apiBase ?? '')
const propertyImages = ref([])
const uploadingImages = ref(false)
const propertyUploadErrors = ref([])
// URLs to render as a file tile instead of an <img>: PDFs we uploaded this
// session (the backend may not keep a .pdf extension in the URL) plus any
// stored upload whose thumbnail failed to load - a tappable "Open" tile is
// more useful than a dead "Image unavailable" picture.
const propertyFileTiles = ref(new Set())

// What gets saved is the bare /uploads/<bucket>/<file> path - never the
// display URL (apiBase-prefixed, signed, expiring).
function toStoredPaths(urls) {
  return urls.map((u) => toStoredUploadPath(u, uploadApiBase))
}

function isPropertyFileTile(url) {
  return isPdfUpload(url) || propertyFileTiles.value.has(url)
}
function markPropertyFileTile(url) {
  const next = new Set(propertyFileTiles.value)
  next.add(url)
  propertyFileTiles.value = next
}

async function loadPropertyImages() {
  const passportId = route.query.propertyId
  if (!passportId) return
  try {
    const res = await getPropertyImages(passportId)
    // Heal legacy URLs pointing at localhost:3002 from an earlier
    // misconfigured backend deploy so old uploads still render.
    propertyImages.value = normalizeUploadUrls(res.images, uploadApiBase)
  } catch {
    // ignore — not critical
  }
}

async function handlePropertyImageUpload(event) {
  const files = Array.from(event.target.files ?? [])
  if (!files.length) return
  const passportId = route.query.propertyId
  if (!passportId) return

  const errors = []
  const valid = []
  for (const file of files) {
    const problem = validateUploadFile(file)
    if (problem) errors.push(problem)
    else valid.push(withInferredType(file))
  }
  propertyUploadErrors.value = errors
  event.target.value = ''
  if (!valid.length) return

  uploadingImages.value = true
  try {
    // allSettled: one bad file shouldn't throw away the ones that worked.
    const results = await Promise.allSettled(
      valid.map((file) => uploadPropertyImage(passportId, file)),
    )
    const added = []
    results.forEach((r, i) => {
      const file = valid[i]
      if (r.status === 'fulfilled' && r.value?.url) {
        const url = normalizeUploadUrl(r.value.url, uploadApiBase)
        if (file.type === 'application/pdf' || /pdf/i.test(r.value.mimeType ?? '')) {
          markPropertyFileTile(url)
        }
        added.push(url)
      } else {
        console.error('Failed to upload property file:', r.reason)
        errors.push(uploadFailureMessage(file, r.reason))
      }
    })
    if (added.length) {
      const newImages = [...propertyImages.value, ...added]
      propertyImages.value = newImages
      try {
        await updatePropertyImages(passportId, toStoredPaths(newImages))
      } catch (err) {
        console.error('Failed to save property images:', err)
        errors.push("Your files uploaded but we couldn't save them to your property. Please try again.")
      }
    }
  } finally {
    propertyUploadErrors.value = errors
    uploadingImages.value = false
  }
}

function uploadFailureMessage(file, err) {
  const status = err?.statusCode ?? err?.status ?? err?.response?.status
  const raw = err?.data?.message ?? err?.data?.error
  const serverMsg = Array.isArray(raw) ? raw.join(', ') : raw
  if (status === 413) {
    return `"${file.name}" is too large to upload. The limit is ${UPLOAD_MAX_MB} MB per file.`
  }
  if (status === 401) {
    return `"${file.name}" couldn't be uploaded because your session expired. Please refresh the page and try again.`
  }
  if (status === 403) {
    return `"${file.name}" couldn't be uploaded: you don't have permission to add files to this property.`
  }
  if (status === 502 || status === 503 || status === 504) {
    return `"${file.name}" couldn't be uploaded because our server didn't respond. Please try again in a moment (error ${status}).`
  }
  if (status) {
    // Show the backend's own reason (and code) rather than guessing - a
    // generic message here hid the real cause during client testing.
    return `"${file.name}" couldn't be uploaded${serverMsg ? `: ${serverMsg}` : ''} (error ${status}).`
  }
  return `"${file.name}" couldn't be uploaded. Please check your connection and try again.`
}

async function removePropertyImage(index) {
  const passportId = route.query.propertyId
  if (!passportId) return
  const updated = propertyImages.value.filter((_, i) => i !== index)
  propertyImages.value = updated
  try {
    await updatePropertyImages(passportId, toStoredPaths(updated))
  } catch (err) {
    console.error('Failed to update property images:', err)
  }
}
// A thumbnail that won't render (a PDF stored without a .pdf extension, or
// a format the browser can't preview) becomes a file tile with an "Open"
// link instead of a dead "Image unavailable" picture.
function onPropertyPhotoError(url) {
  markPropertyFileTile(url)
}
// ──────────────────────────────────────────────────────────────────────────

onMounted(async () => {
  loadPropertyFacts()

  if (!currentStep.value) {
    await loadPassport(route.query.propertyId)
  }

  setCurrentStep(stepId)
  setCurrentTask(taskId)
  // Load all questions from the entire section, starting at the clicked task
  await loadSectionQuestions(stepId, taskId)

  // Deep-linked to one question (?questionId=) — jump straight to it instead
  // of wherever loadSectionQuestions would otherwise land (first unanswered
  // in this task).
  if (route.query.questionId) {
    goToQuestion(String(route.query.questionId))
  }

  // Load property images for the home story task
  await loadPropertyImages()

  await loadRunningBalance()

  // Track this task as the user's last visited so the "Pick up where you
  // left off" CTA on the passport view routes them straight back here.
  recordLastVisited()
})

// After a tenure correction is confirmed (ChipsQuestion.vue's correction
// flow for the locked Ownership Profile question), the Leasehold section may
// have just been added or removed - this is rare and heavier than a normal
// answer save, so rather than patch local state we just reload the passport's
// section list and re-fetch this section's questions from scratch, same as
// the initial mount above.
async function onTenureCorrected() {
  await loadPassport(route.query.propertyId)
  setCurrentStep(stepId)
  setCurrentTask(taskId)
  await loadSectionQuestions(stepId, taskId)
}

async function recordLastVisited() {
  const passportId = route.query.propertyId
  if (!passportId || !taskId) return
  const token =
    typeof window !== 'undefined' ? getToken() : null
  if (!token) return
  const cfg = useRuntimeConfig()
  try {
    await $fetch(`${cfg.public.apiBase}/passport/${passportId}/last-visited`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: { taskId },
    })
  } catch {
    /* non-critical — silent */
  }
}

const runQuestionAnimation = (q) => {
  if (!q) return

  // Display all text immediately without animation
  displayedQuestion.value = q.question
  displayedDescription.value = q.description || ''
  displayedHelp.value = q.help || ''

  // Show options immediately
  showOptions.value = true
}

watch(
  () => currentQuestion.value,
  (q) => {
    if (!q) {
      additionalInfoAnswer.value = null
      return
    }

    // Multipart questions store their answer as an object keyed by partKey — skip additionalInfo extraction
    if (q.type === 'multipart') {
      additionalInfoAnswer.value = null
      runQuestionAnimation(q)
      return
    }

    // Hydrate additional info from saved combined answers before animation
    if (q.answer && typeof q.answer === 'object' && !Array.isArray(q.answer)) {
      if (q.answer.additionalInfo !== undefined) {
        additionalInfoAnswer.value = q.answer.additionalInfo
        q.answer = q.answer.mainAnswer
      } else if (q.answer.radioAnswer !== undefined) {
        additionalInfoAnswer.value = q.answer.uploadedFiles || null
        q.answer = q.answer.radioAnswer
      } else {
        additionalInfoAnswer.value = null
      }
    } else {
      additionalInfoAnswer.value = null
    }

    runQuestionAnimation(q)
  },
  { immediate: true },
)

// Fires POST /tasks/:taskId/complete the moment every question belonging to
// a task has been answered (checked against currentQuestions, which
// apiSaveAnswer mutates in place before this runs). This endpoint was
// previously never called at all — completeTask was imported but unused —
// which meant the backend's section-completion bonus could never fire,
// since that logic lives entirely inside completeTask(). Returns the API
// response (sectionCompleted / sectionBonusPoints / balanceAfterBonus) or
// null if this save didn't finish a task.
async function maybeCompleteTask(questionId) {
  const q = currentQuestions.value.find((q) => q.id === questionId)
  const completedTaskId = q?._taskId
  if (!completedTaskId) return null
  const taskQuestions = currentQuestions.value.filter(
    (q) => q._taskId === completedTaskId,
  )
  if (!taskQuestions.every((q) => q.completed)) return null
  try {
    const result = await completeTask(completedTaskId)
    // This website doesn't show the passport-stamp celebration (the app
    // keeps its own, separate implementation) - so unlike there, nothing
    // here needs to wait on or poll for a newly-earned stamp.
    return result
  } catch (err) {
    console.error('Error completing task:', err)
    return null
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function showSectionCompleteWithRealPoints(taskResult) {
  sectionBonusPoints.value = taskResult?.sectionBonusPoints ?? 0
  const after = taskResult?.balanceAfterBonus ?? runningBalance.value
  totalPointsAfter.value = after
  totalPointsBefore.value = Math.max(0, after - sectionBonusPoints.value)
  runningBalance.value = after
  // Let the last question's "SAVED!" card animation actually play before the
  // full-screen section-complete takeover replaces this page — otherwise the
  // celebration for the LAST question would never be seen.
  await sleep(1400)
  showSectionComplete.value = true
}

// Shared "what happens after a save resolves" — used by every save path
// (plain submit, RADIO/NOTE/multipart auto-save) once it has its
// pointsAwarded. Keeps task/section completion bookkeeping consistent
// regardless of which path triggered the save.
async function finishAfterSave(questionId) {
  const taskResult = await maybeCompleteTask(questionId)
  if (taskResult?.sectionCompleted) {
    await showSectionCompleteWithRealPoints(taskResult)
    return
  }
  const allCompleted = currentQuestions.value.every((q) => q.completed)
  if (allCompleted) {
    // Defensive fallback — every question answered but the backend didn't
    // report sectionCompleted (e.g. completeTask failed); still let the user
    // continue rather than getting stuck on this page.
    router.push(
      `/passportview/steps/${stepId}?propertyId=${route.query.propertyId}`,
    )
    return
  }
  const hasMoreQuestions = moveToNextQuestion()
  if (!hasMoreQuestions) {
    router.push(
      `/passportview/steps/${stepId}?propertyId=${route.query.propertyId}`,
    )
  }
}

const totalQuestions = computed(() => currentQuestions.value.length || 0)

// The section's own Notes task isn't a real question for the seller to
// answer - it's instructional text shown once before the actual questions
// start - so it shouldn't occupy "Question 1" and push every real question
// one number later (client feedback, 2026-10-06).
const numberedSectionQuestions = computed(() =>
  allSectionQuestions.value.filter((q) => q.type?.toLowerCase() !== 'note'),
)

// Questions keep their number within the whole section even when some are
// skipped for this passport (utils/questionBranching): a leaseholder goes
// from Question 8 to Question 10, never seeing a renumbered "Question 9".
const sectionQuestionCount = computed(
  () => numberedSectionQuestions.value.length || totalQuestions.value,
)
const questionNumber = computed(() => {
  const i = numberedSectionQuestions.value.indexOf(currentQuestion.value)
  return i >= 0 ? i + 1 : currentQuestionIndex.value + 1
})

const taskProgress = computed(() => {
  if (!currentTask.value || totalQuestions.value === 0) return 0
  const completed = currentQuestions.value.filter((q) => q.completed).length
  return Math.round((completed / totalQuestions.value) * 100)
})

const taskAnsweredCount = computed(
  () =>
    currentQuestions.value.filter((q) => q.answer != null && q.answer !== '')
      .length,
)
const estimatedMinutesLeft = computed(() => {
  const r = remainingQuestions.value || 0
  return Math.max(1, Math.round(r * 1.2))
})

// Pick a short body string out of whatever shape `helpContent` arrives in.
function extractTipBody(content) {
  if (!content) return ''
  if (typeof content === 'string') return content
  return (
    content.body ||
    content.description ||
    content.text ||
    content.summary ||
    (Array.isArray(content.sections) ? content.sections[0]?.body : '') ||
    ''
  )
}

// Resolve the tip body with fallbacks so "What is this?" always shows when
// any contextual help is available — question helpContent → step helpContent
// → question hint / description / placeholder.
const tipBody = computed(() => {
  const q = currentQuestion.value
  const s = currentStep.value
  return (
    extractTipBody(q?.helpContent) ||
    extractTipBody(s?.helpContent) ||
    q?.hint ||
    q?.description ||
    q?.subtitle ||
    q?.placeholder ||
    ''
  )
})

const SERVICE_ORDER_ITEM_BY_TASK_KEY = {
  home_survey_level1: 'l1',
  home_survey_level2: 'l2',
  home_survey_level3: 'l3',
  specialist_survey: 'special',
  property_valuation: 'val',
  flood_search: 'flood',
  drainage_water_search: 'water',
  mining_risk_search: 'mining',
  local_authority_search: 'local',
  environmental_search: 'env',
}
const SERVICE_ORDER_ITEM_LABELS = {
  l1: 'Home Survey - Level 1',
  l2: 'Home Survey - Level 2',
  l3: 'Home Survey - Level 3',
  special: 'a specialist survey',
  val: 'an independent valuation',
  flood: 'a flood search',
  water: 'a drainage & water search',
  mining: 'a mining risk search',
  local: 'a local authority search',
  env: 'an environmental search',
}
const serviceOrderItemId = computed(() => {
  const s = currentStep.value
  const t = currentTask.value
  if (!s || !t) return null
  if (s.key !== 'searches' && s.key !== 'surveys') return null
  return SERVICE_ORDER_ITEM_BY_TASK_KEY[t.key] ?? null
})

// Was a router.push to a full-page service-order flow — that page sits
// outside this app's restricted "flow" allowlist (see
// middleware/flow.global.ts) and bounced the user to /onboarding/member
// instead (client bug report, 2026-12-07). Opens the in-page
// ArrangeServiceModal instead, which never navigates away.
const showArrangeServiceModal = ref(false)
function navigateToServiceOrderForTask() {
  if (!serviceOrderItemId.value) return
  showArrangeServiceModal.value = true
}

const remainingQuestions = computed(() => {
  return currentQuestions.value.filter((q) => !q.completed).length
})

const normalizeQuestionType = (question) => {
  return (question?.type || '')
    .toString()
    .trim()
    .toLowerCase()
    .replace(/-/g, '_')
}

// Question types whose component renders its own "What is this?" inside the
// answer card - the outer tip is hidden for these so the copy never shows
// twice. These are the `q.type` values the API sends (see
// getQuestionComponent), not component names; a repeatable multipart is
// type 'multipart' with repeatable:true, so it is covered by 'multipart'.
const TYPES_WITH_INNER_TIP = new Set([
  'multipart',
  'radio',
  'single_choice',
  'checkbox',
  'multiple_choice',
  'date',
  'note',
  'scale',
  'boundary',
  'text',
  'upload',
])
const typeHasInnerTip = computed(() =>
  TYPES_WITH_INNER_TIP.has(currentQuestionType.value),
)

// The tip falls back to the question's description, which the answer card
// already prints right below it - skip it then rather than say it twice.
const showOuterTip = computed(() => {
  if (!tipBody.value || typeHasInnerTip.value) return false
  const desc = (currentQuestion.value?.description || '').trim()
  return tipBody.value.trim() !== desc
})

// Plain radio questions save the moment an option is picked (see
// updateAnswer's auto-save branch below). One with an additional-info box
// (write details / upload) waits for Save instead - saving on the pick
// would move on before that box, which only appears once an option is
// picked, could be filled in. The Save button itself is no longer hidden
// for the auto-save case either way (client bug report, 2026-10-06: with
// no button at all, a user had nothing to confirm the pick was received,
// especially if the auto-advance that follows it took a moment) -
// clicking it while already auto-saved is a harmless idempotent re-save.
const isAutoSaveType = computed(
  () =>
    currentQuestion.value?.type?.toLowerCase() === 'radio' &&
    !currentQuestion.value?.additionalInfoType,
)

// A top-level DATE question offers both date-requiring options ("Yes,
// select year" - hasDate: true, something still needs filling in) and
// plain options with nothing further to add ("No", "I'm not sure" -
// hasDate: false/absent). DateQuestion.vue emits a bare string for the
// latter and {value, date} for the former, so a bare-string answer means
// a non-date pick was made - autosave it the same way a RADIO question's
// non-revealing pick does, instead of leaving it waiting on an explicit
// Save click the user has no reason to expect (client bug report,
// 2026-12-10: Services drainage "last serviced"/"last emptied" dates).
const isAutoSaveDatePick = computed(
  () =>
    currentQuestion.value?.type?.toLowerCase() === 'date' &&
    typeof currentQuestion.value?.answer === 'string',
)

// Why Save is still disabled. A Notes question isn't answered by picking
// anything - it completes when its notes are opened and closed.
const submitHint = computed(() =>
  currentQuestionType.value === 'note'
    ? 'Tap the notes above to read them. Closing them saves and continues.'
    : 'Answer the question to continue',
)

// One-time walkthrough of the question screen, as in the app. Auto-runs once
// per browser (storage-key). The app's "Earn as you go" step is left out
// because this website doesn't show points.
const questionTourRef = ref(null)
const questionTourSteps = [
  {
    selector: '[data-tour="q-progress"]',
    title: 'Your progress',
    body: 'Each section is a set of short questions. This ring tracks how many you have answered and roughly how long is left.',
  },
  {
    selector: '[data-tour="q-help-video"]',
    title: 'Stuck on a question?',
    body: 'Help opens plain-English guidance for the question you are on.',
  },
  {
    selector: '[data-tour="q-nav"]',
    title: 'Move around',
    body: 'Use Previous and Skip to jump between questions. Skipped questions stay open, so you can always come back.',
  },
  {
    selector: '[data-tour="q-save"]',
    title: 'Save and continue',
    body: 'When your answer looks right, save it here and the next question loads automatically. Finish every question in a section to unlock the next one.',
  },
]

const currentQuestionType = computed(() =>
  normalizeQuestionType(currentQuestion.value),
)

const isAnswerValid = computed(() => {
  if (!currentQuestion.value) return false

  const answer = currentQuestion.value.answer
  const type = currentQuestionType.value
  const isRadioType = type === 'radio' || type === 'single_choice'
  const isCheckboxType = type === 'checkbox' || type === 'multiple_choice'

  if (type === 'text') {
    // TextUploadQuestion answers with a string (text), a file list (upload)
    // or { text, files } (both) - any typed text or uploaded file counts.
    if (typeof answer === 'string') return answer.trim().length > 0
    if (Array.isArray(answer)) return answer.length > 0
    if (answer && typeof answer === 'object') {
      return (
        String(answer.text || '').trim().length > 0 ||
        (Array.isArray(answer.files) && answer.files.length > 0)
      )
    }
    return false
  }

  if (isRadioType) {
    return answer !== '' && answer !== undefined && answer !== null
  }

  // Check if this is a boundary responsibility question
  if (type === 'boundary') {
    return answer && answer.left && answer.right && answer.rear && answer.front
  }

  if (isCheckboxType) {
    // When otherPlaceholder is set, CheckboxQuestion emits {values, otherText}
    if (
      answer &&
      typeof answer === 'object' &&
      !Array.isArray(answer) &&
      Array.isArray(answer.values)
    ) {
      return answer.values.length > 0
    }
    return Array.isArray(answer) && answer.length > 0
  }

  if (type === 'chips') {
    return Array.isArray(answer) && answer.length > 0
  }

  if (type === 'upload') {
    return Array.isArray(answer) && answer.length > 0
  }

  if (type === 'note') {
    const note = answer || {}
    const buyers = note.buyers || ''
    const sellers = note.sellers || ''
    return (
      (buyers && buyers.trim().length > 0) ||
      (sellers && sellers.trim().length > 0)
    )
  }

  if (type === 'date') {
    if (!answer) return false
    if (typeof answer === 'string') {
      return answer.trim().length > 0
    }
    if (typeof answer === 'object') {
      if (answer.date) return ('' + answer.date).trim().length > 0
      if (answer.value) return ('' + (answer.value || '')).trim().length > 0
      return Object.values(answer).some(
        (val) =>
          val !== undefined && val !== null && ('' + val).trim().length > 0,
      )
    }
    return false
  }

  if (type === 'scale') {
    return answer !== undefined && answer !== null && answer !== ''
  }

  if (type === 'multitextinput') {
    return Array.isArray(answer) && answer.length > 0
  }

  if (type === 'multifieldform') {
    // For repeatable: answer is array of objects
    if (currentQuestion.value.repeatable && Array.isArray(answer)) {
      return (
        answer.length > 0 &&
        answer.every((form) => {
          return Object.values(form || {}).some(
            (val) => val && ('' + val).trim().length > 0,
          )
        })
      )
    }
    // For non-repeatable: answer is single object. (typeof null is also
    // 'object' - an unanswered form threw here, and the throw during render
    // left the form with no fields to type into.)
    if (
      !currentQuestion.value.repeatable &&
      answer &&
      typeof answer === 'object' &&
      !Array.isArray(answer)
    ) {
      return Object.values(answer).some(
        (val) => val && ('' + val).trim().length > 0,
      )
    }
    return false
  }

  if (type === 'multipart') {
    // Repeatable multipart (custom item list): answer is an array — always valid (0 items is OK)
    if (currentQuestion.value?.repeatable) {
      return Array.isArray(answer) || answer === null || answer === undefined
    }
    if (!answer || typeof answer !== 'object' || Array.isArray(answer))
      return false
    const parts = currentQuestion.value.parts
    if (!parts || !Array.isArray(parts)) return false

    // Helper function to check if a part is visible (not hidden by
    // conditional logic). Mirrors MultipartQuestion.vue's isPartVisible -
    // same case/whitespace-insensitive match and DATE-answer unwrapping,
    // kept in sync so a part never reads as "visible, must answer" here
    // while the component itself has it hidden (client bug report,
    // 2026-12-09: a mismatch here silently blocked auto-save/Save-button
    // enabling even though nothing was shown on screen to answer).
    const normValue = (v) => String(v ?? '').trim().toLowerCase()
    const isPartVisible = (part) => {
      if (!part.conditionalOn) return true
      const rawAnswer = answer[part.conditionalOn]
      if (rawAnswer === undefined || rawAnswer === null) return false
      const dependentPartAnswer =
        rawAnswer !== null && typeof rawAnswer === 'object' && 'value' in rawAnswer
          ? rawAnswer.value
          : rawAnswer
      if (!part.showOnValues || !Array.isArray(part.showOnValues)) return false
      const normalizedAnswer = normValue(dependentPartAnswer)
      return part.showOnValues.some((v) => normValue(v) === normalizedAnswer)
    }

    const checkPart = (part) => {
      // Skip validation for hidden parts
      if (!isPartVisible(part)) return true

      // For visible parts, validate based on whether they are required
      const partAnswer = answer[part.partKey]

      // If part is not required and has no answer, that's OK
      if (
        !part.required &&
        (partAnswer === undefined || partAnswer === null || partAnswer === '')
      ) {
        return true
      }

      // If part is required or has an answer, validate it
      if (partAnswer === undefined || partAnswer === null || partAnswer === '')
        return false

      const partType = part.type?.toLowerCase?.()

      // Counter is always valid (0 is a valid numeric answer)
      if (partType === 'counter') return true

      if (partType === 'checkbox') {
        // When otherPlaceholder is set, CheckboxQuestion emits {values, otherText}
        if (
          partAnswer &&
          typeof partAnswer === 'object' &&
          !Array.isArray(partAnswer) &&
          Array.isArray(partAnswer.values)
        ) {
          return partAnswer.values.length > 0
        }
        return Array.isArray(partAnswer) && partAnswer.length > 0
      }
      if (partType === 'upload') {
        if (
          partAnswer &&
          typeof partAnswer === 'object' &&
          !Array.isArray(partAnswer)
        ) {
          const hasText =
            typeof partAnswer.text === 'string' &&
            partAnswer.text.trim().length > 0
          const hasFiles =
            Array.isArray(partAnswer.files) && partAnswer.files.length > 0
          return hasText || hasFiles
        }
        return Array.isArray(partAnswer) && partAnswer.length > 0
      }
      if (partType === 'multitextinput')
        return Array.isArray(partAnswer) && partAnswer.length > 0
      if (partType === 'multifieldform') {
        // For repeatable: partAnswer is array of objects
        if (part.repeatable && Array.isArray(partAnswer)) {
          return (
            partAnswer.length > 0 &&
            partAnswer.every((form) => {
              return Object.values(form).some(
                (val) => val && ('' + val).trim().length > 0,
              )
            })
          )
        }
        // For non-repeatable: partAnswer is single object
        if (
          !part.repeatable &&
          partAnswer &&
          typeof partAnswer === 'object' &&
          !Array.isArray(partAnswer)
        ) {
          return Object.values(partAnswer).some(
            (val) => val && ('' + val).trim().length > 0,
          )
        }
        return false
      }
      if (partType === 'date') {
        if (typeof partAnswer === 'object' && partAnswer !== null) {
          return (
            (partAnswer.date && ('' + partAnswer.date).trim().length > 0) ||
            ('' + (partAnswer.value || '')).trim().length > 0 ||
            Object.values(partAnswer).some(
              (val) =>
                val !== undefined &&
                val !== null &&
                ('' + val).trim().length > 0,
            )
          )
        }
        return ('' + partAnswer).trim().length > 0
      }
      if (partType === 'text') {
        return typeof partAnswer === 'string'
          ? partAnswer.trim().length > 0
          : !!partAnswer
      }
      if (partType === 'radio') {
        return (
          partAnswer !== '' && partAnswer !== undefined && partAnswer !== null
        )
      }

      return !!partAnswer
    }

    return parts.every((part) => {
      const valid = checkPart(part)
      if (!valid && import.meta.dev) {
        console.log('[isAnswerValid] blocked - part failed validation', {
          questionId: currentQuestion.value?.id,
          taskKey: currentQuestion.value?.taskKey,
          partKey: part.partKey,
          partType: part.type,
          required: part.required,
          partAnswer: answer[part.partKey],
        })
      }
      return valid
    })
  }

  return true
})

const getQuestionComponent = computed(() => {
  const type = currentQuestionType.value

  // Repeatable multipart → custom item list UI
  if (type === 'multipart' && currentQuestion.value?.repeatable) {
    return RepeatableItemQuestion
  }

  const components = {
    radio: RadioQuestion,
    single_choice: RadioQuestion,
    text: TextUploadQuestion,
    checkbox: CheckboxQuestion,
    multiple_choice: CheckboxQuestion,
    chips: ChipsQuestion,
    upload: TextUploadQuestion,
    note: NoteQuestion,
    date: DateQuestion,
    scale: ScaleQuestion,
    multipart: MultipartQuestion,
    boundary: BoundaryResponsibilityQuestion,
    multitextinput: MultiTextInputQuestion,
    multifieldform: MultiFieldFormQuestion,
  }
  return components[type] || TextUploadQuestion
})

const hasAdditionalInfo = computed(() => {
  if (!currentQuestion.value?.additionalInfoType) return false

  // Only show additional info section after the user has answered the main question
  const answer = currentQuestion.value.answer
  return answer !== null && answer !== undefined && answer !== ''
})

const additionalInfoDisplay = computed(() => {
  const type = currentQuestion.value?.additionalInfoType
  if (type) {
    const lowerType = type.toLowerCase()
    if (lowerType.includes('upload') && lowerType.includes('write'))
      return 'both'
    if (lowerType.includes('upload')) return 'upload'
    if (lowerType.includes('write')) return 'text'
  }
  return null
})

const updateAnswer = async (answer) => {
  if (!currentQuestion.value) return
  currentQuestion.value.answer = answer

  // Check if this is a NOTE question being completed
  if (currentQuestion.value.type?.toLowerCase() === 'note' && answer === true) {
    const currentId = currentQuestion.value.id
    // Section completion is driven by TASK status, not question order, so a
    // NOTE landing on the task that happens to finish the section has to wait
    // for the real outcome before deciding where to go — guessing from a
    // pre-save question-count snapshot would navigate away early and drop the
    // celebration.
    // finishAfterSave waits for the real task/section outcome and otherwise
    // moves on to the next question - it used to send the user back to the
    // section page instead, so reading the notes never led into Question 1.
    isSaving.value = true
    saveError.value = ''
    try {
      const { pointsAwarded } = await apiSaveAnswer(currentId, answer)
      recordPointsEarned(pointsAwarded)
      await finishAfterSave(currentId)
    } catch (error) {
      console.error('Error completing NOTE question:', error)
      saveError.value = saveErrorMessage(error)
    } finally {
      isSaving.value = false
    }
    return
  }

  // Auto-save plain RADIO questions immediately on selection, and DATE
  // questions when a non-date option (nothing left to fill in) was picked
  if (isAutoSaveType.value || isAutoSaveDatePick.value) {
    isSaving.value = true
    saveError.value = ''
    try {
      const { pointsAwarded } = await apiSaveAnswer(
        currentQuestion.value.id,
        answer,
      )
      recordPointsEarned(pointsAwarded)
      await checkPathwayThenFinish(currentQuestion.value.id, answer)
    } catch (error) {
      console.error('Error auto-saving RADIO answer:', error)
      saveError.value = saveErrorMessage(error)
    } finally {
      isSaving.value = false
    }
    return
  }

  // Legacy, explicitly-configured multipart auto-save - kept for trigger
  // parts that aren't a discrete-triage RADIO or multi-option DATE (e.g.
  // "any upload completes the question"). Those are handled generically
  // below instead, via the part-ready-to-advance event: that covers every
  // option on the part (not just one hardcoded value), so e.g. a
  // Yes/No/Not-known question auto-saves on "No" AND "Not known" without
  // needing a second configured value here.
  if (
    currentQuestion.value.type?.toLowerCase() === 'multipart' &&
    currentQuestion.value.autoSaveOn
  ) {
    const { partKey, value } = currentQuestion.value.autoSaveOn
    const triggerPart = currentQuestion.value.parts?.find(
      (p) => p.partKey === partKey,
    )
    const triggerPartType = triggerPart?.type?.toLowerCase?.()
    const isHandledGenerically =
      triggerPartType === 'radio' ||
      (triggerPartType === 'date' &&
        Array.isArray(triggerPart?.options) &&
        triggerPart.options.length > 1)
    if (!isHandledGenerically) {
      const rawTrigger = answer[partKey]
      // DATE parts emit { value, date } — extract scalar for comparison
      const triggerPartAnswer =
        rawTrigger !== null &&
        typeof rawTrigger === 'object' &&
        'value' in rawTrigger
          ? rawTrigger.value
          : rawTrigger

      // value: '*' means "any answer to this part auto-saves" - for a
      // single-part MULTIPART question with nothing else left to fill in,
      // waiting for a separate Save click just looks like nothing happened
      // when the other option already auto-saves.
      if (value === '*' || triggerPartAnswer === value) {
        isSaving.value = true
        saveError.value = ''
        try {
          const { pointsAwarded } = await apiSaveAnswer(
            currentQuestion.value.id,
            answer,
          )
          recordPointsEarned(pointsAwarded)
          await checkPathwayThenFinish(currentQuestion.value.id, triggerPartAnswer)
        } catch (error) {
          console.error('Error auto-saving answer:', error)
          saveError.value = saveErrorMessage(error)
        } finally {
          isSaving.value = false
        }
      }
    }
  }
}

// Generic multipart auto-save: fired by MultipartQuestion when a RADIO
// part was just answered and that specific choice doesn't reveal any new
// conditional part (nothing else to fill in as a direct result of this
// choice). If the question is now fully valid as a whole, save and move
// on immediately rather than leaving the user to find/click Save.
const onPartReadyToAdvance = () => {
  if (currentQuestion.value?.type?.toLowerCase() !== 'multipart') return
  if (!isAnswerValid.value || isSaving.value) return
  saveAnswer()
}

const updateAdditionalInfo = (data) => {
  additionalInfoAnswer.value = data
}

const saveAnswer = async () => {
  if (!isAnswerValid.value || !currentQuestion.value || isSaving.value) return

  isSaving.value = true
  saveError.value = ''
  try {
    let answerValue = currentQuestion.value.answer

    // If this question has additional info, combine both into a single object
    if (
      currentQuestion.value.additionalInfoType &&
      additionalInfoAnswer.value
    ) {
      answerValue = {
        mainAnswer: currentQuestion.value.answer,
        additionalInfo: additionalInfoAnswer.value,
      }
    }

    // Save answer to backend
    const { pointsAwarded } = await apiSaveAnswer(
      currentQuestion.value.id,
      answerValue,
    )
    recordPointsEarned(pointsAwarded)
    await checkPathwayThenFinish(currentQuestion.value.id, currentQuestion.value.answer)
  } catch (error) {
    console.error('Error saving answer:', error)
    saveError.value = saveErrorMessage(error)
  } finally {
    isSaving.value = false
  }
}

const skipQuestion = () => {
  moveToNextQuestion()
}

const goToPreviousQuestion = () => {
  moveToPreviousQuestion()
}

const handleNextQuestion = () => {
  if (isAnswerValid.value) {
    saveAnswer()
  }
}

const handleContinue = () => {
  router.push(`/passportview/${route.query.propertyId}`)
}
</script>

<style scoped>
/* ── Canvas ────────────────────────────────────────────────────────── */
.tk-root {
  min-height: 100dvh;
  color: #231d45;
  background: #f3f2ef;
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont,
    'Segoe UI', Inter, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

.tk-split {
  display: grid;
  grid-template-columns: 400px minmax(0, 1fr);
  align-items: stretch;
}

/* ── Web nav ───────────────────────────── */
.hsw-shell {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  position: relative;
  z-index: 2;
}
.hsw-nav {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(243, 242, 239, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(35, 29, 69, 0.07);
}
.hsw-nav-inner {
  min-height: 66px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.hsw-brand {
  border: 0;
  background: transparent;
  display: inline-flex;
  align-items: center;
  gap: 13px;
  color: #231d45;
  cursor: pointer;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.5px;
  flex-shrink: 0;
  font-family: inherit;
}
.hsw-brand-logo {
  width: 42px;
  height: 42px;
  object-fit: contain;
}
.hsw-brand-beta {
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: #00a19a;
  background: rgba(0, 161, 154, 0.1);
  border: 1px solid rgba(0, 161, 154, 0.3);
  border-radius: 6px;
  padding: 2px 7px;
  margin-left: 2px;
}
.hsw-links {
  display: flex;
  gap: 6px;
}
.hsw-links button {
  border: 0;
  background: transparent;
  color: #475a7b;
  cursor: pointer;
  font-size: 14px;
  font-weight: 700;
  padding: 10px 14px;
  border-radius: 10px;
  white-space: nowrap;
  font-family: inherit;
  transition: background 0.18s, color 0.18s;
}
.hsw-links button:hover {
  color: #231d45;
  background: rgba(0, 161, 154, 0.08);
}
.hsw-links button.active {
  color: #00a19a;
  background: rgba(0, 161, 154, 0.1);
  box-shadow: inset 0 0 0 1px rgba(0, 161, 154, 0.24);
}
.hsw-actions {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
.hsw-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 42px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid #d8e3ee;
  background: #fff;
  color: #231d45;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.18s, background 0.18s;
}
.hsw-back:hover {
  border-color: #bfd1e4;
  background: #f8fbff;
}
.hsw-back svg {
  width: 15px;
  height: 15px;
}

/* ── Left dark sidebar ─────────────────────────────────────────────── */
.tk-side {
  align-self: stretch;
  /* Grid items default to min-width:auto, so a wide child here would stretch
     the column past the viewport instead of wrapping. */
  min-width: 0;
  min-height: calc(100dvh - 66px);
  padding: 40px 34px;
  color: #fff;
  background: #231d45;
}

.side-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(0, 161, 154, 0.14);
  border: 1px solid rgba(0, 161, 154, 0.3);
  color: #00a19a;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 6px 13px;
  border-radius: 999px;
}
.side-badge .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #00a19a;
}

/* The teal plate plus brightness(0) invert(1) turned a detailed 3D render
   into a flat white blob - the navy cover and teal ribbon of the ownership
   book were being thrown away. Shown at full colour on the dark panel
   instead, larger, with a shadow to lift it. */
.side-icon {
  width: 96px;
  height: 96px;
  margin: 28px 0 24px;
  display: grid;
  place-items: center;
}
.side-icon :deep(img) {
  width: 96px;
  height: 96px;
  object-fit: contain;
  filter: drop-shadow(0 14px 26px rgba(0, 0, 0, 0.45));
}

.side-title {
  font-size: 34px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.02em;
  margin: 0 0 8px;
}
.side-sub {
  font-size: 15px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.side-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: 26px 0;
}

.side-progress {
  display: flex;
  align-items: center;
  gap: 18px;
}
.side-ring {
  --p: 0;
  width: 68px;
  height: 68px;
  flex-shrink: 0;
  border-radius: 50%;
  background: conic-gradient(
    from -90deg,
    #00a19a calc(var(--p) * 1%),
    rgba(255, 255, 255, 0.12) 0
  );
  display: grid;
  place-items: center;
}
.side-ring span {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #231d45;
  display: grid;
  place-items: center;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -0.02em;
}
.side-progress-text small {
  display: block;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 5px;
}
.side-progress-text strong {
  display: block;
  font-size: 15.5px;
  font-weight: 800;
  line-height: 1.2;
}
.side-progress-text span {
  display: block;
  margin-top: 4px;
  font-size: 12.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
}

.side-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin: 26px 0;
}
.side-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  padding: 0 22px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.16s, transform 0.12s;
}
.side-btn:active {
  transform: scale(0.98);
}
.side-btn svg {
  width: 16px;
  height: 16px;
}
/* Light-background colours (moved here from the dark left rail,
   2026-10-06 - the old rgba(255,255,255,..) treatment was designed for
   that dark panel and was barely visible against this light content
   column). */
.side-btn.ghost {
  background: #f4f7fb;
  border-color: #dde4ee;
  color: #231d45;
}
.side-btn.ghost:hover {
  background: #eaeff6;
}
.side-btn.teal {
  background: #00a19a;
  color: #fff;
  box-shadow: 0 12px 24px -10px rgba(0, 161, 154, 0.7);
}
.side-btn.teal:hover {
  background: #00857f;
}

/* ── Right content ─────────────────────────────────────────────────── */
.tk-main {
  min-width: 0;
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.tk-content {
  width: 100%;
  max-width: 860px;
  margin: 0 auto;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}
.eyebrow-line {
  width: 22px;
  height: 2px;
  border-radius: 2px;
  background: #00a19a;
}

.q-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin: 14px 0 22px;
}
.q-head-title {
  font-size: 34px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #231d45;
  margin: 0 0 5px;
}
.q-head-sub {
  font-size: 14px;
  font-weight: 600;
  color: #8b8799;
}
.q-nav {
  display: flex;
  gap: 10px;
  flex-shrink: 0;
  margin-top: 6px;
}
.q-nav-btn {
  background: #fff;
  border: 1px solid #ececf2;
  color: #00a19a;
  padding: 11px 18px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 13.5px;
  font-weight: 700;
  font-family: inherit;
  transition: border-color 0.16s, transform 0.12s;
}
.q-nav-btn:hover {
  border-color: #00a19a;
}
.q-nav-btn:active {
  transform: scale(0.97);
}
.q-nav-btn.ghost-muted {
  color: #8b8799;
}

.q-segments {
  display: flex;
  gap: 5px;
  margin-bottom: 10px;
}
.q-seg {
  flex: 1;
  height: 7px;
  border-radius: 999px;
  background: #e4e2db;
  overflow: hidden;
  position: relative;
}
.q-seg.done {
  background: #00a19a;
}
.q-seg.current {
  background: #b6ede8;
}
/* A question skipped for this ownership type keeps its slot, faded. */
.q-seg.skipped {
  opacity: 0.35;
}
.q-seg.current::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 55%;
  background: #00a19a;
  border-radius: 999px;
}
.q-seg-labels {
  display: flex;
  justify-content: space-between;
  margin-bottom: 26px;
  font-size: 12.5px;
  font-weight: 700;
  color: #8b8799;
}

/* ── Question card ─────────────────────────────────────────────────── */
/* "What is this?" tip above the answer card (types without an inner tip). */
.qtip {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  margin: 0 0 16px;
  padding: 13px 15px;
  background: rgba(0, 161, 154, 0.06);
  border: 1px solid rgba(0, 161, 154, 0.18);
  border-radius: 14px;
}
.qtip-ic {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: #fff;
  display: grid;
  place-items: center;
}
.qtip-ic img {
  width: 16px;
  height: 16px;
  object-fit: contain;
}
.qtip-body {
  min-width: 0;
}
.qtip-body strong {
  display: block;
  margin-bottom: 3px;
  font-size: 12.5px;
  font-weight: 800;
  color: #00a19a;
}
.qtip-body p {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  color: #5a5570;
}
.qtip-order-btn {
  margin-top: 8px;
  padding: 7px 12px;
  background: #fff;
  border: 1px solid #00a19a;
  border-radius: 8px;
  color: #00a19a;
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
}

.question-section {
  margin-top: 0;
}
.answer-section {
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.35s ease;
}
.answer-section--visible {
  opacity: 1;
  transform: translateY(0);
}

.question-card {
  background: #fff;
  border-radius: 22px;
  padding: 34px 36px;
  border: 1px solid #ecebf1;
  box-shadow: 0 14px 40px rgba(35, 29, 69, 0.06);
}
.question-card + .question-card {
  margin-top: 18px;
}

.pw-flow {
  margin-top: 16px;
  display: block;
}

.pw-step-enter-active,
.pw-step-leave-active,
.pw-step-move {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.pw-step-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.pw-step-leave-active {
  position: absolute;
}
.pw-step-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.submit-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 18px 20px;
  background: #00a19a;
  color: white;
  border: none;
  border-radius: 16px;
  font-size: 15.5px;
  line-height: 1.2;
  letter-spacing: -0.01em;
  font-weight: 800;
  font-family: inherit;
  cursor: pointer;
  transition: transform 0.14s ease, box-shadow 0.16s ease, opacity 0.16s;
  margin-top: 28px;
  box-shadow: 0 16px 30px -10px rgba(0, 161, 154, 0.55);
}
.submit-btn svg {
  width: 18px;
  height: 18px;
}
.submit-btn:hover:not(:disabled) {
  background: #00857f;
  transform: translateY(-1px);
  box-shadow: 0 20px 34px -10px rgba(0, 161, 154, 0.6);
}
.submit-btn:active:not(:disabled) {
  transform: scale(0.99);
}
.submit-btn:disabled {
  color: #9a97a8;
  background: #eceef3;
  box-shadow: none;
  cursor: not-allowed;
}
/* Saving still looks "active" (teal, not greyed-out disabled) - it's
   disabled only to stop a double-click/double-save mid-request, not
   because the button is unavailable (client bug report, 2026-10-06: with
   no visual difference between idle and in-flight, a user kept re-
   clicking Save while an answer was already being saved, unaware
   anything was happening). */
.submit-btn.submit-btn--saving:disabled {
  color: #fff;
  background: #00a19a;
  box-shadow: 0 16px 30px -10px rgba(0, 161, 154, 0.55);
  cursor: default;
  opacity: 0.85;
}
.submit-btn-spinner {
  width: 18px;
  height: 18px;
  border: 2.5px solid rgba(255, 255, 255, 0.4);
  border-top-color: #fff;
  border-radius: 50%;
  display: inline-block;
  animation: submit-btn-spin 0.7s linear infinite;
  flex-shrink: 0;
}
@keyframes submit-btn-spin {
  to { transform: rotate(360deg); }
}
.submit-hint {
  text-align: center;
  margin: 14px 0 0;
  font-size: 13px;
  font-weight: 600;
  color: #a5a1b4;
}

.submit-error {
  text-align: center;
  margin: 14px 0 0;
  font-size: 13px;
  font-weight: 600;
  color: #c0392b;
}

/* ── Property Photos Upload ────────────────────────────────────────── */
/* Light-background colours (moved here from the dark left rail,
   2026-10-06 - see .side-btn.ghost above for the same reasoning). */
.property-photos-section {
  margin-bottom: 24px;
  background: #f9fafb;
  border: 1px solid #ececf2;
  border-radius: 18px;
  padding: 18px;
}
.property-photos-title {
  font-size: 15px;
  font-weight: 800;
  color: #231d45;
  letter-spacing: -0.01em;
  margin: 0 0 5px;
}
.property-photos-sub {
  font-size: 12.5px;
  color: #6b6783;
  margin: 0 0 16px;
  line-height: 1.5;
}
.property-photos-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 14px;
}
.property-photo-item {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: 10px;
  overflow: hidden;
}
.property-photo-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.property-photo-delete {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
}
.property-photos-actions {
  display: flex;
  justify-content: flex-start;
}
.add-photos-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: #00a19a;
  color: #fff;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  user-select: none;
}
.add-photos-btn.disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.hidden-file-input {
  display: none;
}
.property-photos-hint {
  font-size: 12px;
  font-weight: 600;
  color: #4b4766;
  margin: -8px 0 14px;
}
.property-photos-errors {
  list-style: none;
  margin: 12px 0 0;
  padding: 10px 12px;
  background: #fdf1f1;
  border: 1px solid #f3c9c9;
  border-radius: 10px;
  font-size: 12.5px;
  line-height: 1.5;
  color: #b42318;
}
.property-photos-errors li + li {
  margin-top: 4px;
}
.property-file-tile {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 10px;
  background: #fff;
  border: 1px solid #ececf2;
  border-radius: 10px;
  color: #231d45;
  text-decoration: none;
  text-align: center;
}
.property-file-tile:hover {
  border-color: #00a19a;
}
.property-file-icon {
  width: 34%;
  max-width: 48px;
  color: #00a19a;
}
.property-file-kind {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #00a19a;
}
.property-file-name {
  max-width: 100%;
  font-size: 12px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.property-file-open {
  font-size: 12px;
  font-weight: 700;
  color: #00a19a;
}

/* ── Big screens ───────────────────────────────────────────────────── */
/* The nav row and the sidebar + question split scale with the window width
   (--wide-zoom = width / 1800, nuxt.config.ts), so a desktop monitor shows
   this page as a laptop does, only a little bigger. Zoom multiplies
   the sidebar's dvh too, so its full-height rule divides the viewport back
   out: it still ends at the bottom of the screen, below the (taller) nav. */
@media (min-width: 1367px) {
  .hsw-shell,
  .tk-split { zoom: var(--wide-zoom, 1); }
  .tk-side { min-height: calc(100dvh / var(--wide-zoom, 1) - 66px); }
}

/* ── Responsive ────────────────────────────────────────────────────── */
@media (max-width: 899px) {
  .hsw-links {
    display: none;
  }
  .hsw-shell {
    width: calc(100% - 32px);
  }
  .hsw-nav-inner {
    min-height: 58px;
  }
}

@media (max-width: 900px) {
  .tk-split {
    grid-template-columns: 1fr;
  }
  /* Stacked above the questions, the dark panel ran edge to edge with square
     corners - it read as stuck to the screen. It sits inset as a card instead,
     matching the section page's hero. */
  .tk-side {
    min-height: 0;
    margin: 12px 20px 0;
    padding: 26px 22px 8px;
    border-radius: 24px;
    box-shadow: 0 18px 40px rgba(35, 29, 69, 0.24);
  }
  .side-title {
    font-size: 28px;
  }
  .tk-main {
    padding: 28px 20px 90px;
    justify-content: flex-start;
  }
  .q-head-title {
    font-size: 27px;
  }
  .question-card {
    padding: 24px 20px;
  }
}

@media (max-width: 520px) {
  .q-head {
    flex-direction: column;
  }
  .q-nav {
    margin-top: 0;
  }
  /* Two 20px gutters (page + card) left answers a 240px column on a 320px
     phone; trimmed so inputs and options get room to breathe. */
  .tk-main {
    padding: 24px 16px 90px;
  }
  /* Same 16px gutter as the questions below it. */
  .tk-side {
    margin: 12px 16px 0;
    padding: 22px 18px 4px;
    border-radius: 22px;
  }
  .side-title {
    font-size: 26px;
  }
  .side-divider {
    margin: 20px 0;
  }
  .side-actions {
    margin: 20px 0;
  }
  .question-card {
    padding: 20px 16px;
    border-radius: 18px;
  }
  /* The label broke round its arrow onto two ragged lines. */
  .submit-btn {
    gap: 8px;
    padding: 16px 14px;
    font-size: 14.5px;
  }
  .submit-btn svg {
    flex-shrink: 0;
  }
}

@media (max-width: 360px) {
  .submit-btn {
    font-size: 13.5px;
  }
}

/* ── Navbar on small screens ──────────────────────────────────────────
   Scoped deliberately. These rules used to live in assets/css/main.css,
   which never reaches the production bundle — verified against a real
   .output build, where none of that file's content ships, its @font-face
   included. So the phone sizing worked in dev and silently did nothing on
   the deployed site.

   At full size this row is wider than any phone: the wordmark plus every
   action button. The app shell clips overflow-x, so the right-hand button
   was sliced off the screen rather than producing a scrollbar. */
@media (max-width: 700px) {
  .hsw-nav-inner { gap: 12px; }
  .hsw-brand { font-size: 20px; gap: 10px; min-width: 0; }
  .hsw-brand-logo { width: 34px; height: 34px; }
  .hsw-actions { gap: 8px; min-width: 0; }
}

/* The "Exit"/"Back" button drops to its chevron. font-size:0 hides the bare
   text node while leaving it as the button's accessible name. */
@media (max-width: 560px) {
  .hsw-back {
    font-size: 0;
    gap: 0;
    width: 42px;
    padding: 0;
    justify-content: center;
    flex-shrink: 0;
  }
  .hsw-back svg { width: 17px; height: 17px; flex-shrink: 0; }
}

/* Below this the wordmark cannot sit beside the buttons, so the mark carries
   the brand alone. Hidden visually rather than display:none — it is the only
   name this button has. */
@media (max-width: 440px) {
  .hsw-brand > span {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .hsw-brand {
    gap: 0;
    min-width: 42px;
    min-height: 42px;
    justify-content: center;
    margin-left: -8px;
  }
}

@media (max-width: 400px) {
  .hsw-tour { width: 40px; height: 40px; font-size: 15px; }
}

/* Narrowest phones (~280-340px): the row of logo + Back + Passport + Profile
   ran a few px off the right edge. Tighter gaps and a smaller Back. */
@media (max-width: 340px) {
  .hsw-nav-inner { gap: 8px; }
  .hsw-actions { gap: 6px; }
  .hsw-back { width: 38px; height: 38px; }
}

/* Brand hover: aqua buttons darken to #00857f. */
.add-photos-btn:hover:not(:disabled) {
  background: #00857f;
}
</style>
