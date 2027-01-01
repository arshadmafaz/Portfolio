// One entry per product. Keep published IDs stable. Add dated documentation revisions newest first.
// Each step has a heading, a sample value, and guidance. Only add links intended for public visitors.
const catalogue=[
{ id:'projectm360',name:'ProjectM 360',category:'Delivery',color:'#60e3cf',icon:'M3 19V5l9 10 9-10v14M8 17l4 4 8-10',caption:'Project management & delivery governance',
intro:'Follow a project from sales handover to closure. See who owns each decision, what to prepare and which evidence to retain across 110 steps and eight phases.',
sample:'Prepare a work breakdown structure',steps:[
['Confirm scope','Agreed deliverables','Start with the approved scope. For each deliverable, record the acceptance criteria and identify who will sign it off.'],
['Build the WBS','Step 3.4 · Planning','Break deliverables into activities. Link each activity to an owner and predecessor, then check for missing work.'],
['Review coverage','WBS activity list','Trace each deliverable to a task and a milestone before submitting the schedule for baseline approval.']],
links:[['Documentation hub','/projectm360/'],['Interactive guide','/projectm360/ProjectM360_Lifecycle_Navigator_v1.2.html'],['WBS preparation','/projectm360/wbs-3-4.html']],
history:[['1.2','Phase and step links, including a return to the documentation hub.'],['1.1','Dark slate-blue interface and print layout.'],['1.0','Offline lifecycle guide with bookmarks and reading progress.']]},
{ id:'hse360',name:'HSE 360',category:'Safety & training',color:'#8fe0a4',icon:'M12 2L3 6v6q1 7 9 10 8-3 9-10V6zM8 12l3 3 5-6',caption:'Health, safety & environment',
intro:'Give site teams a clear record of reported hazards, corrective actions and closure evidence. Supervisors can see which actions still need verification.',
sample:'Track a reported observation',steps:[
['Record a finding','Observation 018','Capture the location, date and observation. Include the original report so reviewers can trace the finding.'],
['Assign an action','Facilities team','Give the action a named owner and a review date. Record the agreed corrective work and any dependencies.'],
['Verify closure','Evidence pending','Review the evidence against the finding. Keep the action open if the reviewer needs more information.']],
history:[['1.0','Hazard reporting, action ownership and closure evidence.']]},
{ id:'hset360',name:'HSET 360',category:'Safety & training',color:'#ffca78',icon:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8',caption:'Training & competency management',
intro:'Connect course planning, attendance, assessments and certificates so coordinators can identify missing qualifications and upcoming renewals.',
sample:'Follow a training cohort',steps:[
['Plan a course','12 learners','Select a course, trainer and session. Confirm which learners need the training and check their eligibility.'],
['Record attendance','11 present','Reconcile the roster with attendance. Record assessment results separately so attendance alone does not imply competence.'],
['Review renewals','10 certificates','Check completion criteria before issuing certificates. Track expiry dates and follow up on remaining learners.']],
history:[['1.0','Course setup, learner participation and qualification tracking.']]},
{ id:'procureiq',name:'ProcureIQ',category:'Commercial',color:'#bdaaff',icon:'M4 20V9h4v11zM10 20V4h4v16zM16 20v-7h4v7z',caption:'AI-assisted procurement decisions',
intro:'Compare supplier offers against budget, delivery and warranty requirements. Explore how changing priorities affects the recommendation for a review committee.',
sample:'Compare 50 laptop offers',steps:[
['Define requirements','50 laptops','Document the required specifications, delivery deadline and warranty. Separate mandatory criteria from preferences.'],
['Compare offers','5 days earlier','Check which suppliers meet the minimum requirements. Compare the delivery advantage against the total premium.'],
['Justify the choice','QAR 2,000 per day','A QAR 10,000 premium for five days costs QAR 2,000 per day across the fleet. Document the value of avoiding delay before recommending an award.']],
links:[['Interactive case study','/procureiq.html'],['Procurement demo','https://procureiq-agent.vercel.app/#demo']],
history:[['1.0','Supplier comparison and delivery premium case study.']]},
{ id:'bcplanner',name:'BC Planner',category:'Strategy',color:'#69cafa',icon:'M3 20h18M5 16l5-6 4 3 6-9M15 4h5v5',caption:'Strategic engagement planning',
intro:'Compare ways to structure a business engagement. Make the assumptions behind each option visible before discussing the recommendation with decision makers.',
sample:'Compare engagement options',steps:[
['Set the objective','Service launch','Define the business outcome, time horizon and constraints that every option must address.'],
['Assess options','Pilot or full rollout','Compare the resources, commitments and uncertainties of a limited pilot and a wider launch using the same assumptions.'],
['Prepare a decision','Option report','Summarize the trade-offs, identify missing information and record the decision that management needs to make.']],
history:[['1.0','Engagement objectives, options and decision reporting.']]},
{ id:'quote360',name:'Quote 360',category:'Commercial',color:'#f5a2ad',icon:'M5 2h10l4 4v16H5zM14 2v5h5M8 11h8M8 15h8M8 19h4',caption:'Quotation & pricing management',
intro:'Prepare quotations from a product catalogue and keep revisions in a quotation register. Check quantities, pricing tiers and recurring charges before sharing an offer.',
sample:'Prepare a customer quotation',steps:[
['Select items','18 units','Choose the relevant catalogue entries, quantities and options. Check whether a volume tier applies.'],
['Review pricing','Year 1 and renewal','Compare the initial total with ongoing maintenance charges. Confirm validity dates and any exclusions.'],
['Record the revision','Quotation 004 · Rev 2','Review the export and keep a traceable copy of each version in the quotation register.']],
history:[['1.0','Catalogue selection, pricing review and quotation revisions.']]},
{ id:'oppoman360',name:'OppoMan360',category:'Commercial',color:'#65d9ed',icon:'M2 4h20l-8 10v6l-4 2v-8zM6 9h12',caption:'Opportunity & tender management',
intro:'Follow a sales opportunity from qualification to proposal submission. Keep bid requirements, responsibilities and deadlines visible across the commercial team.',
sample:'Coordinate a tender response',steps:[
['Qualify the lead','Opportunity 027','Capture the customer need, submission deadline and commercial fit. Identify who can make the bid decision.'],
['Plan the response','3 workstreams','Assign technical, commercial and administrative requirements. Track clarifications and review dates.'],
['Confirm submission','Receipt required','Check the final proposal against the tender requirements and retain the submission acknowledgement for follow-up.']],
history:[['1.0','Opportunity qualification, bid planning and submission records.']]},
{ id:'vadoc360',name:'VADoc 360',category:'Governance',color:'#f7bd65',icon:'M4 3h15v8M4 3v18h7M8 7h7M8 11h4M21 14l-5-2-5 2v3q1 4 5 5 4-1 5-5z',caption:'Vulnerability assessment documentation',
intro:'Organize assessment findings, remediation ownership and supporting evidence. Reviewers can trace a reported issue through to its closure decision.',
sample:'Document a remediation review',steps:[
['Register the finding','Finding 032','Record the assessment reference and the approved summary. Keep sensitive material in the authorized evidence repository.'],
['Track remediation','Review scheduled','Assign an accountable owner, record the target date and link the corrective action to the finding.'],
['Record verification','Reviewer decision','Capture the reviewer’s conclusion and evidence reference. Keep unresolved findings open for follow-up.']],
history:[['1.0','Finding records, remediation tracking and verification evidence.']]}
];

// Public review questions accompany each documented workflow.
const reviews={
 projectm360:['Has the customer agreed to the deliverables and exclusions?','Does every work package have an owner and completion criterion?','Can the reviewer trace every deliverable to a milestone?'],
 hse360:['Can the reviewer identify the finding and its source?','Has the owner accepted the action and target date?','Does the closure record identify who verified the work?'],
 hset360:['Do the prerequisites match each learner’s assigned role?','Are absences and assessment results recorded separately?','Who needs a resit, make-up session or renewal reminder?'],
 procureiq:['Which requirements would disqualify an offer?','What changes if delivery is weighted more than price?','Would the cost of waiting exceed QAR 2,000 per day?'],
 bcplanner:['What outcome would make the engagement worthwhile?','Does the comparison use the same assumptions for both options?','Which uncertainty would change the preferred option?'],
 quote360:['Do the quantities match the customer request?','Are recurring charges separate from one-time costs?','Can the recipient identify the current revision and validity date?'],
 oppoman360:['Who can authorize the bid and by what date?','Is every mandatory requirement assigned to a contributor?','Is the submission receipt linked to the final approved proposal?'],
 vadoc360:['Is the finding linked to the authorized assessment?','Can the owner show when the correction was completed?','Has an independent reviewer documented the closure decision?']
};
