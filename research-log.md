# Research Log

Chronological record of all research projects. Append new entries at the end after completing a project.

Each entry links to the project folder and captures key findings so future research can build on past work.

## Entry Format

Use this structure for each entry:

```
## YYYY-MM-DD: Topic Title
- **Question**: The research question
- **Framework**: Which type from [[research-frameworks]] (Verification / Causal / Scenario / Decision)
- **Depth**: Quick Scan / Standard / Deep Dive
- **Lenses applied**: which lenses were used
- **Key findings**: 2-3 bullet summary of the most important insights
- **Key tension**: the most productive contradiction between lenses
- **Open questions**: top 1-2 unresolved questions (seeds for future research)
- **Project folder**: [[projects/YYYY-MM-DD-topic-slug/README]]
- **Concepts added**: list of new concepts appended to [[concepts]]
- **Data points added**: count of new entries in [[data-points]]
```

---

<!-- Append new entries below this line -->

## 2026-04-21: BESS Market Testing / Pilot Deployments
- **Question**: Is there demand in the United States for short-term physical BESS pilot deployments that help site owners validate economics, operations, and integration before committing to permanent buildouts?
- **Framework**: Decision Support, with Verification and Contrarian stress-testing.
- **Depth**: Standard Research
- **Lenses applied**: technical, economic, historical, geopolitical, contrarian, first-principles
- **Key findings**:
  - The market exists, but it is narrower than a broad "try before build" thesis. Demand is strongest where a temporary BESS solves an immediate operating problem and produces data as a byproduct.
  - Existing utility-scale PV+BESS retrofit pilots are structurally difficult because PPA amendments, interconnection, metering, dispatch rights, and market registration are the binding constraints.
  - Best ICPs are rural co-ops/municipals, public infrastructure campuses, peaky C&I, EV charging depots, and data centers with specific backup/grid-support questions.
- **Key tension**: Operators value real-world data, but for utility-scale PV+BESS the bankable decision inputs are often modeling, offtake, interconnection rights, and warranties rather than a short physical pilot.
- **Open questions**: Willingness-to-pay for pure information value; how often temporary BESS can be added to existing PV sites without interconnection restudy.
- **Project folder**: [[projects/2026-04-21-bess-market-testing-pilots/README]]
- **Concepts added**: Temporary BESS Pilot; Decision-Grade Storage Validation; Hybrid PV+BESS PPA Amendment; Storage Value Stack; Interconnection-Constrained Pilot
- **Data points added**: 10

## 2026-04-21: Seasonal BESS Deployments
- **Question**: Is there demand in the United States for seasonal BESS rental deployments that let site operators use temporary storage for specific months to capture favorable pricing or mitigate unfavorable seasonal conditions without permanent installation?
- **Framework**: Decision Support, with Verification and Contrarian stress-testing.
- **Depth**: Standard Research
- **Lenses applied**: technical, economic, historical, geopolitical, contrarian, first-principles
- **Key findings**:
  - Seasonal BESS rental is real but narrow; it pencils first as behind-the-meter or utility-controlled seasonal exposure management, not pure ISO merchant arbitrage.
  - Strongest use cases are C&I/co-op/municipal demand-charge and capacity-tag reduction, distribution deferral, and resilience; ERCOT merchant rental is possible but not reliably bankable.
  - MISO summer capacity is one of the clearest ISO seasonal signals, but access likely requires an LSE, utility, or aggregator channel partner.
- **Key tension**: ISO seasonal stress is technically visible, but the customer's monetizable exposure and permission stack determine whether a temporary BESS can capture it.
- **Open questions**: Real all-in day-rate for MW-scale mobile BESS; whether non-export temporary BESS approvals can be standardized under 30-60 days; audited customer savings after forecast errors.
- **Project folder**: [[projects/2026-04-21-seasonal-bess-deployments/README]]
- **Concepts added**: Seasonal BESS Rental; Seasonal Exposure Management; Non-Export Temporary BESS; Capacity-Tag Peak Shaving
- **Data points added**: 7

## 2026-04-21: MV/HV Emergency Repair - Economics and Pain Points
- **Question**: Across USA facility types, what is the true economic and operational pain of unplanned MV/HV equipment failures, what do customers pay in direct and indirect costs during emergency repairs, and which segments are the most attractive ICPs for an emergency-response product or service?
- **Framework**: Decision Support, with Verification on the "2-3x rushed deployment" claim and Contrarian stress-testing of segment pain rankings.
- **Depth**: Standard Research
- **Lenses applied**: technical, economic, historical, geopolitical, contrarian, first-principles
- **Key findings**:
  - Downstream economic losses (PPA penalties, SLA credits, production loss, regulatory exposure) vastly exceed the direct MV/HV repair bill; time-to-restore is the scarce variable.
  - Lead times (LPT 128 weeks, GSU 143-144, MV switchgear 26-32, GIS 12-18 months) plus the April 2026 Section 232 / BABA / FEOC compliance stack make every uncovered failure a bridging-or-bust decision.
  - The "2-3x rush multiplier" is directionally correct, with realistic range 1.2-5x; total US MV/HV emergency-response spend ~$0.5-4B/year with third-party-addressable wedge ~$150M-$2B/year concentrated in mid-tier IPPs, mid/enterprise DCs, mid-industrials, and commercial real estate; insurance carriers intermediate 30-60% of the dollar flow.
- **Key tension**: Economic lens shows high WTP across segments; contrarian lens shows incumbents (utility mutual aid, hyperscaler captive stacks, insurance panels) already intermediate most of that WTP, so the addressable wedge is narrower and must be won through insurance/subscription channels rather than spot service.
- **Open questions**: Granular insurance-claim distribution by segment; actual rush-vs-planned multiplier distribution across 50+ real projects; velocity of BABA waivers in emergencies; voltage classes where mobile substation rental supply is thin (especially 230 kV+).
- **Project folder**: [[projects/2026-04-21-mv-hv-emergency-repair-economics/README]]
- **Concepts added**: Rush Multiplier; Time Cost Per Day; Bridge Equipment Rental; LPT Lead Time; GOES Supply; Section 232 Tariffs; BABA Compliance; FEOC Sourcing Restriction; Mobile Substation; Spare Pooling Program; PPA Availability Guarantee; Data Center SLA Credit Stack; Equipment Breakdown Insurance
- **Data points added**: 14

## 2026-04-23: PwrOn Deep Research Brief - Five Use Cases + Strategic Synthesis
- **Question**: Across five U.S. temporary-power use cases adjacent to PwrOn's current focus, which one or two should the company prioritize in the next six months, and where is current bridge-power / edge-AI framing stronger than the underlying evidence?
- **Framework**: Decision Support, with verification and contrarian stress-testing.
- **Depth**: Deep Dive
- **Lenses applied**: technical, economic, historical, geopolitical, contrarian, first-principles
- **Key findings**:
  - The strongest near-term wedge is not five markets; it is one combined wedge: MV/HV bridge power for outages, repair delays, and energization gaps, with Parts 1 and 2 effectively collapsing into the same GTM motion.
  - Seasonal mobile BESS is the most credible BESS-adjacent adjacency, but it is still narrower than the bridge-power case and works best for behind-the-meter or utility-controlled seasonal exposure management rather than pure merchant trading.
  - The evidence supports bridge power more than it supports an edge-AI / hyperscaler-specific wedge; the better framing is critical-load operators with power-timing risk.
- **Key tension**: The loudest market story points to data centers and utility-scale BESS substitution, but the strongest evidence points to mid-tier operators with expensive downtime and fragmented temporary-equipment procurement.
- **Open questions**: Where rental supply is truly thin by voltage class; who really owns the emergency bridge-power decision in mid-market cases; whether private storage-substitution activity is more real than the public record shows.
- **Project folder**: [[projects/2026-04-23-pwron-five-use-cases-strategic-synthesis/README]]
- **Concepts added**: Quote Cycle Compression; Critical-Load Power Timing Risk; Contract Substitution Risk; Decision-Grade Pilot
- **Data points added**: 7
