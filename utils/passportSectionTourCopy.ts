// One-line "what belongs here" text for the passport tour's per-section steps,
// keyed by section key. Ported from demo-umu-frontend. Not taken from the
// section's own subtitle: several sections share the same placeholder there.
const SECTION_TOUR_COPY: Record<string, string> = {
  ownershipProfile: "Who owns the property and how it's held - freehold, leasehold, or through a company.",
  boundaries: "Where your boundaries actually sit, and who's responsible for which fence, wall or hedge.",
  disputesAndComplaints: 'Any disputes, complaints or legal proceedings involving the property or your neighbours.',
  noticesAndProposals: 'Planning notices, compulsory purchase orders or development proposals affecting the property.',
  alterationsAndPlanning: "Extensions, conversions or other alterations you've made - and the planning permission or building regs sign-off behind them.",
  guaranteesAndWarranties: 'Warranties and guarantees still running - damp-proofing, roofing, boiler, NHBC and the like.',
  insurance: "Your buildings insurance details, and any past claims a buyer's insurer will want to know about.",
  environmental: 'Flood risk, contaminated land, radon and other environmental factors affecting the property.',
  rightsAndInformalArrangements: "Rights of way, shared access, or informal arrangements with neighbours that aren't written into the deeds.",
  parking: 'How the property is parked - an allocated space, a permit, or a shared arrangement.',
  otherCharges: 'Service charges, ground rent, or any other recurring charge tied to the property.',
  occupiers: 'Everyone aged 17 or over living at the property, so a buyer knows who needs to vacate on completion.',
  services: 'Gas, electricity, water and drainage - where they connect and who supplies them.',
  transactionInformation: 'Your completion timeline, chain status, and anything else about how you want the sale to run.',
  fixturesAndFittings: "What's included in the sale and what you're taking with you - the standard TA10 list.",
  leasehold: 'Lease length, ground rent, service charge and managing agent details, if the property is leasehold.',
  titleDeedsAndPlan: 'Your official Land Registry title and plan, confirming exactly what you own.',
  searches: "Local authority, water and environmental searches a buyer's solicitor will need.",
}

export function sectionTourBody(section: {
  key?: string
  subtitle?: string
  description?: string
}): string {
  return (
    (section.key && SECTION_TOUR_COPY[section.key]) ||
    section.subtitle ||
    section.description ||
    'Tap to view and complete this section.'
  )
}
