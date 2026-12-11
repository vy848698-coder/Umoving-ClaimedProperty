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

// The ~37 pathways that use only the 4 generic statuses (everything except
// P09/P39 above) got the same unhelpful boilerplate regardless of which
// pathway triggered it - "This is known and documented, or there's still a
// homeowner step to finish for X" told a seller nothing about X itself
// (client bug report, 2026-12-09: Occupiers/"Other people living in the
// home" pathway). Authored from each pathway's own issue/whyItMatters/
// stopPoint copy (backend ResolutionPathway rows) so the text is specific
// to what actually triggered it, not just its name slotted into a template.
const PATHWAY_STATUS_EXPLANATION: Record<string, Record<string, string>> = {
  P01: {
    RESOLVED: "\"Windows or doors with no FENSA certificate\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Windows or doors with no FENSA certificate\": Since April 2002 replacement windows and doors must meet building regulations. The proof is a certificate from a registered installer (FENSA or another scheme such as CERTASS) or council sign-off. Buyers' conveyancers ask for it, and some lenders won't lend without it or an alternative. Choice between retrospective council sign-off (regularisation certificate) and indemnity insurance. Warn: do not contact building control before speaking to a conveyancer, or indemnity cover is usually refused. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Windows or doors with no FENSA certificate\" - Since April 2002 replacement windows and doors must meet building regulations. The proof is a certificate from a registered installer (FENSA or another scheme such as CERTASS) or council sign-off. Buyers' conveyancers ask for it, and some lenders won't lend without it or an alternative. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Windows or doors with no FENSA certificate\" needs legal input before you sell. Choice between retrospective council sign-off (regularisation certificate) and indemnity insurance. Warn: do not contact building control before speaking to a conveyancer, or indemnity cover is usually refused. Speak to a conveyancer.",
  },
  P02: {
    RESOLVED: "\"Building work without building regulations sign-off\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Building work without building regulations sign-off\": Most structural work, extensions, loft conversions and many internal changes need building regulations approval, shown by a completion certificate. Without it, a buyer's lender may refuse to lend, or ask for indemnity insurance or retrospective sign-off. Choice between retrospective sign-off (regularisation certificate, works after November 1985), indemnity insurance, or doing nothing and disclosing. Warn: do not ask the council about work that was never approved until you have spoken to a conveyancer. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Building work without building regulations sign-off\" - Most structural work, extensions, loft conversions and many internal changes need building regulations approval, shown by a completion certificate. Without it, a buyer's lender may refuse to lend, or ask for indemnity insurance or retrospective sign-off. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Building work without building regulations sign-off\" needs legal input before you sell. Choice between retrospective sign-off (regularisation certificate, works after November 1985), indemnity insurance, or doing nothing and disclosing. Warn: do not ask the council about work that was never approved until you have spoken to a conveyancer. Speak to a conveyancer.",
  },
  P03: {
    RESOLVED: "\"Planning permission or permitted development evidence\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Planning permission or permitted development evidence\": Buyers want proof that extensions, conversions or changes of use were allowed, either by planning permission or under permitted development rights. Planning conditions attached to a permission also need to have been met. Whether the work was permitted development, whether to apply for a lawful development certificate or retrospective permission, and whether enforcement time limits have passed. These are conveyancer decisions; time limits changed in England in April 2024. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Planning permission or permitted development evidence\" - Buyers want proof that extensions, conversions or changes of use were allowed, either by planning permission or under permitted development rights. Planning conditions attached to a permission also need to have been met. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Planning permission or permitted development evidence\" needs legal input before you sell. Whether the work was permitted development, whether to apply for a lawful development certificate or retrospective permission, and whether enforcement time limits have passed. These are conveyancer decisions; time limits changed in England in April 2024. Speak to a conveyancer.",
  },
  P04: {
    RESOLVED: "\"Listed building, conservation area, Article 4 or protected trees\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Listed building, conservation area, Article 4 or protected trees\": These designations restrict what you can change. Unauthorised works to a listed building are a criminal offence with no time limit, so buyers check consents carefully. How to deal with unconsented works, including whether to approach the council. Do not contact the council about unconsented listed building works before taking advice. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Listed building, conservation area, Article 4 or protected trees\" - These designations restrict what you can change. Unauthorised works to a listed building are a criminal offence with no time limit, so buyers check consents carefully. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Listed building, conservation area, Article 4 or protected trees\" needs legal input before you sell. How to deal with unconsented works, including whether to approach the council. Do not contact the council about unconsented listed building works before taking advice. Speak to a conveyancer.",
  },
  P05: {
    RESOLVED: "\"Solar panels: ownership, lease or paperwork\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Solar panels: ownership, lease or paperwork\": Panels you own outright are simple. Panels installed under a roof lease (\"free\" solar schemes) mean a company leases part of your roof, and many lenders must approve the lease before lending. Whether the lease is acceptable to lenders, and whether to buy out the lease or ask the provider for a lender-approved variation. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Solar panels: ownership, lease or paperwork\" - Panels you own outright are simple. Panels installed under a roof lease (\"free\" solar schemes) mean a company leases part of your roof, and many lenders must approve the lease before lending. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Solar panels: ownership, lease or paperwork\" needs legal input before you sell. Whether the lease is acceptable to lenders, and whether to buy out the lease or ask the provider for a lender-approved variation. Speak to a conveyancer.",
  },
  P06: {
    RESOLVED: "\"Missing guarantee or warranty\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Missing guarantee or warranty\": Guarantees reassure buyers and their surveyors, and some transfer to the new owner. Underpinning or subsidence guarantees are especially important because they show past movement was dealt with. Whether a missing subsidence or underpinning guarantee, or an outstanding claim, needs further action. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Missing guarantee or warranty\" - Guarantees reassure buyers and their surveyors, and some transfer to the new owner. Underpinning or subsidence guarantees are especially important because they show past movement was dealt with. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Missing guarantee or warranty\" needs legal input before you sell. Whether a missing subsidence or underpinning guarantee, or an outstanding claim, needs further action. Speak to a conveyancer.",
  },
  P07: {
    RESOLVED: "\"Electrical work or testing certificates\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Electrical work or testing certificates\": Since January 2005 most electrical work in homes must meet building regulations (Part P), shown by a certificate from a registered electrician. A recent test report reassures buyers and surveyors. Whether a missing Part P certificate needs retrospective sign-off or indemnity insurance. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Electrical work or testing certificates\" - Since January 2005 most electrical work in homes must meet building regulations (Part P), shown by a certificate from a registered electrician. A recent test report reassures buyers and surveyors. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Electrical work or testing certificates\" needs legal input before you sell. Whether a missing Part P certificate needs retrospective sign-off or indemnity insurance. Speak to a conveyancer.",
  },
  P08: {
    RESOLVED: "\"Boiler, heating and gas certificates\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Boiler, heating and gas certificates\": Gas boilers installed since 2005 should have a building regulations compliance certificate from a Gas Safe registered engineer (OFTEC for oil). Service records show the system has been looked after. Whether a missing installation certificate needs retrospective sign-off or indemnity. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Boiler, heating and gas certificates\" - Gas boilers installed since 2005 should have a building regulations compliance certificate from a Gas Safe registered engineer (OFTEC for oil). Service records show the system has been looked after. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Boiler, heating and gas certificates\" needs legal input before you sell. Whether a missing installation certificate needs retrospective sign-off or indemnity. Speak to a conveyancer.",
  },
  P10: {
    RESOLVED: "\"Party wall works\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Party wall works\": The Party Wall etc. Act 1996 requires notice for certain works to shared walls. Buyers want to see the notice, any award, and that the work is finished. What to do where notice wasn't served or there is a dispute. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Party wall works\" - The Party Wall etc. Act 1996 requires notice for certain works to shared walls. Buyers want to see the notice, any award, and that the work is finished. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Party wall works\" needs legal input before you sell. What to do where notice wasn't served or there is a dispute. Speak to a conveyancer.",
  },
  P11: {
    RESOLVED: "\"Disputes, complaints and other things a buyer should know\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Disputes, complaints and other things a buyer should know\": You must answer honestly. Hidden disputes are one of the most common reasons buyers sue sellers after completion. Noise, crime at the property and failed sales in the last year are also asked about. How to word the disclosure. This is always a conveyancer's job. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Disputes, complaints and other things a buyer should know\" - You must answer honestly. Hidden disputes are one of the most common reasons buyers sue sellers after completion. Noise, crime at the property and failed sales in the last year are also asked about. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Disputes, complaints and other things a buyer should know\" needs legal input before you sell. How to word the disclosure. This is always a conveyancer's job. Speak to a conveyancer.",
  },
  P12: {
    RESOLVED: "\"Notices and nearby development\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Notices and nearby development\": Buyers want to know about anything that could affect the property's value, use or enjoyment. Assessing the effect of compulsory purchase, enforcement or cost-bearing notices. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Notices and nearby development\" - Buyers want to know about anything that could affect the property's value, use or enjoyment. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Notices and nearby development\" needs legal input before you sell. Assessing the effect of compulsory purchase, enforcement or cost-bearing notices. Speak to a conveyancer.",
  },
  P13: {
    RESOLVED: "\"Insurance difficulties and claims\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Insurance difficulties and claims\": Buyers need to insure from exchange. Past claims or refusals often point to flooding or subsidence, which lenders and surveyors look at closely. Whether the insurance history affects lending or needs further surveys. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Insurance difficulties and claims\" - Buyers need to insure from exchange. Past claims or refusals often point to flooding or subsidence, which lenders and surveyors look at closely. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Insurance difficulties and claims\" needs legal input before you sell. Whether the insurance history affects lending or needs further surveys. Speak to a conveyancer.",
  },
  P14: {
    RESOLVED: "\"Flooding\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Flooding\": Flood history affects insurance, mortgages and value. Buyers will check flood risk anyway, so evidence of repairs and protection helps. Whether flood history affects lending or needs specialist advice. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Flooding\" - Flood history affects insurance, mortgages and value. Buyers will check flood risk anyway, so evidence of repairs and protection helps. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Flooding\" needs legal input before you sell. Whether flood history affects lending or needs specialist advice. Speak to a conveyancer.",
  },
  P15: {
    RESOLVED: "\"Radon\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Radon\": Radon is a natural radioactive gas. Buyers in affected areas often ask for test results. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Radon\" - Radon is a natural radioactive gas. Buyers in affected areas often ask for test results. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Radon\" needs legal input before you sell. Speak to a conveyancer.",
  },
  P16: {
    RESOLVED: "\"Energy Performance Certificate\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Energy Performance Certificate\": An EPC is legally required before marketing a home for sale and lasts 10 years. Buyers and lenders look at the rating. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Energy Performance Certificate\" - An EPC is legally required before marketing a home for sale and lasts 10 years. Buyers and lenders look at the rating. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Energy Performance Certificate\" needs legal input before you sell. Speak to a conveyancer.",
  },
  P17: {
    RESOLVED: "\"Green Deal loan\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Green Deal loan\": A Green Deal loan passes to the next bill payer, so buyers must be told formally and many lenders ask about it. Disclosure requirements and whether to settle the loan before sale. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Green Deal loan\" - A Green Deal loan passes to the next bill payer, so buyers must be told formally and many lenders ask about it. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Green Deal loan\" needs legal input before you sell. Disclosure requirements and whether to settle the loan before sale. Speak to a conveyancer.",
  },
  P18: {
    RESOLVED: "\"Japanese knotweed\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Japanese knotweed\": Lenders usually require a professional management plan with an insurance-backed guarantee. Treatment takes years, so early action matters more here than almost anywhere else. Disclosure wording and whether the plan satisfies the buyer's lender. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Japanese knotweed\" - Lenders usually require a professional management plan with an insurance-backed guarantee. Treatment takes years, so early action matters more here than almost anywhere else. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Japanese knotweed\" needs legal input before you sell. Disclosure wording and whether the plan satisfies the buyer's lender. Speak to a conveyancer.",
  },
  P19: {
    RESOLVED: "\"Shared driveways, access and services crossing land\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Shared driveways, access and services crossing land\": Buyers need legal rights to use any access or services they rely on. Informal arrangements can end when a neighbour sells. Whether a formal deed, a registration application or indemnity is needed. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Shared driveways, access and services crossing land\" - Buyers need legal rights to use any access or services they rely on. Informal arrangements can end when a neighbour sells. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Shared driveways, access and services crossing land\" needs legal input before you sell. Whether a formal deed, a registration application or indemnity is needed. Speak to a conveyancer.",
  },
  P20: {
    RESOLVED: "\"Rights recorded on the title (light, support, mines, chancel and others)\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Rights recorded on the title (light, support, mines, chancel and others)\": These rights are usually long-standing and harmless, but buyers need to understand them, and some lenders ask for chancel repair insurance. Whether an indemnity policy or mining search is needed. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Rights recorded on the title (light, support, mines, chancel and others)\" - These rights are usually long-standing and harmless, but buyers need to understand them, and some lenders ask for chancel repair insurance. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Rights recorded on the title (light, support, mines, chancel and others)\" needs legal input before you sell. Whether an indemnity policy or mining search is needed. Speak to a conveyancer.",
  },
  P21: {
    RESOLVED: "\"Parking, permits and charging\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Parking, permits and charging\": Buyers want to know what parking comes with the home and what it costs. Only where parking is on separate land with no clear title. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Parking, permits and charging\" - Buyers want to know what parking comes with the home and what it costs. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Parking, permits and charging\" needs legal input before you sell. Only where parking is on separate land with no clear title. Speak to a conveyancer.",
  },
  P22: {
    RESOLVED: "\"Estate charges and other payments\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Estate charges and other payments\": Buyers inherit these charges. Arrears or unclear charges can delay a sale, and some rentcharges give the owner strong enforcement rights. Rentcharges and disputed charges. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Estate charges and other payments\" - Buyers inherit these charges. Arrears or unclear charges can delay a sale, and some rentcharges give the owner strong enforcement rights. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Estate charges and other payments\" needs legal input before you sell. Rentcharges and disputed charges. Speak to a conveyancer.",
  },
  P23: {
    RESOLVED: "\"Other people living in the home\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Other people living in the home\": Buyers need the property empty on completion. Other adults usually sign to confirm they'll leave; tenants need proper notice. Serving notice on tenants and securing vacant possession. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Other people living in the home\" - Buyers need the property empty on completion. Other adults usually sign to confirm they'll leave; tenants need proper notice. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Other people living in the home\" needs legal input before you sell. Serving notice on tenants and securing vacant possession. Speak to a conveyancer.",
  },
  P24: {
    RESOLVED: "\"Private drainage: septic tank, treatment plant or cesspool\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Private drainage: septic tank, treatment plant or cesspool\": Buyers and lenders check private drainage systems. In England, septic tanks that discharge straight into a ditch, stream or river must meet the General Binding Rules, which often means replacing them. Compliance with the General Binding Rules and rights over neighbouring land. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Private drainage: septic tank, treatment plant or cesspool\" - Buyers and lenders check private drainage systems. In England, septic tanks that discharge straight into a ditch, stream or river must meet the General Binding Rules, which often means replacing them. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Private drainage: septic tank, treatment plant or cesspool\" needs legal input before you sell. Compliance with the General Binding Rules and rights over neighbouring land. Speak to a conveyancer.",
  },
  P25: {
    RESOLVED: "\"Utilities and connections\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Utilities and connections\": Buyers need to know how the home is supplied, and agents must provide this as material information. Private water supplies only. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Utilities and connections\" - Buyers need to know how the home is supplied, and agents must provide this as material information. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Utilities and connections\" needs legal input before you sell. Private water supplies only. Speak to a conveyancer.",
  },
  P26: {
    RESOLVED: "\"Chain, mortgage and moving\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Chain, mortgage and moving\": Buyers and their conveyancers plan around the chain and need confidence that your mortgage will be repaid on completion. Shortfalls, which need lender agreement. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Chain, mortgage and moving\" - Buyers and their conveyancers plan around the chain and need confidence that your mortgage will be repaid on completion. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Chain, mortgage and moving\" needs legal input before you sell. Shortfalls, which need lender agreement. Speak to a conveyancer.",
  },
  P27: {
    RESOLVED: "\"Fixtures and fittings\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Fixtures and fittings\": Disagreements about what's included are a frequent last-minute argument. Items sold separately can affect stamp duty. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Fixtures and fittings\" - Disagreements about what's included are a frequent last-minute argument. Items sold separately can affect stamp duty. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Fixtures and fittings\" needs legal input before you sell. Speak to a conveyancer.",
  },
  P28: {
    RESOLVED: "\"Who can sell: owners, probate, attorneys and companies\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Who can sell: owners, probate, attorneys and companies\": Only the registered owners, or someone with legal authority, can sell. Buyers' conveyancers check this first. Authority to sell and any probate or attorney issues. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Who can sell: owners, probate, attorneys and companies\" - Only the registered owners, or someone with legal authority, can sell. Buyers' conveyancers check this first. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Who can sell: owners, probate, attorneys and companies\" needs legal input before you sell. Authority to sell and any probate or attorney issues. Speak to a conveyancer.",
  },
  P29: {
    RESOLVED: "\"Shared ownership\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Shared ownership\": The housing association usually has the right to find a buyer first (a nomination period), and must approve the sale. Staircasing and the association's consent to sell. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Shared ownership\" - The housing association usually has the right to find a buyer first (a nomination period), and must approve the sale. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Shared ownership\" needs legal input before you sell. Staircasing and the association's consent to sell. Speak to a conveyancer.",
  },
  P30: {
    RESOLVED: "\"Short lease or high ground rent\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Short lease or high ground rent\": Leases under about 80 years become expensive to extend and many lenders won't lend on them. Ground rents that double or rise steeply can also put lenders off. Whether and how to extend the lease or vary the ground rent. Leasehold reform is changing the rules, so this needs current advice. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Short lease or high ground rent\" - Leases under about 80 years become expensive to extend and many lenders won't lend on them. Ground rents that double or rise steeply can also put lenders off. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Short lease or high ground rent\" needs legal input before you sell. Whether and how to extend the lease or vary the ground rent. Leasehold reform is changing the rules, so this needs current advice. Speak to a conveyancer.",
  },
  P31: {
    RESOLVED: "\"Leasehold management information\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Leasehold management information\": The buyer's conveyancer needs a full management pack from the managing agent. Waiting for it is one of the biggest causes of leasehold delay. None, unless documents can't be obtained. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Leasehold management information\" - The buyer's conveyancer needs a full management pack from the managing agent. Waiting for it is one of the biggest causes of leasehold delay. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Leasehold management information\" needs legal input before you sell. None, unless documents can't be obtained. Speak to a conveyancer.",
  },
  P32: {
    RESOLVED: "\"Freehold, head lease and management company structure\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Freehold, head lease and management company structure\": Buyers need to know who they'll deal with. A dissolved residents' company must usually be restored before a sale can complete. Restoring a dissolved company. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Freehold, head lease and management company structure\" - Buyers need to know who they'll deal with. A dissolved residents' company must usually be restored before a sale can complete. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Freehold, head lease and management company structure\" needs legal input before you sell. Restoring a dissolved company. Speak to a conveyancer.",
  },
  P33: {
    RESOLVED: "\"Service charge problems, major works and arrears\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Service charge problems, major works and arrears\": Buyers worry about inheriting big bills. Major works often lead to money being held back from the sale price. Retentions, arrears and disputes. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Service charge problems, major works and arrears\" - Buyers worry about inheriting big bills. Major works often lead to money being held back from the sale price. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Service charge problems, major works and arrears\" needs legal input before you sell. Retentions, arrears and disputes. Speak to a conveyancer.",
  },
  P34: {
    RESOLVED: "\"Leasehold notices, consents and alterations\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Leasehold notices, consents and alterations\": Leases usually need the landlord's consent for alterations. Unconsented works and live complaints delay sales. Retrospective consent and right of first refusal. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Leasehold notices, consents and alterations\" - Leases usually need the landlord's consent for alterations. Unconsented works and live complaints delay sales. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Leasehold notices, consents and alterations\" needs legal input before you sell. Retrospective consent and right of first refusal. Speak to a conveyancer.",
  },
  P35: {
    RESOLVED: "\"Lease extension or buying the freehold\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Lease extension or buying the freehold\": A formal claim can often be passed to the buyer, which is valuable, but only if handled correctly. Always a conveyancer matter. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Lease extension or buying the freehold\" - A formal claim can often be passed to the buyer, which is valuable, but only if handled correctly. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Lease extension or buying the freehold\" needs legal input before you sell. Always a conveyancer matter. Speak to a conveyancer.",
  },
  P36: {
    RESOLVED: "\"Building safety and cladding\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Building safety and cladding\": Under the Building Safety Act 2022, leaseholders in many taller buildings are protected from some remediation costs, but only with the right certificates. Lenders often ask for an EWS1 form. Qualifying lease status, remediation costs and lender acceptance. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Building safety and cladding\" - Under the Building Safety Act 2022, leaseholders in many taller buildings are protected from some remediation costs, but only with the right certificates. Lenders often ask for an EWS1 form. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Building safety and cladding\" needs legal input before you sell. Qualifying lease status, remediation costs and lender acceptance. Speak to a conveyancer.",
  },
  P37: {
    RESOLVED: "\"Title register and plan\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Title register and plan\": Every sale starts with them. Having them early lets you spot issues such as restrictions or covenants. Unregistered land and any issues found in the title checks. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Title register and plan\" - Every sale starts with them. Having them early lets you spot issues such as restrictions or covenants. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Title register and plan\" needs legal input before you sell. Unregistered land and any issues found in the title checks. Speak to a conveyancer.",
  },
  P38: {
    RESOLVED: "\"Searches\" is sorted - what you've recorded here covers what a buyer's conveyancer would normally check, so there's nothing further to do.",
    CHECK: "There's a loose end on \"Searches\": The buyer's conveyancer normally orders searches, but knowing the results early means no surprises. Interpreting adverse entries. Buyers' lenders usually require fresh searches. Keep a note of it in your passport before you sell.",
    FLAG: "You've done what you can yourself on \"Searches\" - The buyer's conveyancer normally orders searches, but knowing the results early means no surprises. This is now ready for a conveyancer to review when a buyer's solicitor asks about it.",
    ESCALATE: "\"Searches\" needs legal input before you sell. Interpreting adverse entries. Buyers' lenders usually require fresh searches. Speak to a conveyancer.",
  },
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
  const pathwaySpecific = PATHWAY_STATUS_EXPLANATION[props.pathway.id]?.[props.status]
  if (pathwaySpecific) return pathwaySpecific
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

/* Brand hover: aqua buttons darken to #00857f. */
.pwo-continue-btn:hover:not(:disabled) {
  background: #00857f;
}
</style>
