# Concepts

Key terms, definitions, and mental models accumulated across all research projects. This file grows over time — each project adds the concepts it discovered or refined.

**Rules**: Append new concepts at the end. Never edit or remove existing entries (they may be referenced by past projects). If a concept needs updating, add a new dated entry below the original.

## Entry Format

```
## Concept Name
- **Definition**: Brief, precise definition
- **First encountered**: [[projects/YYYY-MM-DD-topic-slug/README]]
- **Related concepts**: [[other-concept]], [[another-concept]]
- **Key insight**: One sentence on why this concept matters for research
- **Date added**: YYYY-MM-DD
```

---

<!-- Append new concepts below this line -->

## Temporary BESS Pilot
- **Definition**: A short-duration deployment of battery energy storage intended to test site-specific operating value, controls, integration, resilience, or economics before a permanent procurement decision.
- **First encountered**: [[projects/2026-04-21-bess-market-testing-pilots/README]]
- **Related concepts**: [[storage-value-stack]], [[decision-grade-storage-validation]]
- **Key insight**: Temporary BESS pilots are most valuable when they observe the same constraint the permanent asset would monetize.
- **Date added**: 2026-04-21

## Decision-Grade Storage Validation
- **Definition**: A bundled process combining modeling, temporary operation, metering, dispatch data, interconnection review, and economic analysis to reduce uncertainty before a BESS investment.
- **First encountered**: [[projects/2026-04-21-bess-market-testing-pilots/README]]
- **Related concepts**: [[temporary-bess-pilot]], [[hybrid-pv-bess-ppa-amendment]]
- **Key insight**: The commercial product is uncertainty reduction; a physical battery is only one possible instrument.
- **Date added**: 2026-04-21

## Hybrid PV+BESS PPA Amendment
- **Definition**: A modification to an existing solar or hybrid power purchase agreement to define storage charging, dispatch rights, delivery obligations, curtailment treatment, capacity value, metering, and revenue allocation.
- **First encountered**: [[projects/2026-04-21-bess-market-testing-pilots/README]]
- **Related concepts**: [[storage-value-stack]], [[interconnection-constrained-pilot]]
- **Key insight**: For existing PV sites, the key barrier to BESS addition is often commercial and contractual rather than technical battery performance.
- **Date added**: 2026-04-21

## Storage Value Stack
- **Definition**: The combined revenue and avoided-cost streams a BESS can capture, including arbitrage, capacity/resource adequacy, ancillary services, demand-charge reduction, curtailment recapture, resilience, and T&D deferral.
- **First encountered**: [[projects/2026-04-21-bess-market-testing-pilots/README]]
- **Related concepts**: [[temporary-bess-pilot]], [[hybrid-pv-bess-ppa-amendment]]
- **Key insight**: A pilot is useful only if it can measure or credibly proxy the value-stack components that matter for the final investment.
- **Date added**: 2026-04-21

## Interconnection-Constrained Pilot
- **Definition**: A pilot deployment whose usefulness or feasibility is limited by interconnection studies, export limits, utility protection review, ISO/RTO registration, or market participation requirements.
- **First encountered**: [[projects/2026-04-21-bess-market-testing-pilots/README]]
- **Related concepts**: [[temporary-bess-pilot]], [[hybrid-pv-bess-ppa-amendment]]
- **Key insight**: Temporary physical deployment can be fast while permission to export or participate in markets remains slow.
- **Date added**: 2026-04-21

## Seasonal BESS Rental
- **Definition**: A temporary battery energy storage deployment, usually 2-6 months, used to manage a seasonal price, bill, reliability, or capacity exposure without committing to a permanent installation.
- **First encountered**: [[projects/2026-04-21-seasonal-bess-deployments/README]]
- **Related concepts**: [[temporary-bess-pilot]], [[storage-value-stack]], [[seasonal-exposure-management]]
- **Key insight**: Seasonal BESS rental is viable when the customer has a specific controllable seasonal exposure, not merely because an ISO has seasonal stress.
- **Date added**: 2026-04-21

## Seasonal Exposure Management
- **Definition**: A customer-facing product that temporarily reduces a known seasonal exposure such as demand charges, capacity tags, wholesale coincident peaks, distribution overloads, or outage risk.
- **First encountered**: [[projects/2026-04-21-seasonal-bess-deployments/README]]
- **Related concepts**: [[seasonal-bess-rental]], [[storage-value-stack]]
- **Key insight**: The commercial product is control over a seasonal cost or risk; the battery is only the instrument.
- **Date added**: 2026-04-21

## Non-Export Temporary BESS
- **Definition**: A temporary behind-the-meter BESS operated with controls that prevent export to the grid, allowing the asset to reduce site load while avoiding many front-of-meter interconnection and market-registration requirements.
- **First encountered**: [[projects/2026-04-21-seasonal-bess-deployments/README]]
- **Related concepts**: [[interconnection-constrained-pilot]], [[seasonal-bess-rental]]
- **Key insight**: Non-export operation is often the fastest path for seasonal deployments because it keeps the permission problem local and distribution-facing.
- **Date added**: 2026-04-21

## Capacity-Tag Peak Shaving
- **Definition**: Using storage or load control to reduce a customer's load during system coincident peaks or capacity-tag-setting intervals, lowering future capacity or transmission charges.
- **First encountered**: [[projects/2026-04-21-seasonal-bess-deployments/README]]
- **Related concepts**: [[seasonal-exposure-management]], [[storage-value-stack]]
- **Key insight**: Capacity-tag savings can make seasonal storage valuable even when wholesale energy arbitrage is weak.
- **Date added**: 2026-04-21

## Rush Multiplier (MV/HV Emergency Repair)
- **Definition**: The cost ratio between an emergency MV/HV repair/replacement and the same scope executed on a planned procurement timeline. Captures equipment premium, expedited logistics, labor overtime, permit expediting, air freight, and bridge-equipment rental.
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[time-cost-per-day]], [[bridge-equipment-rental]], [[lpt-lead-time]]
- **Key insight**: The "2-3x" contact claim is directionally correct but ranges 1.2-5x depending on spare availability, transport mode, labor regime, and compliance requirements.
- **Date added**: 2026-04-21

## Time Cost Per Day (Facility Downtime)
- **Definition**: The dollar-per-day a facility loses while MV/HV equipment is out of service, composed of foregone revenue, SLA/PPA penalties, regulatory penalties, and downstream damage. Segment-specific and usually dwarfs repair cost.
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[rush-multiplier-mv-hv-emergency-repair]], [[bridge-equipment-rental]]
- **Key insight**: Time is the only irreducible scarce variable; every other component (equipment, labor, logistics, price) can be substituted.
- **Date added**: 2026-04-21

## Bridge Equipment Rental
- **Definition**: Temporary MV/HV capability — mobile substation, trailer-mounted transformer, switchgear skid, mobile generator — rented to span the gap between a failure and a permanent repair/replacement.
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[rush-multiplier-mv-hv-emergency-repair]], [[time-cost-per-day]], [[mobile-substation]]
- **Key insight**: Bridge equipment allows "rent while repairing at normal pace" as an economic alternative to "pay to rush the repair"; the choice is set by `time_cost_per_day` vs rush premium.
- **Date added**: 2026-04-21

## LPT Lead Time
- **Definition**: Calendar time from customer order of a Large Power Transformer (>=100 MVA) to delivery. Reflects engineering design, steel/copper procurement, core/winding build, tank assembly, test, and transport.
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[goes-supply]], [[rush-multiplier-mv-hv-emergency-repair]]
- **Key insight**: North America LPT lead time averages 128 weeks (Wood Mackenzie Q2 2025), up from ~7-14 months pre-COVID; this single number drives most of the emergency-response economics.
- **Date added**: 2026-04-21

## GOES Supply (Grain-Oriented Electrical Steel)
- **Definition**: A specialty electrical steel produced with oriented grains to minimize core losses; essential to transformer cores. Single North American producer is Cleveland-Cliffs (formerly AK Steel).
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[lpt-lead-time]], [[section-232-tariffs]], [[baba-compliance]]
- **Key insight**: GOES is a single-point-of-failure in the US transformer supply chain; tariff and trade policy on GOES and its derivatives directly move transformer price and availability.
- **Date added**: 2026-04-21

## Section 232 Tariffs (Grid Equipment)
- **Definition**: National-security tariffs on steel, aluminum, and copper imports and derivatives. April 2026 restructuring set 50% on primary metal, 25% on derivatives, with a temporary 15% carve-out for grid equipment through 2027.
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[baba-compliance]], [[feoc-sourcing-restriction]], [[goes-supply]]
- **Key insight**: Section 232 and its electrical-steel-derivative inclusion close USMCA loopholes; emergency imports now carry 15-50% tariff exposure.
- **Date added**: 2026-04-21

## BABA Compliance (Build America Buy America)
- **Definition**: IIJA-mandated domestic content preference for federally funded infrastructure: US final assembly plus >55% domestic component cost. Phased implementation across DOE, FHWA, and other agencies.
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[section-232-tariffs]], [[feoc-sourcing-restriction]], [[lpt-lead-time]]
- **Key insight**: BABA binds federally funded emergency procurement to a narrower, more expensive, and slower supplier pool; waivers exist but are slow and discretionary.
- **Date added**: 2026-04-21

## FEOC Sourcing Restriction
- **Definition**: Foreign Entity of Concern equipment restriction under OBBBA (2025) for clean-energy projects claiming tax credits. Requires a percentage of non-FEOC content that escalates through 2030.
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[baba-compliance]], [[section-232-tariffs]]
- **Key insight**: FEOC adds a third compliance layer on top of BABA and Section 232; emergency replacements on subsidized projects cannot freely draw from Chinese or some Korean suppliers.
- **Date added**: 2026-04-21

## Mobile Substation
- **Definition**: Trailer-mounted substation package combining HV/MV breakers, transformer, protection, controls, AC/DC auxiliary, cables and reels. Sized typically 25-50 MVA up to 138-230 kV.
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[bridge-equipment-rental]], [[rush-multiplier-mv-hv-emergency-repair]]
- **Key insight**: Availability of mobile substations is the primary lever that lets a facility "bridge" rather than "rush"; rental markets clear in 24-72 hours to 138 kV and are thin above 230 kV.
- **Date added**: 2026-04-21

## Spare Pooling Program
- **Definition**: Industry-coordinated inventory-sharing arrangement for long-lead T&D equipment. Includes EEI's STEP (presidentially-triggered), NATF's RESTORE, SpareConnect (informal), and Grid Assurance (private subscription).
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[lpt-lead-time]], [[mobile-substation]]
- **Key insight**: Spare pools cover a narrow trigger set (terrorism, catastrophic events); they do not substitute for private emergency-response capacity for most mid-tier facilities.
- **Date added**: 2026-04-21

## PPA Availability Guarantee
- **Definition**: A contractual commitment in a power purchase agreement (usually 90-95% mechanical availability after excluded hours) whose shortfall is compensated by a liquidated-damages formula against a reference $/MWh.
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[time-cost-per-day]], [[rush-multiplier-mv-hv-emergency-repair]]
- **Key insight**: For renewables, PPA availability guarantees — not just lost energy revenue — are a major component of `time_cost_per_day` during an MV/HV emergency.
- **Date added**: 2026-04-21

## Data Center SLA Credit Stack
- **Definition**: Colocation service-level-agreement penalty structure combining per-event service credits (often 1/30 MRC), uptime deviation credits (hyperscale: 25-500% of MBR), and chronic-outage termination rights.
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[time-cost-per-day]], [[rush-multiplier-mv-hv-emergency-repair]]
- **Key insight**: Hyperscale colocation SLA exposure can exceed monthly customer MRC, making MV/HV outages existential rather than merely expensive.
- **Date added**: 2026-04-21

## Equipment Breakdown Insurance
- **Definition**: Property insurance line covering sudden and accidental breakdown of electrical, mechanical, or pressure equipment, including MV/HV transformers and switchgear; typically bundled with business interruption coverage.
- **First encountered**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Related concepts**: [[time-cost-per-day]], [[bridge-equipment-rental]]
- **Key insight**: Carriers (FM Global, HSB, Zurich, AIG, Travelers) intermediate 30-60% of MV/HV emergency-response dollar flow; the carrier, not the facility, is often the real buyer.
- **Date added**: 2026-04-21

## Quote Cycle Compression
- **Definition**: Reducing the elapsed time from an inbound temporary-power request to a credible, technically scoped, commercially actionable quote by standardizing intake, prequalifying suppliers, and shortening engineering / logistics coordination loops.
- **First encountered**: [[projects/2026-04-23-pwron-five-use-cases-strategic-synthesis/README]]
- **Related concepts**: [[bridge-equipment-rental]], [[time-cost-per-day]]
- **Key insight**: In temporary MV/HV markets, the commercial opportunity is often faster coordination rather than pure inventory discovery.
- **Date added**: 2026-04-23

## Critical-Load Power Timing Risk
- **Definition**: The risk that a facility loses money because usable power is unavailable on the customer's needed timeline, whether due to failure, maintenance, interconnection delay, energization delay, or seasonal overload.
- **First encountered**: [[projects/2026-04-23-pwron-five-use-cases-strategic-synthesis/README]]
- **Related concepts**: [[bridge-equipment-rental]], [[time-cost-per-day]], [[seasonal-exposure-management]]
- **Key insight**: Bridge-power demand is broader than emergency repair; many customers pay because permanent power is late, not only because equipment failed.
- **Date added**: 2026-04-23

## Contract Substitution Risk
- **Definition**: The risk that a temporary replacement asset cannot legally or commercially stand in for a failed asset under an existing interconnection agreement, market registration, warranty, or offtake contract.
- **First encountered**: [[projects/2026-04-23-pwron-five-use-cases-strategic-synthesis/README]]
- **Related concepts**: [[temporary-bess-pilot]], [[interconnection-constrained-pilot]], [[storage-value-stack]]
- **Key insight**: For failed utility-scale BESS assets, the hard problem is often not hardware availability but whether a substitute asset can count.
- **Date added**: 2026-04-23

## Decision-Grade Pilot
- **Definition**: A pilot deployment designed to answer a specific operational or investment question with enough real-world evidence to support a go / no-go decision, rather than a generic demonstration.
- **First encountered**: [[projects/2026-04-23-pwron-five-use-cases-strategic-synthesis/README]]
- **Related concepts**: [[temporary-bess-pilot]], [[storage-value-stack]], [[seasonal-exposure-management]]
- **Key insight**: Paid pilots are commercially viable mainly when they solve an immediate operating problem and produce decision-grade evidence as a byproduct.
- **Date added**: 2026-04-23
