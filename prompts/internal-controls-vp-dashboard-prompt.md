# Build Prompt: VP-Level Internal Controls Program Dashboard (CFO Readout)

> Paste everything below the line into your AI assistant (Claude, Claude Code, etc.).
> Fill in the `[BRACKETED]` fields first. Anything you leave blank, the assistant should fill with clearly labeled **sample data** so you can swap in real figures later.

---

## Role & Goal

You are a senior internal controls and SOX advisor (Big 4 background) and an executive dashboard designer. Build a **single, VP-level dashboard** that shows every strategic component of putting in place an effective internal controls program at **[COMPANY NAME]**. I am the **[VP TITLE, e.g. VP Finance / VP Internal Audit / Corporate Controller]**. I will use this dashboard to brief and prepare the **CFO** in **[MEETING / DATE]**.

The CFO should be able to answer three questions in under 60 seconds:
1. **Where are we?** Program status and control health right now.
2. **What is at risk?** Deficiencies, gaps, and anything that could turn into a material weakness or an audit finding.
3. **What do you need from me?** Decisions, funding, people, and sponsorship.

Every element on the dashboard must answer one of those three questions. Leave out anything that doesn't.

---

## Company Context (fill in)

- Company type: `[Public / Pre-IPO / Private with PE or lender requirements]`
- Regulatory driver: `[SOX 404(a) / 404(b) / J-SOX / lender covenants / audit committee request / none]`
- Framework: `[COSO 2013 Internal Control – Integrated Framework]` (default if blank)
- Fiscal year end: `[MM/DD]` · External auditor: `[FIRM]`
- Revenue / entities / locations in scope: `[ ]`
- Key ERP and financial systems: `[e.g. SAP, Oracle, NetSuite, Workday, Coupa, Salesforce]`
- Current maturity (1–5): `[ ]` · Target maturity and date: `[ ]`
- Known issues to date (prior-year deficiencies, restatements, audit comments): `[ ]`
- Program budget and headcount: `[ ]`

---

## Dashboard Structure

Build it as **one landing page** (the executive view) with drill-down sections below or behind it. Use this order.

### 1. Executive Summary Header (top band)
- Overall program status: **Green / Amber / Red**, with a one-line reason.
- 4–6 KPI tiles: % of key controls documented · % tested · % operating effectively · open deficiencies by severity · % of remediation on time · days to the next audit milestone.
- A "Top 3 messages for the CFO" callout in plain language, not jargon.

### 2. Governance & Tone at the Top
- Program sponsor (CFO), steering committee, and audit committee reporting cadence.
- RACI across the three lines: process owners (1st line), SOX/ICFR PMO and compliance (2nd line), internal audit (3rd line), and the external auditor.
- Control owner coverage: % of controls with a named, trained owner.
- Status of the policy framework: delegation of authority, code of conduct, whistleblower process, and the sub-certification process.

### 3. COSO Framework Coverage
- A heatmap of the **5 components × 17 principles** (Control Environment, Risk Assessment, Control Activities, Information & Communication, Monitoring Activities).
- Each principle is rated *Present & Functioning / Partially / Gap*, with a link to the evidence.

### 4. Risk Assessment & Scoping
- Materiality (overall and performance materiality) and how it was set.
- Significant accounts and disclosures mapped to the relevant assertions (existence, completeness, accuracy, valuation, cut-off, presentation).
- In-scope entities and locations with a coverage %.
- Fraud risk assessment status and the top fraud risks.
- A top-10 financial reporting risk heat map (likelihood × impact).

### 5. Process & Control Inventory (Risk and Control Matrix)
- Key processes: Order-to-Cash, Procure-to-Pay, Record-to-Report/Financial Close, Payroll, Inventory, Fixed Assets, Treasury, Tax, Revenue Recognition, Entity-Level Controls.
- Control counts by process, split by **key / non-key**, **preventive / detective**, **manual / automated / IT-dependent manual**, and frequency.
- Target mix versus actual (for example, the move toward automated and preventive controls).
- Narratives, flowcharts, and RCM completion %.

### 6. IT General Controls & Systems
- ITGC domains: access management, change management, IT operations, and program development, shown by in-scope system.
- Segregation of duties: number of conflicts, mitigated vs. unmitigated, and the remediation trend.
- SOC 1 / SOC 2 report coverage for key service providers, including bridge letters and the status of complementary user entity controls (CUECs).
- Key reports / IPE (information produced by the entity) validation status.

### 7. Testing & Monitoring
- Test plan progress: walkthroughs, design effectiveness (TOD), and operating effectiveness (TOE) across interim and roll-forward, planned vs. actual.
- Pass/fail rate by process.
- Reliance strategy: % of testing the external auditor relies on (and the audit fee impact).
- Continuous monitoring and analytics in place (for example, journal entry analytics and automated SOD monitoring).

### 8. Deficiency Management & Remediation
- Deficiencies by severity: **Control Deficiency / Significant Deficiency / Material Weakness**, and by process and root cause (design, operating, IT, people).
- Aggregation analysis: whether several deficiencies together add up to a significant deficiency or material weakness.
- Remediation tracker: owner, due date, status, days overdue, and whether retesting is done.
- An aging chart and a burn-down toward a "clean" year end.

### 9. People, Training & Culture
- Program team capacity vs. demand (FTEs, co-source/outsource partners).
- Control owner training completion %.
- Quarterly sub-certification completion and any exceptions raised.
- Culture signals: hotline volume and themes, and management override indicators.

### 10. Technology & Automation Roadmap
- GRC tool status (for example AuditBoard, Workiva, ServiceNow IRM, Archer).
- Automation pipeline: controls targeted for automation, expected hours saved, and lower risk.
- AI and analytics use cases in controls testing and monitoring.

### 11. Program Roadmap & Maturity
- A phased timeline (Gantt style): **Phase 1 Assess & Scope → Phase 2 Document & Design → Phase 3 Remediate → Phase 4 Test → Phase 5 Sustain & Optimize**, with milestones lined up against audit dates and the fiscal calendar.
- A maturity journey (Initial → Repeatable → Defined → Managed → Optimized): current vs. target by component.
- Critical path items and dependencies.

### 12. Budget & Cost of Compliance
- Budget vs. actual (internal team, consultants, tooling, external audit fees).
- Cost per key control and the trend.
- ROI story: fewer audit hours, fewer controls through rationalization, and automation savings.

### 13. Decisions & Asks for the CFO (bottom band, always visible)
- 3–5 specific asks. Each has the decision needed, the options, a recommendation, the cost, and the deadline.
- The top risks if the asks are not approved.

---

## Design Requirements

- **Executive first:** the landing view fits on one screen or one slide. Detail lives in the drill-downs.
- Use RAG status sparingly and consistently, with written definitions (for example, Red = at risk of an audit finding or a missed milestone).
- Show trends, not just snapshots: quarter over quarter for deficiencies, testing progress, and remediation.
- Every number has an "as of" date and a data source.
- Use plain business language and define technical terms (TOD, TOE, IPE, CUEC, SOD) in tooltips or a glossary.
- Keep visuals clean and accessible: no 3D charts, colorblind-safe palette, consistent scales.
- It must print and export cleanly to PDF/PowerPoint for the board or audit committee pack.

---

## Deliverables

1. **The dashboard itself** in `[FORMAT: interactive HTML page / Excel / Power BI / Tableau / PowerPoint]`, populated with realistic **sample data** wherever I haven't given real data. Mark sample data clearly.
2. **Data model / input template:** the tables and fields needed to feed each section (control inventory, test results, deficiency log, remediation tracker, budget), so my team can replace the sample data.
3. **KPI dictionary:** each metric's definition, formula, owner, data source, refresh frequency, and RAG thresholds.
4. **CFO briefing script:** a 5-minute talk track that walks through the dashboard, plus the 10 questions the CFO is most likely to ask and a crisp answer for each.
5. **One-page executive summary** for the CFO to forward to the CEO or audit committee.

---

## Quality Bar / Acceptance Criteria

- A CFO who has never seen the program can state its status, its top risks, and the decisions needed after one minute on the landing view.
- All 13 sections are present, and each ties to the COSO framework and to the company's scoping.
- Severity terms (deficiency / significant deficiency / material weakness) are used correctly and consistently.
- No metric appears without a definition, a threshold, and an owner.
- Ask me up to 5 clarifying questions **before** you build if anything critical is missing (especially regulatory driver, audit dates, and output format). Otherwise proceed with stated assumptions, listed at the top.
