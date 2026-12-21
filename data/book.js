/* Generated from the manuscript (blocks.json) by gen.py. Do not edit by hand. */
window.BOOK = {
"parts": [
{
"id": "I",
"title": "Running Agents",
"deck": "How an agent actually executes: the loop, the team, the context, the memory, the tools and the state.",
"color": "#087068"
},
{
"id": "II",
"title": "Keeping Agents Safe and Reliable",
"deck": "What stops an agent from failing, leaking, overreaching or leaving work half-done.",
"color": "#4038c8"
},
{
"id": "III",
"title": "Intelligence and Knowledge",
"deck": "Choosing the right model for each job and connecting agents to what the company knows.",
"color": "#7838e8"
},
{
"id": "IV",
"title": "Seeing, Testing and Shipping",
"deck": "Proving what the agent did, measuring whether it is good, and releasing it safely.",
"color": "#c04008"
},
{
"id": "V",
"title": "Governance, Cost and Integration",
"deck": "Running agents within the rules, within budget and inside the existing enterprise.",
"color": "#b81038"
},
{
"id": "VI",
"title": "Advanced Patterns and Operations",
"deck": "Smarter reasoning techniques, day-two operations, and the full reference architecture.",
"color": "#0068a0"
}
],
"chapters": [
{
"n": 1,
"part": "I",
"title": "Agent Runtime and Execution Architecture",
"lessons": [
"An unbounded loop is a production incident waiting for a date. Limits are not a constraint on intelligence; they are what makes autonomy affordable.",
"Let the model think freely inside a state, and let code decide which states exist. A compliance officer can read a state diagram on one page.",
"For anything that waits on the outside world, persist and sleep. Compute should be spent on thinking, not on waiting."
],
"bottom": "A production runtime is bounded, persistent and replayable. Without those three properties, every other control in this book rests on sand."
},
{
"n": 2,
"part": "I",
"title": "Agent Orchestration and Coordination",
"lessons": [
"Narrow agents with few tools are more accurate than one broad agent. The router becomes the cheapest, most important model in the system.",
"Handoffs need limits and a clear owner, exactly like transfers in a human call centre.",
"When nobody knows which clue matters first, let specialists contribute to a shared picture instead of forcing a fixed order."
],
"bottom": "Design agent teams the way you design human teams: narrow roles, clear handoffs, one accountable owner, and a coordination style that fits the work."
},
{
"n": 3,
"part": "I",
"title": "Context Engineering and Context Management",
"lessons": [
"Decide in advance what may be cut and what may never be cut. Safety-critical facts should be immune to compression.",
"More context is not better context. Give the model what this step needs, and let it ask for more.",
"Raw data goes to storage. Distilled data goes to context."
],
"bottom": "Treat the context window as the agent's working desk: small, valuable and deliberately arranged. What is not on the desk does not exist."
},
{
"n": 4,
"part": "I",
"title": "Memory Architecture",
"lessons": [
"Memory of outcomes, not just actions, is what lets an agent learn. Bad precedents must be marked as bad.",
"Pick the store that matches the shape of the memory: facts by ID, meaning by vector, relationships by graph.",
"Agent memory is a cache of the enterprise, never the source of truth."
],
"bottom": "Give agents memory the way you would give a new employee a filing cabinet: labelled drawers, clear rules about what goes in, and a shredder."
},
{
"n": 5,
"part": "I",
"title": "Tool and Skill Management",
"lessons": [
"Retries are only safe when writes are idempotent. Make it a design rule, not a hope.",
"Keep legacy complexity in adapters. The model should see clean names, clear enums and helpful errors.",
"Generated code is untrusted code. Run it in a box with no way out."
],
"bottom": "Tools are the hands of the agent. Register them, check them, limit them and record them, and most of your safety problem is solved."
},
{
"n": 6,
"part": "I",
"title": "Agent State and Session Management",
"lessons": [
"When 'why' matters as much as 'what', store the history, not just the latest value.",
"Whenever two actors can touch the same record, assume they will, and design for it.",
"The system of record always wins. Reconciliation is how you find out where it disagrees."
],
"bottom": "State is the agent's memory of where it is in the work. Persist it, version it and reconcile it, and long-running agents become safe."
},
{
"n": 7,
"part": "II",
"title": "Reliability and Fault Tolerance",
"lessons": [
"Share infrastructure, never share failure. Give every workload a wall.",
"Write the degraded script before the outage, and have clinicians approve it."
],
"bottom": "Failures are certain; outages are optional. Breakers, fallbacks and bulkheads make the difference."
},
{
"n": 8,
"part": "II",
"title": "Security, Identity and Access Control",
"lessons": [
"Standing privilege for agents is the attack surface. Just-in-time access removes most of it.",
"Isolation must be enforced by the platform, not requested in a prompt."
],
"bottom": "Give agents identities, not keys. Scope every action to one person, one task and a few minutes."
},
{
"n": 9,
"part": "II",
"title": "Guardrails and Policy Enforcement",
"lessons": [
"Rules that matter belong in code that can be tested, reviewed and versioned, not in prompts.",
"Some rules are about meaning, not keywords. Semantic guardrails check what a reply actually says."
],
"bottom": "Prompts ask; guardrails enforce. Put the strongest check where the agent acts."
},
{
"n": 10,
"part": "II",
"title": "Human-in-the-Loop and Approval Workflows",
"lessons": [
"Risk-based routing keeps people focused where judgement matters.",
"For fast, reversible actions, supervisory control beats per-action approval."
],
"bottom": "Put people where their judgement changes the outcome, and design the approval so they can actually judge."
},
{
"n": 11,
"part": "II",
"title": "Enterprise Workflow and Transaction Management",
"lessons": [
"Never write to a database and a message bus as two separate hopes. Make it one transaction.",
"Processes outlive releases. Version them like you version code."
],
"bottom": "Multi-system work must finish or undo. Sagas, outboxes and durable workflows make that a property of the system."
},
{
"n": 12,
"part": "II",
"title": "Multi-Tenant Enterprise Architecture",
"lessons": [
"Fairness must be engineered. Without quotas, the biggest tenant sets everyone's service level.",
"For the highest-risk tenants, the simplest argument to a regulator is 'nothing is shared'."
],
"bottom": "Share the infrastructure, never the data or the failure. Tenant context must reach every layer."
},
{
"n": 13,
"part": "III",
"title": "Model Management and LLM Routing",
"lessons": [
"Routing is a compliance control, not just a cost lever. Put data classification in the routing rules.",
"Treat a prompt change like a code change and a model upgrade like a dependency upgrade: tested, versioned and reversible."
],
"bottom": "Route by task, cost, latency and data rules through one gateway. Model choice becomes a setting, not a rewrite."
},
{
"n": 14,
"part": "III",
"title": "RAG and Enterprise Knowledge Integration",
"lessons": [
"Enterprise text is full of codes and IDs. Use keyword and meaning together.",
"Real questions need several sources. Agentic RAG chooses them; naive RAG cannot."
],
"bottom": "Enterprise RAG is permissions, freshness and proof. The vector database is the easy part."
},
{
"n": 15,
"part": "IV",
"title": "Agent Observability and Distributed Tracing",
"lessons": [
"You cannot reduce a cost you cannot attribute. Tag every span.",
"Capture everything you need, and protect it as carefully as the source data."
],
"bottom": "Trace every run end to end. It is how you debug, how you control cost and how you answer the auditor."
},
{
"n": 16,
"part": "IV",
"title": "Agent Evaluation and Quality Engineering",
"lessons": [
"An LLM judge is a measuring instrument. Calibrate it like one.",
"For tool-using agents, how the answer was reached matters as much as the answer."
],
"bottom": "Measure answers and paths on real cases, gate every release on the numbers, and let production failures make the tests harder."
},
{
"n": 17,
"part": "IV",
"title": "Testing and Simulation Architecture",
"lessons": [
"Where mistakes are physical or expensive, test against a twin first.",
"Resilience you have not tested is resilience you do not have."
],
"bottom": "Test the cheap things constantly, simulate the dangerous things safely, and break your own system before someone else does."
},
{
"n": 18,
"part": "IV",
"title": "Deployment and Infrastructure Architecture",
"lessons": [
"Agents need canaries more than ordinary services: a prompt change can pass every test and still change behaviour.",
"Put cross-cutting controls in the platform, so no team can forget them."
],
"bottom": "Separate workloads, level the load, release gradually and keep a second region ready. Agents then scale without surprises."
},
{
"n": 19,
"part": "V",
"title": "Agent Governance and Compliance",
"lessons": [
"A kill switch you have never pulled is a hope, not a control.",
"If people can challenge a decision, record enough to explain it to them."
],
"bottom": "Know every agent, own every agent, explain every decision and be able to stop any agent in seconds."
},
{
"n": 20,
"part": "V",
"title": "Cost and Resource Optimization",
"lessons": [
"If the answer is not needed in seconds, do not pay for seconds.",
"Budgets should change behaviour gracefully, not switch the lights off."
],
"bottom": "Attribute every cost, use the cheapest capable model, send fewer tokens, and set budgets that change behaviour before they break it."
},
{
"n": 21,
"part": "V",
"title": "Event-Driven Agent Architecture",
"lessons": [
"Agents should react to meaningful business events, not to raw noise. Aggregate first.",
"CDC lets you make legacy systems event-driven without changing them."
],
"bottom": "Let business events wake your agents. Filter the noise, de-duplicate everything and make every reaction safe to repeat."
},
{
"n": 22,
"part": "V",
"title": "Agent Communication and Interoperability",
"lessons": [
"Expose each system once, with its controls built in, and let every agent connect the same way.",
"Cross-company agents need the same things as cross-company APIs: identity, contracts and patience."
],
"bottom": "Adopt shared protocols, wrap them in your own security, and integrations stop being projects."
},
{
"n": 23,
"part": "V",
"title": "Enterprise Data and Integration Layer",
"lessons": [
"Do not let legacy data models leak into your agents. Translate at the border.",
"Every fact needs one home. Agents should read and write it there."
],
"bottom": "A clean integration layer is what turns decades of enterprise systems into something an agent can use safely."
},
{
"n": 24,
"part": "VI",
"title": "Advanced Agent Execution Patterns",
"lessons": [
"Debate is valuable when you want to see the strongest case on each side, not just a verdict.",
"Factories make the safe way the easy way. Every agent inherits the controls."
],
"bottom": "Advanced reasoning is a dial, not a default. Turn it up where mistakes are expensive, and always set a stopping rule."
},
{
"n": 25,
"part": "VI",
"title": "Production Operations and Lifecycle Management",
"lessons": [
"SLOs turn 'is the agent good enough?' into a number that decides what the team works on next.",
"Continuity plans work only if people have practised them."
],
"bottom": "Operate agents as products: versioned, measured, reversible and rehearsed."
},
{
"n": 26,
"part": "VI",
"title": "The Reference Architecture: Putting It All Together",
"lessons": [
"The customer's identity, the tenant and the trace ID were set once at the edge and travel with every step.",
"Every decision is in one trace: context hash, model and prompt versions, policy decision, approver and payment reference. If the customer disputes it, the answer takes minutes.",
"Operations close the loop: every request makes the next release a little safer."
],
"bottom": "The model is the engine. The harness is the car. Build the car once, well, and every agent can drive safely."
}
],
"patterns": [
{
"num": "1.1",
"name": "Agent Execution Loop",
"kind": "Design Pattern",
"what": "The basic engine of every agent: build context, let the model choose an action, run it, record the result, and decide whether to go again.",
"practice": "Cartwheel's returns agent loops: read the request, look up the order, check the policy, issue the label, then stop when the customer has a return label.",
"industry": "RETAIL",
"use": "Any agent that uses tools or needs more than one step to finish a job.",
"watch": "A loop with no stop rule. Always pair it with caps on steps, time and spend.",
"gain": "Handles open-ended tasks without scripting every step.",
"pay": "Every extra lap costs time and tokens; needs limits.",
"pairs": [
"Bounded Execution Loop",
"Checkpoint and Resume",
"Context Assembly"
],
"ch": 1
},
{
"num": "1.2",
"name": "ReAct Execution Pattern",
"kind": "Algorithm / Technique",
"what": "The model alternates a short piece of reasoning ('I should check the merchant') with one action, then reads the result before deciding what to do next.",
"practice": "Meridian's fraud agent sees a flagged card payment, reasons that the device is new, checks device history, sees a mismatch, then checks recent password resets before deciding to block.",
"industry": "BANKING",
"use": "Exploratory tasks where each answer changes the next question: investigations, troubleshooting, research.",
"watch": "Repeating the same action when the result never changes. Detect duplicate calls and stop.",
"gain": "Adapts at every step to what it finds.",
"pay": "One model call per step; reasoning is spread across many calls.",
"pairs": [
"Agent Execution Loop",
"Bounded Execution Loop",
"Plan-and-Execute"
],
"ch": 1
},
{
"num": "1.3",
"name": "Plan-and-Execute Pattern",
"kind": "Algorithm / Technique",
"what": "A planner writes the full list of steps first. An executor then works through them, and the planner is called again only if a step fails or new facts appear.",
"practice": "Harborline's claims planner writes: verify policy, check coverage, estimate damage, check fraud, route. The plan is shown to the adjuster, then a cheaper model executes each step.",
"industry": "INSURANCE",
"use": "When the steps can be known up front, when cost matters, or when the plan itself should be reviewed.",
"watch": "Stale plans. Re-plan when a step returns something the plan did not expect.",
"gain": "Fewer expensive model calls; the plan is a reviewable artifact.",
"pay": "Less flexible when reality differs from the plan.",
"pairs": [
"Planner-Executor Pattern",
"ReWOO",
"Human Approval Gate"
],
"ch": 1
},
{
"num": "1.4",
"name": "Think-Act-Observe Pattern",
"kind": "Design Pattern",
"what": "Each step is split into three explicit phases, each logged separately: the reasoning, the action taken, and what was observed.",
"practice": "Northwind's coding agent logs 'Think: discharge note mentions sepsis', 'Act: search coding rules for sepsis', 'Observe: rule requires organism code'. Auditors read the three logs side by side.",
"industry": "HEALTHCARE",
"use": "Regulated work where you must show the reasoning behind each action, not just the final answer.",
"watch": "Logged 'thoughts' are a model's explanation, not proof. Pair with real evidence links.",
"gain": "Clear, auditable record of why each action happened.",
"pay": "More logging and storage; slightly slower steps.",
"pairs": [
"Agent Execution Tracing",
"Decision Provenance"
],
"ch": 1
},
{
"num": "1.5",
"name": "State Machine Pattern",
"kind": "Design Pattern",
"what": "The process is described as a set of states and allowed moves between them. The model works inside a state; only the harness moves the case to the next state.",
"practice": "A loan at Meridian must pass Identity Check before Credit Check, and Credit Check before Offer. The model cannot skip ahead because the move does not exist.",
"industry": "BANKING",
"use": "Any flow where order matters by law or policy, such as approvals before payments.",
"watch": "Too many states. If the diagram does not fit on a page, use a hierarchical machine.",
"gain": "Guaranteed order of steps; easy for compliance to read.",
"pay": "Less autonomy; states must be designed and maintained.",
"pairs": [
"Finite State Machine",
"State Transition Validation"
],
"ch": 1
},
{
"num": "1.6",
"name": "Finite State Machine (FSM)",
"kind": "Design Pattern",
"what": "The simplest state machine: a flat list of states, exactly one active at a time, with named events that move between them.",
"practice": "Riverton's permit agent: Submitted, Checking, Needs Info, Approved, Rejected. 'Documents received' moves Needs Info back to Checking.",
"industry": "PUBLIC SECTOR",
"use": "Small processes with a handful of stages and clear rules.",
"watch": "Hidden states inside prompts. Every real stage should be a declared state.",
"gain": "Simple to build, test and explain.",
"pay": "Becomes messy beyond 10 to 15 states.",
"pairs": [
"State Machine Pattern",
"Hierarchical State Machine"
],
"ch": 1
},
{
"num": "1.7",
"name": "Hierarchical State Machine",
"kind": "Design Pattern",
"what": "States can contain their own smaller state machines, which inherit rules from the parent, such as a deadline or a cancel path.",
"practice": "Northwind's 'Gather clinical data' state contains Labs, Imaging and Notes sub-states. A parent rule cancels all of them if the patient withdraws consent.",
"industry": "HEALTHCARE",
"use": "Large processes where some stages have many sub-steps.",
"watch": "Deep nesting. Two levels are usually enough.",
"gain": "Large flows stay readable; shared rules live once.",
"pay": "More complex to implement and test.",
"pairs": [
"State Machine Pattern",
"State Machine Workflow"
],
"ch": 1
},
{
"num": "1.8",
"name": "Runtime Isolation Pattern",
"kind": "Design Pattern",
"what": "Each agent run executes in its own sealed environment, such as a container, gVisor sandbox or micro-VM, so it cannot touch other runs or the host.",
"practice": "Ironforge's maintenance agent writes Python to analyse vibration data. Each run gets a micro-VM with no network, read-only data and a 60-second CPU limit.",
"industry": "MANUFACTURING",
"use": "When agents run generated code, open untrusted files, or handle data for different customers.",
"watch": "Shared temporary folders or caches that quietly break the isolation.",
"gain": "A bad or hijacked run cannot spread.",
"pay": "Start-up time and infrastructure cost per run.",
"pairs": [
"Tool Sandboxing",
"Multi-Tenant Runtime"
],
"ch": 1
},
{
"num": "1.9",
"name": "Multi-Tenant Runtime Pattern",
"kind": "Design Pattern",
"what": "One fleet of agent workers serves many customers or departments, with per-tenant queues, limits and identity on every run.",
"practice": "Lumen's wholesale platform runs agents for 40 smaller carriers on one cluster, with per-carrier queues and token quotas.",
"industry": "TELECOM",
"use": "Platforms serving many business units or customers where a fleet per tenant would be too costly.",
"watch": "Noisy neighbours. One tenant's spike must not slow the rest.",
"gain": "High utilisation and lower cost per tenant.",
"pay": "Isolation depends on every layer handling tenant ID correctly.",
"pairs": [
"Tenant Context Propagation",
"Fair Scheduling"
],
"ch": 1
},
{
"num": "1.10",
"name": "Stateless Agent Runtime",
"kind": "Architectural Style",
"what": "Workers keep nothing between requests. Everything needed is loaded from a store at the start of each request and saved at the end.",
"practice": "Cartwheel's FAQ agent runs on stateless pods. On Black Friday it scales from 10 to 300 pods in minutes because any pod can serve any user.",
"industry": "RETAIL",
"use": "Short tasks with lots of traffic that must scale up and down quickly.",
"watch": "State that sneaks into local memory and is lost on scale-down.",
"gain": "Easy scaling and recovery; any worker can serve any request.",
"pay": "A store round-trip on every request adds latency.",
"pairs": [
"Distributed Session Store",
"Horizontal Scaling"
],
"ch": 1
},
{
"num": "1.11",
"name": "Stateful Agent Runtime",
"kind": "Architectural Style",
"what": "A worker keeps the user's session in memory for the length of the conversation, and the same user keeps going to the same worker.",
"practice": "Lumen's live agent-assist tool listens to calls and must respond in under a second, so it keeps call context in worker memory with sticky routing.",
"industry": "TELECOM",
"use": "Very low-latency interactions such as live voice or co-pilot chat.",
"watch": "Using it for tasks that run longer than a session. Those need persistence.",
"gain": "Lowest latency; no store round-trip.",
"pay": "Sessions are lost if the worker dies; scaling is harder.",
"pairs": [
"Stateless Agent Runtime",
"Persistent Execution"
],
"ch": 1
},
{
"num": "1.12",
"name": "Persistent Execution Pattern",
"kind": "Design Pattern",
"what": "Every step of an agent run is written to durable storage before the next begins, so the run can pause, sleep or crash and still continue later.",
"practice": "SwiftRoute's exception agent waits up to 36 hours for customs. Each step is saved, the worker is released, and the run resumes when the customs webhook arrives.",
"industry": "LOGISTICS",
"use": "Tasks that take minutes to days, or that wait on people or external systems.",
"watch": "Side effects between checkpoints. Save after each external action.",
"gain": "No lost work; no compute wasted on waiting.",
"pay": "Needs a workflow engine and careful step design.",
"pairs": [
"Durable Execution",
"Checkpoint and Resume"
],
"ch": 1
},
{
"num": "1.13",
"name": "Deterministic Execution Pattern",
"kind": "Design Pattern",
"what": "All model outputs and tool results are recorded, so a run can be replayed later and will take exactly the same path.",
"practice": "A citizen challenges a permit refusal six months later. Riverton replays the run with recorded outputs and shows each step to the review panel.",
"industry": "PUBLIC SECTOR",
"use": "Audits, debugging, and regression tests on real behaviour.",
"watch": "Replays that silently call live systems. Replay mode must block real side effects.",
"gain": "Exact reproduction of past behaviour.",
"pay": "Storage for every model and tool output.",
"pairs": [
"Deterministic Replay",
"Event Sourcing"
],
"ch": 1
},
{
"num": "1.14",
"name": "Event-Driven Execution Pattern",
"kind": "Architectural Style",
"what": "Agent runs start when something happens in the business, such as an alarm, a payment failure or a late shipment, rather than when a person types.",
"practice": "When Lumen's monitoring raises a cluster of alarms, an 'IncidentSuspected' event starts the incident agent before any customer calls.",
"industry": "TELECOM",
"use": "Back-office automation and operations, where speed of reaction matters.",
"watch": "Every raw event triggering a run. Aggregate and filter first.",
"gain": "Fast, automatic reaction to business events.",
"pay": "Event storms can launch too many runs; needs filtering.",
"pairs": [
"Event Bus",
"Event Filtering",
"Reactive Agent"
],
"ch": 1
},
{
"num": "2.1",
"name": "Supervisor-Worker Pattern",
"kind": "Design Pattern",
"what": "A lead agent breaks the job into tasks, assigns them to specialist workers, checks each answer and owns the final result.",
"practice": "Meridian's loan supervisor sends tasks to credit, fraud and document workers, checks each reply against a schema, and assembles the decision package.",
"industry": "BANKING",
"use": "Jobs that need several specialities and one accountable owner.",
"watch": "Workers replying in free text. Require typed, validated outputs.",
"gain": "Accurate specialists; clear accountability.",
"pay": "The supervisor can become a bottleneck and adds a layer of cost.",
"pairs": [
"Delegation",
"Fan-Out / Fan-In",
"Schema Validation"
],
"ch": 2
},
{
"num": "2.2",
"name": "Planner-Executor Pattern",
"kind": "Design Pattern",
"what": "Two separate agents: one is good at planning and writes the steps; another, often cheaper, carries them out.",
"practice": "Harborline uses a frontier model to plan complex claims and a small model to execute the lookups and form-filling steps.",
"industry": "INSURANCE",
"use": "When planning needs a strong model but execution is routine, or when plans must be reviewed.",
"watch": "Executor improvising when the plan is wrong. It should report back, not guess.",
"gain": "Pays for a big model only where it matters.",
"pay": "Two agents to build and keep in sync.",
"pairs": [
"Plan-and-Execute",
"Multi-Model Routing"
],
"ch": 2
},
{
"num": "2.3",
"name": "Router Pattern",
"kind": "Design Pattern",
"what": "A fast classifier reads each request and sends it to exactly one handler, based on intent, risk or customer type.",
"practice": "Cartwheel's router sends 'where is my order' to a cheap orders agent, refund disputes to the returns agent, and anything mentioning legal action to a person.",
"industry": "RETAIL",
"use": "Mixed traffic where simple and complex requests have very different costs.",
"watch": "Silent misroutes. Log confidence; send low-confidence cases to the stronger path.",
"gain": "Cheap requests stay cheap; specialists stay focused.",
"pay": "A wrong route gives a poor answer.",
"pairs": [
"Model Router",
"Human Escalation"
],
"ch": 2
},
{
"num": "2.4",
"name": "Sequential Agent Pattern",
"kind": "Design Pattern",
"what": "Agents arranged in a fixed chain: each one's output is the next one's input.",
"practice": "Harborline's document pipeline: an extractor reads the repair invoice, an enricher adds policy data, a checker flags anomalies, a summariser writes the note.",
"industry": "INSURANCE",
"use": "Pipelines with a natural order, such as extract, enrich, check, summarise.",
"watch": "Errors that compound down the chain. Validate between stages.",
"gain": "Simple, predictable, easy to test stage by stage.",
"pay": "Slow end to end; one weak stage limits the whole chain.",
"pairs": [
"Schema Validation",
"DAG-Based Execution"
],
"ch": 2
},
{
"num": "2.5",
"name": "Parallel Agent Pattern",
"kind": "Design Pattern",
"what": "Independent agents work on separate parts of a job at the same time, and their results are combined.",
"practice": "To answer 'can I get this by Friday?', Cartwheel checks stock, delivery slots and payment status in parallel, then answers in one message.",
"industry": "RETAIL",
"use": "Sub-tasks that do not depend on each other and latency matters.",
"watch": "Hidden dependencies between 'independent' tasks.",
"gain": "Faster answers.",
"pay": "More concurrent load and cost; must handle partial failure.",
"pairs": [
"Fan-Out / Fan-In",
"Partial Failure Handling"
],
"ch": 2
},
{
"num": "2.6",
"name": "Hierarchical Agent Pattern",
"kind": "Design Pattern",
"what": "Supervisors manage other supervisors, like departments in a company, each owning a domain.",
"practice": "Meridian's employee assistant has a top supervisor that routes to HR, IT and Finance supervisors, each with its own workers.",
"industry": "BANKING",
"use": "Enterprise-wide assistants that cover many domains.",
"watch": "Too many levels. Two or three are usually enough.",
"gain": "Scales to many domains with clear ownership.",
"pay": "More hops, more latency, more cost.",
"pairs": [
"Supervisor-Worker",
"Router"
],
"ch": 2
},
{
"num": "2.7",
"name": "Swarm Pattern",
"kind": "Design Pattern",
"what": "Peer agents pass control among themselves without a central lead, each deciding who should act next.",
"practice": "Ironforge's R&D team uses a research swarm to explore alternative alloys: literature, simulation and cost agents hand off to each other freely.",
"industry": "MANUFACTURING",
"use": "Open-ended exploration and research where flexibility matters more than predictability.",
"watch": "Using a swarm for regulated decisions. Keep swarms in research.",
"gain": "Flexible, creative exploration.",
"pay": "Hard to predict, bound or audit.",
"pairs": [
"Bounded Execution Loop",
"Blackboard"
],
"ch": 2
},
{
"num": "2.8",
"name": "Collaborative Agent Pattern",
"kind": "Design Pattern",
"what": "Several agents with different roles work on the same shared draft, such as a writer, a reviewer and a compliance checker.",
"practice": "Harborline's denial letters are drafted by a writer agent, reviewed for tone by an editor agent, and checked by a compliance agent before an adjuster signs.",
"industry": "INSURANCE",
"use": "Drafting documents that must meet several standards at once.",
"watch": "Endless revision. Cap rounds and name a final owner.",
"gain": "Higher quality output from several viewpoints.",
"pay": "More calls; agents can disagree without a tie-breaker.",
"pairs": [
"Reflection and Critique",
"Maker-Checker"
],
"ch": 2
},
{
"num": "2.9",
"name": "Agent Handoff Pattern",
"kind": "Design Pattern",
"what": "Full control of the conversation moves from one agent to another, with a summary so the customer need not repeat themselves.",
"practice": "A Lumen customer disputing a bill mentions their internet is down. The billing agent hands the chat, with a summary, to the network agent.",
"industry": "TELECOM",
"use": "When a conversation changes domain.",
"watch": "Ping-pong handoffs. Cap handoffs, then escalate to a person.",
"gain": "The right specialist takes over.",
"pay": "Context can be lost; customers may bounce between agents.",
"pairs": [
"Agent Handoff Protocol",
"Human Escalation"
],
"ch": 2
},
{
"num": "2.10",
"name": "Delegation Pattern",
"kind": "Design Pattern",
"what": "An agent lends a sub-task to another agent but keeps control of the conversation and merges the answer itself.",
"practice": "Lumen's billing agent asks the plan-catalogue agent which plans the customer qualifies for, then presents the options itself.",
"industry": "TELECOM",
"use": "When one agent needs specialist help without giving up ownership.",
"watch": "Delegating without a deadline. Always set a timeout.",
"gain": "Specialist help with a single owner.",
"pay": "Extra call and latency.",
"pairs": [
"Supervisor-Worker",
"Agent Handoff"
],
"ch": 2
},
{
"num": "2.11",
"name": "Fan-Out / Fan-In Pattern",
"kind": "Design Pattern",
"what": "Split one large job into many identical pieces, process them in parallel, then merge the results.",
"practice": "SwiftRoute audits 10,000 carrier invoices each night in batches of 200, run in parallel, merged into one exceptions report.",
"industry": "LOGISTICS",
"use": "The same task applied to many items.",
"watch": "Failing the whole job for one bad batch. Merge partial results.",
"gain": "Huge jobs finish in a fraction of the time.",
"pay": "Concurrency limits and merge logic needed.",
"pairs": [
"Partial Failure Handling",
"Job Worker"
],
"ch": 2
},
{
"num": "2.12",
"name": "Scatter-Gather Pattern",
"kind": "Design Pattern",
"what": "Send the same question to many sources at once, collect the replies within a deadline, then pick the best or combine them.",
"practice": "When a container misses its vessel, SwiftRoute asks six carrier agents for rebooking quotes, waits 30 seconds, and ranks the replies by cost and arrival.",
"industry": "LOGISTICS",
"use": "Quotes, opinions or redundancy across several providers.",
"watch": "Waiting forever for slow sources. Always use a deadline.",
"gain": "Best option from many sources.",
"pay": "Latency set by the deadline; more calls.",
"pairs": [
"Fan-Out / Fan-In",
"Timeout Pattern"
],
"ch": 2
},
{
"num": "2.13",
"name": "Blackboard Pattern",
"kind": "Design Pattern",
"what": "Several specialist agents post findings to a shared workspace; a controller watches it and decides when enough is known.",
"practice": "When a spindle overheats, Ironforge's vibration, maintenance-history and supplier agents post to a blackboard; the controller stops when a hypothesis has two supporting findings.",
"industry": "MANUFACTURING",
"use": "Diagnosis where no one knows in advance which clue will matter.",
"watch": "No stopping rule. Define what 'enough evidence' means.",
"gain": "Flexible problem-solving with many contributors.",
"pay": "Shared state must be managed; stopping rules needed.",
"pairs": [
"Shared Memory",
"Multi-Agent Debate"
],
"ch": 2
},
{
"num": "2.14",
"name": "Workflow Orchestration Pattern",
"kind": "Design Pattern",
"what": "A workflow engine drives agents as steps in a defined process, handling order, retries, timers and waits.",
"practice": "Meridian's business account opening is a Temporal workflow: KYC agent, credit agent, human approval, account creation, welcome agent.",
"industry": "BANKING",
"use": "Long, auditable business processes with known structure.",
"watch": "Putting business logic in prompts instead of the workflow.",
"gain": "Strict order, full history, durable waits.",
"pay": "Less adaptive for unusual cases.",
"pairs": [
"Durable Execution",
"Workflow-as-Code"
],
"ch": 2
},
{
"num": "3.1",
"name": "Context Assembly Pattern",
"kind": "Design Pattern",
"what": "One component builds every prompt from typed parts (instructions, user request, memory, documents, tool results) in a fixed order with rules for each.",
"practice": "Harborline replaced six hand-written prompt templates with one assembler. A policy change to the system prompt now reaches every agent at once.",
"industry": "INSURANCE",
"use": "Always. It is the foundation for every other context pattern.",
"watch": "Teams bypassing the assembler 'just for this feature'.",
"gain": "Consistency, control and one place to apply budgets.",
"pay": "Up-front design work; one more service.",
"pairs": [
"Context Budget Allocation",
"Context Provenance Tracking"
],
"ch": 3
},
{
"num": "3.2",
"name": "Context Window Management",
"kind": "Design Pattern",
"what": "Tracks how many tokens each part of the context uses against the model's limit, and acts before the limit is hit.",
"practice": "Northwind's assembler measures every part. When a discharge summary would push the total over the limit, it summarises the record instead of cutting off the guidelines.",
"industry": "HEALTHCARE",
"use": "Long conversations, large documents, or many tool results.",
"watch": "Assuming the model will 'just handle' overflow. It usually drops the end.",
"gain": "No silent truncation of important text.",
"pay": "Token counting on every call.",
"pairs": [
"Context Prioritization",
"Context Compression"
],
"ch": 3
},
{
"num": "3.3",
"name": "Context Compression Pattern",
"kind": "Design Pattern",
"what": "Shrinks bulky content while keeping what matters, using filters, extraction or summaries.",
"practice": "Lumen's diagnostic tool returns 4,000 log lines. A filter keeps only errors and warnings, removes duplicates and adds a one-paragraph summary.",
"industry": "TELECOM",
"use": "Verbose tool output such as logs, HTML pages or long records.",
"watch": "Compressing safety-critical facts. Pin them instead.",
"gain": "Lower cost and better focus.",
"pay": "Risk of dropping a detail that mattered.",
"pairs": [
"Context Pruning",
"Context Summarization"
],
"ch": 3
},
{
"num": "3.4",
"name": "Context Summarization Pattern",
"kind": "Design Pattern",
"what": "Replaces older parts of a conversation with a running summary, keeping recent turns word for word.",
"practice": "After 30 turns, Meridian's assistant keeps the last 8 turns verbatim and a summary of earlier ones: client goals, decisions made, open questions.",
"industry": "BANKING",
"use": "Chats that run long, such as support sessions or advisory conversations.",
"watch": "Summaries of summaries. Regenerate from source periodically.",
"gain": "Long conversations fit and stay coherent.",
"pay": "Summaries can drift or lose nuance.",
"pairs": [
"Context Window Management",
"Short-Term Memory"
],
"ch": 3
},
{
"num": "3.5",
"name": "Context Pruning Pattern",
"kind": "Design Pattern",
"what": "Removes parts of the context that are no longer needed, such as tool output from a finished sub-task.",
"practice": "Once SwiftRoute's agent has chosen a carrier, the six raw quotes are pruned and replaced by one line: 'Chose Carrier B, cheapest arriving by Friday'.",
"industry": "LOGISTICS",
"use": "Multi-step tasks where earlier steps' details stop mattering.",
"watch": "Pruning without keeping the raw data in storage for audit.",
"gain": "Keeps the window focused on current work.",
"pay": "Pruned detail may be needed again.",
"pairs": [
"Context Compression",
"Context Provenance Tracking"
],
"ch": 3
},
{
"num": "3.6",
"name": "Dynamic Context Injection",
"kind": "Design Pattern",
"what": "Adds instructions or data only at the step that needs them, instead of in every prompt.",
"practice": "Cartwheel injects the refund policy and refund schema only when the agent reaches the refund step, keeping other steps light.",
"industry": "RETAIL",
"use": "Step-specific rules, schemas or examples.",
"watch": "Forgetting to inject at a step that needs it. Test each step.",
"gain": "Smaller prompts and fewer distractions.",
"pay": "The step logic must know what to inject.",
"pairs": [
"Just-in-Time Retrieval",
"Context Assembly"
],
"ch": 3
},
{
"num": "3.7",
"name": "Just-in-Time Context Retrieval",
"kind": "Design Pattern",
"what": "The agent fetches data with a tool when it decides it needs it, rather than receiving everything up front.",
"practice": "Instead of pasting 20 orders into the prompt, Cartwheel's agent calls get_order(id) for the one the customer means.",
"industry": "RETAIL",
"use": "Large knowledge or record sets where only a small part is relevant.",
"watch": "Agents that do not know a tool exists. Describe tools clearly.",
"gain": "Small, focused prompts; fewer mix-ups.",
"pay": "More tool calls and a bit more latency.",
"pairs": [
"Agentic RAG",
"Dynamic Context Injection"
],
"ch": 3
},
{
"num": "3.8",
"name": "Context Prioritization",
"kind": "Design Pattern",
"what": "Ranks every part of the context so that, under pressure, the least important parts are dropped first.",
"practice": "Northwind ranks: safety rules and allergies first, coding guidelines second, current record third, payer rules fourth, old chat last.",
"industry": "HEALTHCARE",
"use": "Whenever the context can exceed its budget.",
"watch": "Ranking by recency only. Importance is not the same as newness.",
"gain": "Predictable behaviour under pressure.",
"pay": "Ranking rules need maintenance.",
"pairs": [
"Context Budget Allocation",
"Context Window Management"
],
"ch": 3
},
{
"num": "3.9",
"name": "Context Isolation",
"kind": "Design Pattern",
"what": "Each agent, sub-agent or tenant sees only its own slice of context, enforced by the assembler.",
"practice": "Meridian's fraud worker never receives marketing context, and one client's documents never enter another client's window.",
"industry": "BANKING",
"use": "Multi-agent systems and multi-tenant platforms.",
"watch": "Relying on prompt instructions to keep data apart.",
"gain": "Security and less confusion.",
"pay": "Agents may miss useful shared facts.",
"pairs": [
"Tenant Isolation",
"Memory Isolation"
],
"ch": 3
},
{
"num": "3.10",
"name": "Context Versioning",
"kind": "Design Pattern",
"what": "Every assembled context gets an ID and a hash, stored with the trace.",
"practice": "A disputed claim at Harborline is debugged by loading context ctx-9f21, the exact text the model saw, rather than guessing.",
"industry": "INSURANCE",
"use": "When you must reproduce or audit exactly what a model saw.",
"watch": "Storing contexts with personal data in an open log store.",
"gain": "Exact reproduction and A/B comparison.",
"pay": "Storage for context snapshots.",
"pairs": [
"Context Provenance Tracking",
"Deterministic Execution"
],
"ch": 3
},
{
"num": "3.11",
"name": "Context Caching",
"kind": "Capability / Component",
"what": "Reuses a long, unchanging prompt prefix across calls so the provider does not reprocess it each time.",
"practice": "Harborline places its 40-page claims manual first in every prompt; prompt caching cuts the cost and latency of those tokens on repeat calls.",
"industry": "INSURANCE",
"use": "Long system prompts, manuals or tool schemas sent with every call.",
"watch": "Putting changing data before the stable prefix, which breaks the cache.",
"gain": "Lower cost and latency.",
"pay": "Prefix must stay stable; less flexibility in ordering.",
"pairs": [
"Prompt Caching",
"Context Assembly"
],
"ch": 3
},
{
"num": "3.12",
"name": "Context Budget Allocation",
"kind": "Design Pattern",
"what": "Gives each part of the context a fixed share of the token window, enforced by the assembler.",
"practice": "Northwind's coding agent: instructions 5%, guidelines 20%, record 45%, payer rules 15%, conversation 10%, answer room 5%.",
"industry": "HEALTHCARE",
"use": "Predictable cost and behaviour across very different inputs.",
"watch": "Budgets set once and never revisited. Review them against real traffic.",
"gain": "No part can crowd out the others.",
"pay": "Fixed shares can waste space on short inputs.",
"pairs": [
"Context Prioritization",
"Token Budget Management"
],
"ch": 3
},
{
"num": "3.13",
"name": "Context Provenance Tracking",
"kind": "Design Pattern",
"what": "Each chunk of context carries a label saying where it came from, which version, and when it was fetched.",
"practice": "Riverton's permit agent cites 'Bylaw 14.3, version 2026-02, retrieved 09:41' in its answer, taken directly from provenance labels.",
"industry": "PUBLIC SECTOR",
"use": "Regulated answers, citations, and debugging.",
"watch": "Labels that the model can rewrite. Keep provenance in metadata, not just text.",
"gain": "Trustworthy citations and easy audits.",
"pay": "Slightly larger context; label discipline.",
"pairs": [
"Source Attribution",
"Data Lineage"
],
"ch": 3
},
{
"num": "4.1",
"name": "Working Memory Pattern",
"kind": "Design Pattern",
"what": "A scratchpad for the current step: intermediate results, partial calculations and notes the agent needs right now.",
"practice": "While checking a claim, Harborline's agent keeps the policy limit, deductible and damage estimate in working memory to compute the payout.",
"industry": "INSURANCE",
"use": "Every multi-step task.",
"watch": "Letting the scratchpad grow forever. Clear it at the end of each sub-task.",
"gain": "Keeps the current step coherent.",
"pay": "Uses context space.",
"pairs": [
"Short-Term Memory",
"Context Pruning"
],
"ch": 4
},
{
"num": "4.2",
"name": "Short-Term Memory",
"kind": "Design Pattern",
"what": "Memory of the current session: recent turns, mentioned order numbers, choices made so far. It expires when the session ends.",
"practice": "A Cartwheel customer says 'the blue one' three turns after naming two items; short-term memory resolves which item they mean.",
"industry": "RETAIL",
"use": "Multi-turn conversations.",
"watch": "Keeping session memory longer than needed, which creates privacy risk.",
"gain": "Natural conversation without repetition.",
"pay": "Lost when the session expires.",
"pairs": [
"Context Summarization",
"Session Management"
],
"ch": 4
},
{
"num": "4.3",
"name": "Long-Term Memory",
"kind": "Design Pattern",
"what": "Facts kept across sessions, such as preferences, ongoing cases and past decisions.",
"practice": "Meridian's assistant remembers that a client prefers email and has three businesses, so the relationship manager no longer repeats it every week.",
"industry": "BANKING",
"use": "Returning users and long-running relationships.",
"watch": "Storing everything. Decide what is worth remembering and for how long.",
"gain": "Personal, efficient service.",
"pay": "Privacy risk and stale facts.",
"pairs": [
"Memory Consolidation",
"Memory Governance"
],
"ch": 4
},
{
"num": "4.4",
"name": "Episodic Memory",
"kind": "Design Pattern",
"what": "Records of past episodes: what the situation was, what the agent did, and how it turned out.",
"practice": "Harborline stores each closed claim with its decision, outcome and whether a person overrode it. New claims retrieve the five most similar as precedent.",
"industry": "INSURANCE",
"use": "Learning from similar past cases.",
"watch": "Episodes without outcomes. Always store how it ended, including reversals.",
"gain": "Agents learn from experience without retraining.",
"pay": "Bad precedents can be copied.",
"pairs": [
"Memory Retrieval",
"Vector Memory"
],
"ch": 4
},
{
"num": "4.5",
"name": "Semantic Memory",
"kind": "Design Pattern",
"what": "Facts and knowledge about entities: who the customer is, what products they hold, what is true.",
"practice": "Lumen's agent knows a customer has fibre broadband, two mobile lines and a business contract, without asking.",
"industry": "TELECOM",
"use": "Customer profiles, product knowledge, domain facts.",
"watch": "Treating memory as the source of truth. Re-check against the system of record.",
"gain": "Accurate, personal answers.",
"pay": "Facts go stale and need refreshing.",
"pairs": [
"Graph Memory",
"System-of-Record Pattern"
],
"ch": 4
},
{
"num": "4.6",
"name": "Procedural Memory",
"kind": "Design Pattern",
"what": "Know-how the agent can reuse: approved playbooks, skills and step sequences.",
"practice": "When a known fault alarm fires, Lumen's agent loads the approved 'fibre cut' playbook rather than reasoning from scratch.",
"industry": "TELECOM",
"use": "Repeatable operational tasks.",
"watch": "Agents writing their own playbooks without review.",
"gain": "Faster, cheaper, more consistent.",
"pay": "Playbooks must be maintained and versioned.",
"pairs": [
"Skill Registry",
"Operational Runbooks"
],
"ch": 4
},
{
"num": "4.7",
"name": "Shared Memory",
"kind": "Design Pattern",
"what": "One memory store that several agents read and write, so they share a single view of a case.",
"practice": "SwiftRoute's planning, customs and customer-update agents share one memory per container, so the customer agent knows customs cleared an hour ago.",
"industry": "LOGISTICS",
"use": "Multi-agent teams working on the same case.",
"watch": "Anonymous writes. Record which agent wrote each fact.",
"gain": "Consistent view across agents.",
"pay": "One bad write affects everyone.",
"pairs": [
"Blackboard",
"Event Sourcing"
],
"ch": 4
},
{
"num": "4.8",
"name": "Hierarchical Memory",
"kind": "Design Pattern",
"what": "Memory organised in tiers, from fast and small to slow and large, with rules for promoting and demoting items.",
"practice": "Meridian keeps hot client facts in cache, the last year in a database, and older history in archive, moving items between tiers automatically.",
"industry": "BANKING",
"use": "Large, long-lived agents with lots of history.",
"watch": "Important facts demoted too early. Promote on use.",
"gain": "Fast access to what matters; cheap storage for the rest.",
"pay": "More moving parts.",
"pairs": [
"Memory Consolidation",
"Memory Expiration"
],
"ch": 4
},
{
"num": "4.9",
"name": "External Memory Store",
"kind": "Capability / Component",
"what": "Memory kept in a database or service outside the agent process.",
"practice": "Cartwheel's agents keep memory in Postgres and Redis, so any of hundreds of pods can serve any customer.",
"industry": "RETAIL",
"use": "Any stateless or scaled-out runtime.",
"watch": "Unencrypted stores holding personal data.",
"gain": "Survives restarts; shared by all workers.",
"pay": "Network latency on each read.",
"pairs": [
"Stateless Agent Runtime",
"Memory Isolation"
],
"ch": 4
},
{
"num": "4.10",
"name": "Vector Memory",
"kind": "Capability / Component",
"what": "Memories stored as embeddings so they can be found by meaning rather than exact words.",
"practice": "Cartwheel finds past messages about 'late parcel', 'courier never came' and 'missing delivery' with one search by meaning.",
"industry": "RETAIL",
"use": "Fuzzy recall: 'has this customer complained about delivery before?'",
"watch": "Returning loosely related memories. Use a relevance threshold.",
"gain": "Recall by meaning, not keywords.",
"pay": "Weak on exact facts and relationships.",
"pairs": [
"Memory Retrieval",
"Hybrid Search"
],
"ch": 4
},
{
"num": "4.11",
"name": "Graph Memory",
"kind": "Capability / Component",
"what": "Memories stored as entities connected by named relationships.",
"practice": "Meridian answers 'which of this client's companies already borrow from us?' with one graph query across directorships and guarantees.",
"industry": "BANKING",
"use": "Questions about connections: who owns what, who guarantees whom.",
"watch": "Building a graph without clear entity definitions.",
"gain": "Multi-hop questions answered precisely.",
"pay": "Graph must be built and maintained.",
"pairs": [
"Knowledge Graph Retrieval",
"Semantic Memory"
],
"ch": 4
},
{
"num": "4.12",
"name": "Memory Consolidation",
"kind": "Design Pattern",
"what": "A process, often a nightly job, that turns raw history into a few durable, verified facts.",
"practice": "Northwind's nightly job extracts 'needs interpreter: Gujarati' from chat history and drops the small talk. A sample is reviewed by staff each week.",
"industry": "HEALTHCARE",
"use": "Long-term memory that must stay small and accurate.",
"watch": "Consolidating unverified claims. Record the source of each fact.",
"gain": "Small, useful, reviewable memory.",
"pay": "Batch delay; extraction errors.",
"pairs": [
"Long-Term Memory",
"Memory Governance"
],
"ch": 4
},
{
"num": "4.13",
"name": "Memory Retrieval",
"kind": "Design Pattern",
"what": "Decides which memories to load for this step, using relevance, recency and importance.",
"practice": "Harborline retrieves the five most relevant episodes above a similarity threshold, not every claim the customer ever made.",
"industry": "INSURANCE",
"use": "Every step that uses memory.",
"watch": "Over-retrieval that crowds the context.",
"gain": "Useful memories without clutter.",
"pay": "Retrieval tuning effort.",
"pairs": [
"Context Budget Allocation",
"Vector Memory"
],
"ch": 4
},
{
"num": "4.14",
"name": "Memory Expiration (TTL)",
"kind": "Design Pattern",
"what": "Each memory has a time-to-live and is deleted automatically when it expires.",
"practice": "Northwind's session memory expires after 24 hours; preference memory after 12 months unless reconfirmed.",
"industry": "HEALTHCARE",
"use": "Privacy and freshness.",
"watch": "Expiry that misses copies in other stores.",
"gain": "Lower privacy risk; less stale data.",
"pay": "Users may repeat themselves.",
"pairs": [
"Data Retention Policy",
"Memory Governance"
],
"ch": 4
},
{
"num": "4.15",
"name": "Memory Isolation",
"kind": "Design Pattern",
"what": "Memory is separated by user, tenant and agent, with the separation enforced in storage keys and queries.",
"practice": "Riverton keys every memory by department and citizen; a planning agent cannot read social-services memory.",
"industry": "PUBLIC SECTOR",
"use": "Always on shared platforms.",
"watch": "Isolation in application code only. Enforce it in the data layer.",
"gain": "No cross-user or cross-tenant leaks.",
"pay": "Less sharing of useful facts.",
"pairs": [
"Tenant Isolation",
"Context Isolation"
],
"ch": 4
},
{
"num": "4.16",
"name": "Memory Governance",
"kind": "Design Pattern",
"what": "Rules for what may be stored, who can see it, how long it lasts and how it is erased.",
"practice": "Northwind's rule: no clinical facts in agent memory; erase-by-patient across all stores within 30 days, with the deletion logged.",
"industry": "HEALTHCARE",
"use": "Any memory that holds personal or regulated data.",
"watch": "Policies on paper that no code enforces.",
"gain": "Compliance and trust.",
"pay": "Some useful memories are not allowed.",
"pairs": [
"Data Retention Policy",
"Memory Expiration"
],
"ch": 4
},
{
"num": "5.1",
"name": "Tool Registry Pattern",
"kind": "Capability / Component",
"what": "A central catalogue of every tool an agent may call, with its owner, description, schema, risk tier, limits and version.",
"practice": "Cartwheel lists 140 internal APIs in its registry. Each entry names an owner team, a risk tier and the agents allowed to use it.",
"industry": "RETAIL",
"use": "More than a handful of tools, or tools owned by several teams.",
"watch": "Tools that bypass the registry. Make the gateway reject unregistered tools.",
"gain": "One place to see, approve and change tools.",
"pay": "Registry upkeep; teams must register tools.",
"pairs": [
"Tool Discovery",
"Tool Permission Boundary"
],
"ch": 5
},
{
"num": "5.2",
"name": "Skill Registry Pattern",
"kind": "Capability / Component",
"what": "A catalogue of reusable skills: packaged procedures made of instructions, steps, examples and tools.",
"practice": "Harborline's 'assess water damage' skill bundles the checklist, photo prompts and three tools. Five agents load it instead of reinventing it.",
"industry": "INSURANCE",
"use": "Procedures reused by several agents or teams.",
"watch": "Skills that drift from current policy. Review them with domain owners.",
"gain": "Reuse of tested know-how.",
"pay": "Skills need owners and versions.",
"pairs": [
"Procedural Memory",
"Tool Registry"
],
"ch": 5
},
{
"num": "5.3",
"name": "Tool Discovery Pattern",
"kind": "Design Pattern",
"what": "Agents find out which tools exist at run time by asking the registry or a tool server, instead of having them hard-coded.",
"practice": "When SwiftRoute signs a new carrier, its booking tool appears in the registry and agents can use it the same day, without a redeploy.",
"industry": "LOGISTICS",
"use": "Tool sets that change often or differ by tenant.",
"watch": "Trusting any tool server. Allow-list sources.",
"gain": "New tools without redeploying agents.",
"pay": "Agents may see tools they should not, unless filtered.",
"pairs": [
"Tool Registry",
"MCP Client-Server"
],
"ch": 5
},
{
"num": "5.4",
"name": "Dynamic Tool Routing",
"kind": "Design Pattern",
"what": "Chooses which few tools to show the model for this task, out of many available.",
"practice": "Cartwheel embeds the request and loads the eight most relevant tools from 140, always including a small core set.",
"industry": "RETAIL",
"use": "Large tool catalogues where showing all tools confuses the model and wastes tokens.",
"watch": "Routing that hides a tool the task needs. Monitor 'tool not available' failures.",
"gain": "Better tool choice; smaller prompts.",
"pay": "A needed tool may be left out.",
"pairs": [
"Tool Registry",
"Context Budget Allocation"
],
"ch": 5
},
{
"num": "5.5",
"name": "Function Calling Pattern",
"kind": "Protocol / Standard",
"what": "The model writes a structured call (tool name plus typed arguments) and the harness, not the model, executes it.",
"practice": "Meridian's model emits get_balance(account_id='…') ; the harness validates it, runs it and returns the result.",
"industry": "BANKING",
"use": "Standard tool use with any modern model.",
"watch": "Executing calls without validating arguments.",
"gain": "Clear, machine-checkable actions.",
"pay": "Models can still invent arguments.",
"pairs": [
"Tool Call Validation",
"Schema Validation"
],
"ch": 5
},
{
"num": "5.6",
"name": "Tool Adapter Pattern",
"kind": "Design Pattern",
"what": "A wrapper that turns an awkward or legacy API into a clean tool with clear names, simple types and helpful errors.",
"practice": "Ironforge's adapter turns WO_STAT=7 from a 15-year-old system into status: on_hold, reason: awaiting part.",
"industry": "MANUFACTURING",
"use": "Legacy systems, SOAP services, mainframes or confusing APIs.",
"watch": "Leaking legacy codes into tool output.",
"gain": "The model sees clean data; complexity stays in one place.",
"pay": "Adapters must be built and tested.",
"pairs": [
"Anti-Corruption Layer",
"Adapter Pattern"
],
"ch": 5
},
{
"num": "5.7",
"name": "Tool Abstraction Layer",
"kind": "Design Pattern",
"what": "One interface over several providers or systems that do the same job.",
"practice": "Lumen's send_sms tool works the same whether the message goes out through one of three SMS providers.",
"industry": "TELECOM",
"use": "Swapping vendors, or using different vendors per region.",
"watch": "Hiding important provider differences, such as delivery receipts.",
"gain": "Vendor changes do not touch agents.",
"pay": "Lowest-common-denominator features.",
"pairs": [
"Model Abstraction Layer",
"Tool Adapter"
],
"ch": 5
},
{
"num": "5.8",
"name": "Tool Chaining",
"kind": "Design Pattern",
"what": "Tools run in a fixed order where each output feeds the next, without the model deciding each hop.",
"practice": "Meridian's 'customer overview' chain: find customer, then accounts, then recent transactions, every time.",
"industry": "BANKING",
"use": "Lookups that always happen in the same sequence.",
"watch": "Chains that hide errors in the middle step.",
"gain": "Fewer model calls; predictable.",
"pay": "Rigid; wasted calls when a step is not needed.",
"pairs": [
"Tool Composition",
"Sequential Agent"
],
"ch": 5
},
{
"num": "5.9",
"name": "Tool Composition",
"kind": "Design Pattern",
"what": "Several tools bundled behind one higher-level tool, so the model sees a single action.",
"practice": "Cartwheel's full_customer_view tool calls five services but appears to the model as one call with one tidy result.",
"industry": "RETAIL",
"use": "Hiding complexity the model does not need to manage.",
"watch": "Composite tools that do writes as a side effect of reads.",
"gain": "Simpler choices for the model.",
"pay": "Less flexibility; heavier tool.",
"pairs": [
"Tool Chaining",
"API Composition"
],
"ch": 5
},
{
"num": "5.10",
"name": "Tool Permission Boundary",
"kind": "Design Pattern",
"what": "Each call is checked against what the user, the agent and the tenant are allowed to do, before it runs.",
"practice": "Meridian's payments tool checks the relationship manager's entitlement, the agent's registered scope and the amount's risk tier.",
"industry": "BANKING",
"use": "Always.",
"watch": "Checking only the agent's rights and forgetting the user's.",
"gain": "Agents cannot exceed their rights, even if fooled.",
"pay": "Policy setup and maintenance.",
"pairs": [
"Policy Enforcement Point",
"Least Privilege"
],
"ch": 5
},
{
"num": "5.11",
"name": "Tool Sandboxing",
"kind": "Design Pattern",
"what": "Risky tools, especially code execution and file handling, run in an isolated environment with no network and strict limits.",
"practice": "Northwind's analysis code runs in gVisor with read-only data, no network and a 30-second limit.",
"industry": "HEALTHCARE",
"use": "Generated code, untrusted files, document conversion.",
"watch": "Sandboxes with outbound network access 'for convenience'.",
"gain": "Damage is contained.",
"pay": "Slower; some libraries unavailable.",
"pairs": [
"Runtime Isolation",
"Secure Tool Execution"
],
"ch": 5
},
{
"num": "5.12",
"name": "Tool Timeout",
"kind": "Design Pattern",
"what": "Every tool call has a maximum time; after it, the call is abandoned and the agent is told.",
"practice": "SwiftRoute's carrier APIs get 8 seconds. A timeout returns 'carrier not responding' so the agent can try another carrier.",
"industry": "LOGISTICS",
"use": "Every external call.",
"watch": "Timeouts longer than the user's patience.",
"gain": "No stuck runs.",
"pay": "Slow but valid answers are lost.",
"pairs": [
"Tool Retry",
"Circuit Breaker"
],
"ch": 5
},
{
"num": "5.13",
"name": "Tool Retry",
"kind": "Design Pattern",
"what": "Re-attempts a failed tool call when the failure is temporary, with growing waits between tries.",
"practice": "Cartwheel retries stock lookups up to three times on a 503, waiting 1, 2 and 4 seconds with random jitter.",
"industry": "RETAIL",
"use": "Network errors, rate limits, temporary outages.",
"watch": "Retrying writes that are not idempotent.",
"gain": "Transient failures disappear.",
"pay": "Extra latency; can amplify outages.",
"pairs": [
"Tool Idempotency",
"Retry with Exponential Backoff"
],
"ch": 5
},
{
"num": "5.14",
"name": "Tool Idempotency",
"kind": "Design Pattern",
"what": "Each write carries a unique key, so if the same request arrives twice the second one returns the first result instead of acting again.",
"practice": "After a network blip caused 312 double refunds, Cartwheel made every refund carry a key built from task ID and step. Retries became harmless.",
"industry": "RETAIL",
"use": "Payments, bookings, any write that might be retried.",
"watch": "Keys generated randomly per attempt, which defeats the purpose.",
"gain": "Safe retries; no duplicate effects.",
"pay": "Services must store and check keys.",
"pairs": [
"Tool Retry",
"Idempotency Key"
],
"ch": 5
},
{
"num": "5.15",
"name": "Tool Versioning",
"kind": "Design Pattern",
"what": "Tool schemas and behaviour carry versions, so agents and tools can change independently.",
"practice": "Harborline's estimate_damage v2 adds a currency field; agents pinned to v1 keep working until they upgrade.",
"industry": "INSURANCE",
"use": "Tools and agents owned and released by different teams.",
"watch": "Breaking changes without a new major version.",
"gain": "No surprise breakages.",
"pay": "Old versions must be supported for a while.",
"pairs": [
"Contract Testing",
"Agent Version Compatibility"
],
"ch": 5
},
{
"num": "5.16",
"name": "Tool Result Validation",
"kind": "Design Pattern",
"what": "Checks a tool's output for schema, size and sensitive data before the model sees it.",
"practice": "Northwind's gateway masks any patient identifier in analysis output and truncates results over a size limit.",
"industry": "HEALTHCARE",
"use": "Untrusted, large or sensitive outputs.",
"watch": "Validating inputs but not outputs.",
"gain": "Cleaner, safer input to the model.",
"pay": "Extra processing per call.",
"pairs": [
"PII Detection and Redaction",
"Output Validation"
],
"ch": 5
},
{
"num": "5.17",
"name": "Tool Execution Audit",
"kind": "Design Pattern",
"what": "An append-only record of every tool call: who, on whose behalf, what arguments, what result, when.",
"practice": "Meridian's auditors can list every transfer an agent made last quarter, with the user, policy decision and trace link.",
"industry": "BANKING",
"use": "Regulated actions and any write.",
"watch": "Audit logs that can be edited.",
"gain": "Evidence for audits and incidents.",
"pay": "Storage; must protect sensitive arguments.",
"pairs": [
"Audit Trail",
"Decision Provenance"
],
"ch": 5
},
{
"num": "6.1",
"name": "Session Management Pattern",
"kind": "Design Pattern",
"what": "Creates, tracks, renews and closes user sessions, linking each conversation to a verified user.",
"practice": "A Cartwheel shopper's session lasts 30 minutes of inactivity, holds identity and cart, and is closed on logout.",
"industry": "RETAIL",
"use": "Any interactive agent.",
"watch": "Sessions that never expire.",
"gain": "Clear identity and context per user.",
"pay": "Session store to run and secure.",
"pairs": [
"Distributed Session Store",
"Conversation Thread Isolation"
],
"ch": 6
},
{
"num": "6.2",
"name": "State Persistence",
"kind": "Design Pattern",
"what": "Saves the agent's progress outside the process, in a database or workflow engine.",
"practice": "Harborline saves each claim's progress in Postgres, so any worker can pick it up.",
"industry": "INSURANCE",
"use": "Any task longer than a single request.",
"watch": "Saving only at the end of a task.",
"gain": "Work survives restarts.",
"pay": "Write latency and storage.",
"pairs": [
"Checkpoint and Resume",
"Stateless Agent Runtime"
],
"ch": 6
},
{
"num": "6.3",
"name": "Checkpoint and Resume",
"kind": "Design Pattern",
"what": "Saves complete state at safe points, after a tool result and before the next action, so a run can restart from there.",
"practice": "SwiftRoute checkpoints after every carrier call. A crash during rebooking resumes from the last booking, not from the start.",
"industry": "LOGISTICS",
"use": "Long or costly tasks, and anything that waits.",
"watch": "Checkpointing in the middle of a write.",
"gain": "No repeated or lost work.",
"pay": "Checkpoint design and storage.",
"pairs": [
"Persistent Execution",
"Tool Idempotency"
],
"ch": 6
},
{
"num": "6.4",
"name": "State Snapshotting",
"kind": "Design Pattern",
"what": "Periodically stores a full copy of state so recovery does not need to replay every event from the start.",
"practice": "Harborline snapshots each claim every 50 events; recovery loads the snapshot and replays only newer events.",
"industry": "INSURANCE",
"use": "Long event histories.",
"watch": "Snapshots that drift from the event log. Rebuild and compare periodically.",
"gain": "Fast recovery.",
"pay": "Extra storage.",
"pairs": [
"Event Sourcing",
"State Replay"
],
"ch": 6
},
{
"num": "6.5",
"name": "State Reconciliation",
"kind": "Design Pattern",
"what": "Compares the agent's view with the real systems of record and fixes or flags differences.",
"practice": "Meridian's hourly job found that an agent believed a standing order existed when core banking had none, and created a fix task.",
"industry": "BANKING",
"use": "After failures, manual edits, or on a schedule.",
"watch": "Letting the agent's view win over the system of record.",
"gain": "Catches silent drift.",
"pay": "Extra queries against core systems.",
"pairs": [
"System-of-Record Pattern",
"Compensation Pattern"
],
"ch": 6
},
{
"num": "6.6",
"name": "State Transition Validation",
"kind": "Design Pattern",
"what": "Checks every proposed state change against the allowed transitions and rejects illegal ones.",
"practice": "Harborline rejects any change from 'Assessed' to 'Paid' that skips 'Approved'.",
"industry": "INSURANCE",
"use": "Regulated flows.",
"watch": "Validation in one service but not another.",
"gain": "Illegal jumps are impossible.",
"pay": "Transition rules to maintain.",
"pairs": [
"State Machine Pattern",
"Policy Enforcement Point"
],
"ch": 6
},
{
"num": "6.7",
"name": "Event Sourcing",
"kind": "Design Pattern",
"what": "Every change is stored as an event; current state is calculated from the sequence of events.",
"practice": "A regulator asks why claim C-8812 paid 70%. Harborline lists the events, including 'DepreciationApplied rate 0.3, roof over 10 years'.",
"industry": "INSURANCE",
"use": "When the history of how a decision was reached matters.",
"watch": "Events that are too vague, such as 'ClaimUpdated'.",
"gain": "Full history, audit and replay.",
"pay": "More storage; schema changes need care.",
"pairs": [
"State Snapshotting",
"Event Replay"
],
"ch": 6
},
{
"num": "6.8",
"name": "State Replay",
"kind": "Design Pattern",
"what": "Rebuilds state by applying events again, to debug, recover or test what-if changes.",
"practice": "Harborline replays a claim's events with a fixed depreciation rule to see what the payout would have been.",
"industry": "INSURANCE",
"use": "Debugging and recovery.",
"watch": "Replays that call payment systems again.",
"gain": "Understand and correct the past.",
"pay": "Replay must not repeat real side effects.",
"pairs": [
"Event Sourcing",
"Deterministic Replay"
],
"ch": 6
},
{
"num": "6.9",
"name": "Conversation Thread Isolation",
"kind": "Design Pattern",
"what": "Each conversation thread keeps its own state, even for the same user.",
"practice": "A Cartwheel shopper chats on mobile about a return and on web about a new order. Two threads, one session.",
"industry": "RETAIL",
"use": "Users with several chats or channels at once.",
"watch": "Facts from one thread leaking into the other.",
"gain": "No cross-talk between conversations.",
"pay": "More state to manage.",
"pairs": [
"Session Management",
"Context Isolation"
],
"ch": 6
},
{
"num": "6.10",
"name": "Distributed Session Store",
"kind": "Capability / Component",
"what": "Session data held in a shared, fast store such as Redis, so any worker can serve any user.",
"practice": "Cartwheel keeps sessions in Redis with a 30-minute sliding expiry.",
"industry": "RETAIL",
"use": "Many stateless workers.",
"watch": "Storing large documents in the session store.",
"gain": "Scale-out and failover.",
"pay": "Another critical service to run.",
"pairs": [
"Stateless Agent Runtime",
"Session Management"
],
"ch": 6
},
{
"num": "6.11",
"name": "Optimistic Concurrency Control",
"kind": "Design Pattern",
"what": "Each write says which version it read; if someone else wrote first, the write is rejected and retried with fresh data.",
"practice": "Lumen's agent tries to refund a disputed bill at version 12, but a human already wrote version 13. The agent re-reads and re-applies.",
"industry": "TELECOM",
"use": "Two actors, human or agent, that may update the same record.",
"watch": "Ignoring the rejection and forcing the write.",
"gain": "No lost updates; no locks.",
"pay": "Writers must handle rejections.",
"pairs": [
"Versioned State",
"State Reconciliation"
],
"ch": 6
},
{
"num": "6.12",
"name": "Versioned State",
"kind": "Design Pattern",
"what": "Each write creates a new version rather than overwriting, so earlier versions can be compared or restored.",
"practice": "Riverton can show how a permit file looked before and after the agent's update.",
"industry": "PUBLIC SECTOR",
"use": "Rollback, audit and diffing.",
"watch": "Never pruning old versions.",
"gain": "Easy comparison and rollback.",
"pay": "Storage growth.",
"pairs": [
"Optimistic Concurrency Control",
"Event Sourcing"
],
"ch": 6
},
{
"num": "6.13",
"name": "Crash Recovery",
"kind": "Design Pattern",
"what": "Detects dead workers through missed heartbeats and hands their tasks to healthy workers.",
"practice": "A SwiftRoute worker dies mid-task; its lease expires after 30 seconds and another worker claims the task.",
"industry": "LOGISTICS",
"use": "Always, in any distributed runtime.",
"watch": "Lease times so short that slow workers lose tasks.",
"gain": "No orphaned tasks.",
"pay": "Risk of duplicate work without idempotency.",
"pairs": [
"Checkpoint and Resume",
"Tool Idempotency"
],
"ch": 6
},
{
"num": "6.14",
"name": "Long-Running Task Management",
"kind": "Design Pattern",
"what": "Tracks tasks that take hours or days: their status, deadlines, waits and owners.",
"practice": "SwiftRoute's board shows every open exception, how long it has waited, and which ones will miss a deadline.",
"industry": "LOGISTICS",
"use": "Approvals, customs, onboarding.",
"watch": "Tasks that wait forever without a deadline.",
"gain": "Visibility and control over slow work.",
"pay": "Dashboards and alerts to maintain.",
"pairs": [
"Durable Execution",
"Approval Timeout"
],
"ch": 6
},
{
"num": "7.1",
"name": "Circuit Breaker",
"kind": "Design Pattern",
"what": "Counts failures to a dependency. Past a limit it 'opens' and fails calls instantly for a cool-down period, then lets one trial call through.",
"practice": "On Black Friday Cartwheel's breaker opened within seconds of the provider's overload errors and sent traffic to a fallback region.",
"industry": "RETAIL",
"use": "Every remote model or tool.",
"watch": "One breaker for many dependencies. Use one per dependency.",
"gain": "Fast failure instead of slow pile-ups.",
"pay": "Tuning thresholds; some good calls rejected while open.",
"pairs": [
"Model Fallback",
"Timeout Pattern"
],
"ch": 7
},
{
"num": "7.2",
"name": "Retry with Exponential Backoff",
"kind": "Design Pattern",
"what": "Retries a failed call with waits that double each time, plus random jitter so clients do not retry in sync.",
"practice": "SwiftRoute waits 1, 2, 4 seconds plus jitter, honours Retry-After headers, and caps retries at 10% of traffic.",
"industry": "LOGISTICS",
"use": "Transient errors such as 429, 503 or timeouts.",
"watch": "Retrying errors that will never succeed, like a 400.",
"gain": "Recovers from blips without overloading.",
"pay": "Adds latency.",
"pairs": [
"Circuit Breaker",
"Tool Idempotency"
],
"ch": 7
},
{
"num": "7.4",
"name": "Bulkhead Pattern",
"kind": "Design Pattern",
"what": "Separates resources into pools so one workload's failure or overload cannot drain the others.",
"practice": "Lumen gives chat, incident triage and billing audits separate concurrency pools and token quotas.",
"industry": "TELECOM",
"use": "Mixed workloads or tenants sharing infrastructure.",
"watch": "Shared connection pools behind 'separate' bulkheads.",
"gain": "Failures stay contained.",
"pay": "Some capacity sits idle in quiet pools.",
"pairs": [
"Resource Quotas",
"Load Shedding"
],
"ch": 7
},
{
"num": "7.6",
"name": "Graceful Degradation",
"kind": "Design Pattern",
"what": "When something fails, the system gives a reduced but still useful and safe answer instead of an error.",
"practice": "If guidelines are unavailable, Northwind's triage agent says so, gives the nurse line and books a callback.",
"industry": "HEALTHCARE",
"use": "Partial outages.",
"watch": "Degrading safety instead of capability.",
"gain": "Users still get help.",
"pay": "Reduced capability; degraded scripts to maintain.",
"pairs": [
"Model Fallback",
"Human Escalation"
],
"ch": 7
},
{
"num": "7.7",
"name": "Dead Letter Queue",
"kind": "Capability / Component",
"what": "Work that fails repeatedly is moved to a separate queue with its error, for later retry or human handling.",
"practice": "41 ETA updates failed because one carrier was down. They waited in the DLQ and were replayed when it recovered.",
"industry": "LOGISTICS",
"use": "Asynchronous pipelines.",
"watch": "A DLQ nobody monitors.",
"gain": "Nothing lost; failures visible.",
"pay": "Someone must watch and drain it.",
"pairs": [
"Partial Failure Handling",
"Event Replay"
],
"ch": 7
},
{
"num": "7.10",
"name": "Failure Recovery",
"kind": "Operating Practice",
"what": "The routine of detecting, isolating and restarting failed components automatically.",
"practice": "Kubernetes restarts crashed Cartwheel pods; health checks keep traffic away until they are ready.",
"industry": "RETAIL",
"use": "Always.",
"watch": "Restart loops that nobody notices. Alert on restart counts.",
"gain": "Self-healing for common faults.",
"pay": "Can hide recurring problems.",
"pairs": [
"Runtime Health Management",
"Crash Recovery"
],
"ch": 7
},
{
"num": "7.12",
"name": "Partial Failure Handling",
"kind": "Design Pattern",
"what": "Uses the parts of a job that succeeded and clearly reports the parts that did not.",
"practice": "SwiftRoute sends 2,959 of 3,000 updates and lists the 41 failures on the ops board.",
"industry": "LOGISTICS",
"use": "Batch and fan-out jobs.",
"watch": "Reporting 'success' when some items failed.",
"gain": "Most work still delivered.",
"pay": "Callers must handle mixed results.",
"pairs": [
"Dead Letter Queue",
"Fan-Out / Fan-In"
],
"ch": 7
},
{
"num": "7.14",
"name": "Rate Limiting",
"kind": "Design Pattern",
"what": "Caps how many requests or tokens a caller can use per period.",
"practice": "Riverton limits each citizen to 30 assistant messages per hour to protect the shared model quota from abuse.",
"industry": "PUBLIC SECTOR",
"use": "Shared models and APIs.",
"watch": "One global limit instead of per caller.",
"gain": "Protects shared capacity and cost.",
"pay": "Legitimate heavy users may be throttled.",
"pairs": [
"Tenant-Level Rate Limiting",
"Load Shedding"
],
"ch": 7
},
{
"num": "7.15",
"name": "Load Shedding",
"kind": "Design Pattern",
"what": "Under overload, deliberately drops or delays low-priority work so critical work keeps running.",
"practice": "When Lumen's model quota runs hot, billing audits pause first; incident triage is never shed.",
"industry": "TELECOM",
"use": "Peak traffic and partial outages.",
"watch": "No agreed priority order. Decide it before the incident.",
"gain": "Core services survive peaks.",
"pay": "Some work is delayed.",
"pairs": [
"Bulkhead Pattern",
"Rate Limiting"
],
"ch": 7
},
{
"num": "7.16",
"name": "Bounded Execution Loop",
"kind": "Design Pattern",
"what": "Hard limits on steps, tokens, time and spend for every agent run.",
"practice": "After a fraud run made 412 identical calls, Meridian capped runs at 25 steps, 90 seconds and a fixed budget, and stops on duplicate calls.",
"industry": "BANKING",
"use": "Every agent loop.",
"watch": "Limits without a clean handover when hit.",
"gain": "No runaway loops or bills.",
"pay": "A few legitimate long tasks hit the limit.",
"pairs": [
"Agent Execution Loop",
"Execution Budget"
],
"ch": 7
},
{
"num": "8.1",
"name": "Zero Trust Architecture",
"kind": "Architectural Style",
"what": "No call is trusted because of where it comes from. Every request, even inside the network, must prove who it is and that it is allowed.",
"practice": "Inside Meridian's network, the agent still presents a token to the payments API, and the API still checks it.",
"industry": "BANKING",
"use": "Always, and especially for autonomous agents.",
"watch": "Exceptions for 'internal' services that become the weak point.",
"gain": "Breaches cannot move freely inside.",
"pay": "More identity plumbing on every call.",
"pairs": [
"Mutual TLS",
"Identity Propagation"
],
"ch": 8
},
{
"num": "8.2",
"name": "Defense-in-Depth Pattern",
"kind": "Design Pattern",
"what": "Several independent layers of protection, so one failure is not enough for an attack to succeed.",
"practice": "A prompt injection fooled Cartwheel's model, but the refund policy check and the payment limits stopped it.",
"industry": "RETAIL",
"use": "Always.",
"watch": "Layers that all rely on the same assumption.",
"gain": "No single point of failure.",
"pay": "More components to run.",
"pairs": [
"Zero Trust Architecture",
"Defense-in-Depth Guardrails"
],
"ch": 8
},
{
"num": "8.3",
"name": "Agent Identity Pattern",
"kind": "Design Pattern",
"what": "Every agent has its own registered identity, owner and allowed actions, separate from users and generic service accounts.",
"practice": "claims-agent@harborline has its own identity, owner and tool list; logs show exactly which agent did what.",
"industry": "INSURANCE",
"use": "Any organisation with more than one agent.",
"watch": "Agents sharing one service account.",
"gain": "Accountability and precise permissions.",
"pay": "Identity registration and lifecycle work.",
"pairs": [
"Agent Registry",
"Workload Identity"
],
"ch": 8
},
{
"num": "8.4",
"name": "Workload Identity",
"kind": "Capability / Component",
"what": "The platform gives running code a short-lived identity automatically, so no passwords or keys are stored in the agent.",
"practice": "Meridian's agent pods get SPIFFE identities from the platform; there are no API keys in config files.",
"industry": "BANKING",
"use": "Any cloud or Kubernetes deployment.",
"watch": "Falling back to static keys for 'just one' integration.",
"gain": "No static secrets to leak.",
"pay": "Platform setup required.",
"pairs": [
"Token Exchange",
"Secrets Management"
],
"ch": 8
},
{
"num": "8.5",
"name": "Role-Based Access Control (RBAC)",
"kind": "Design Pattern",
"what": "Rights are granted to roles, and people or agents get roles.",
"practice": "At Harborline the 'adjuster' role may read and update claims; 'viewer' may only read.",
"industry": "INSURANCE",
"use": "Stable job functions and coarse access.",
"watch": "Creating a new role for every exception.",
"gain": "Simple and easy to audit.",
"pay": "Coarse; roles multiply over time.",
"pairs": [
"ABAC",
"Least Privilege"
],
"ch": 8
},
{
"num": "8.6",
"name": "Attribute-Based Access Control (ABAC)",
"kind": "Design Pattern",
"what": "Rights depend on attributes of the user, resource and situation, such as amount, region or data class.",
"practice": "Harborline: an adjuster may approve if amount < $5,000 and the claim is in their region and the fraud score is low.",
"industry": "INSURANCE",
"use": "Fine-grained, contextual decisions.",
"watch": "Attributes taken from untrusted input.",
"gain": "Precise, context-aware control.",
"pay": "Harder to reason about and test.",
"pairs": [
"PBAC",
"Risk-Based Approval"
],
"ch": 8
},
{
"num": "8.7",
"name": "Policy-Based Access Control (PBAC)",
"kind": "Design Pattern",
"what": "Access decided by central policies written as code and evaluated by a policy engine.",
"practice": "Riverton's departments share one Cedar policy set; every agent and API asks the same engine.",
"industry": "PUBLIC SECTOR",
"use": "Many systems that should share one source of rules.",
"watch": "Policies copied into each service instead of evaluated centrally.",
"gain": "One source of truth; testable policies.",
"pay": "Needs policy engineering skills.",
"pairs": [
"Policy-as-Code",
"Policy Decision Point"
],
"ch": 8
},
{
"num": "8.8",
"name": "Least Privilege Pattern",
"kind": "Design Pattern",
"what": "Give each agent and each call the smallest rights needed for its task.",
"practice": "Ironforge's reporting agent has read-only access to production data and no write tools at all.",
"industry": "MANUFACTURING",
"use": "Always.",
"watch": "Granting broad rights 'temporarily'.",
"gain": "Smaller blast radius.",
"pay": "More permission design work.",
"pairs": [
"Just-in-Time Access",
"Tool Permission Boundary"
],
"ch": 8
},
{
"num": "8.9",
"name": "Delegated Authorization",
"kind": "Protocol / Standard",
"what": "The agent acts on behalf of a user, with the user's consent and never more than the user's rights (for example OAuth on-behalf-of).",
"practice": "Meridian's assistant calls the payments API on behalf of the relationship manager, limited by that manager's entitlements.",
"industry": "BANKING",
"use": "User-facing agents that act in other systems.",
"watch": "Delegation tokens with long lifetimes.",
"gain": "Agent cannot exceed the user.",
"pay": "Token flows to implement.",
"pairs": [
"Token Exchange",
"Identity Propagation"
],
"ch": 8
},
{
"num": "8.10",
"name": "Just-in-Time Access",
"kind": "Design Pattern",
"what": "Privileged rights are granted only when needed, for a short time and narrow scope, then removed.",
"practice": "Lumen's network agent requests a 15-minute right to restart one router, approved by on-call, then revoked.",
"industry": "TELECOM",
"use": "Privileged actions.",
"watch": "Grants that are never revoked.",
"gain": "No standing privilege to abuse.",
"pay": "Approval step adds delay.",
"pairs": [
"Least Privilege",
"Human Approval Gate"
],
"ch": 8
},
{
"num": "8.11",
"name": "Credential Vault Pattern",
"kind": "Capability / Component",
"what": "Secrets are stored in one secure vault and issued to workloads when needed.",
"practice": "Meridian's agents fetch database credentials from Vault at start-up; nobody sees the values.",
"industry": "BANKING",
"use": "Any secret.",
"watch": "Secrets copied out of the vault into config.",
"gain": "Central control and audit of secrets.",
"pay": "Vault must be highly available.",
"pairs": [
"Secrets Management",
"Workload Identity"
],
"ch": 8
},
{
"num": "8.12",
"name": "Secrets Management",
"kind": "Operating Practice",
"what": "The practice of rotating, leasing, revoking and auditing secrets.",
"practice": "Cartwheel's database passwords for agents expire every hour and are renewed automatically.",
"industry": "RETAIL",
"use": "Always.",
"watch": "Secrets in prompts, logs or traces.",
"gain": "Leaked secrets expire quickly.",
"pay": "Rotation must not break running services.",
"pairs": [
"Credential Vault",
"Audit Trail"
],
"ch": 8
},
{
"num": "8.13",
"name": "Token Exchange Pattern",
"kind": "Protocol / Standard",
"what": "Swaps a broad token for a narrow, short-lived one for the next hop (RFC 8693).",
"practice": "Meridian exchanges the manager's session token for one valid for one transfer, one client, five minutes.",
"industry": "BANKING",
"use": "Multi-hop calls where each hop should get less power.",
"watch": "Exchanged tokens that are no narrower than the original.",
"gain": "Small blast radius per hop.",
"pay": "Extra exchange calls.",
"pairs": [
"Delegated Authorization",
"Least Privilege"
],
"ch": 8
},
{
"num": "8.14",
"name": "Mutual TLS (mTLS)",
"kind": "Protocol / Standard",
"what": "Both sides of a network connection prove their identity with certificates and the link is encrypted.",
"practice": "Northwind's service mesh enforces mTLS between agents, tools and the patient record API.",
"industry": "HEALTHCARE",
"use": "Service-to-service traffic.",
"watch": "Permissive mode left on after rollout.",
"gain": "Strong identity on the wire.",
"pay": "Certificate management.",
"pairs": [
"Zero Trust Architecture",
"Sidecar Pattern"
],
"ch": 8
},
{
"num": "8.15",
"name": "Tenant Isolation",
"kind": "Design Pattern",
"what": "Hard separation between tenants at every layer: data, memory, keys, tools, compute and logs.",
"practice": "Riverton gives each department its own namespace, key, search index and tool list. A planning agent cannot see social-services tools exist.",
"industry": "PUBLIC SECTOR",
"use": "Any shared platform.",
"watch": "Tenant ID taken from the prompt instead of the token.",
"gain": "No cross-tenant leaks.",
"pay": "More infrastructure per tenant.",
"pairs": [
"Tenant Context Propagation",
"Memory Isolation"
],
"ch": 8
},
{
"num": "8.16",
"name": "Identity Propagation",
"kind": "Design Pattern",
"what": "The identity of the person behind a request travels through every hop, so each system knows who it is ultimately acting for.",
"practice": "Meridian's payments API sees both the relationship manager and the agent on each call and logs both.",
"industry": "BANKING",
"use": "Any multi-hop agent call.",
"watch": "Losing the user identity at a queue or batch step.",
"gain": "Correct authorisation and audit downstream.",
"pay": "Header and token plumbing.",
"pairs": [
"Token Exchange",
"Audit Trail"
],
"ch": 8
},
{
"num": "8.17",
"name": "Secure Tool Execution",
"kind": "Design Pattern",
"what": "Tool calls are scoped, sandboxed, validated and audited as one combined control.",
"practice": "Northwind's tool gateway applies scope checks, sandboxing, result scanning and audit to every call.",
"industry": "HEALTHCARE",
"use": "Any tool with side effects.",
"watch": "Some tools bypass the gateway.",
"gain": "Consistent control on every action.",
"pay": "Gateway is critical infrastructure.",
"pairs": [
"Tool Sandboxing",
"Tool Permission Boundary"
],
"ch": 8
},
{
"num": "9.1",
"name": "Input Validation Pattern",
"kind": "Design Pattern",
"what": "Checks every incoming request for type, size, format and required fields before the agent sees it.",
"practice": "Riverton rejects permit uploads over 25 MB and messages over 4,000 characters, with a friendly explanation.",
"industry": "PUBLIC SECTOR",
"use": "Always, at the front door.",
"watch": "Validation only in the user interface, not on the server.",
"gain": "Cheap protection against junk and abuse.",
"pay": "Legitimate edge cases may be rejected.",
"pairs": [
"Schema Validation",
"Rate Limiting"
],
"ch": 9
},
{
"num": "9.2",
"name": "Output Validation Pattern",
"kind": "Design Pattern",
"what": "Checks the agent's reply before it leaves: format, length, required fields and forbidden content.",
"practice": "Meridian's assistant replies must not contain full account numbers; a final check masks any it finds.",
"industry": "BANKING",
"use": "Always, before anything reaches a user or system.",
"watch": "Validating only the happy path; test with bad outputs.",
"gain": "Catches errors the model makes.",
"pay": "Adds latency.",
"pairs": [
"PII Detection and Redaction",
"Schema Validation"
],
"ch": 9
},
{
"num": "9.3",
"name": "Policy Enforcement Point (PEP)",
"kind": "Design Pattern",
"what": "A checkpoint that intercepts an action and refuses to let it proceed until a policy decision says yes.",
"practice": "Harborline's tool gateway is the PEP: every approve_payment waits for the policy engine.",
"industry": "INSURANCE",
"use": "In front of every tool call with side effects.",
"watch": "Actions that can reach systems without passing a PEP.",
"gain": "Rules applied even when the model is fooled.",
"pay": "Every action waits for a decision.",
"pairs": [
"Policy Decision Point",
"Tool Permission Boundary"
],
"ch": 9
},
{
"num": "9.4",
"name": "Policy Decision Point (PDP)",
"kind": "Capability / Component",
"what": "A policy engine that receives a request with context and returns allow, deny or 'needs approval', with a reason.",
"practice": "Harborline's OPA engine decides payouts using adjuster authority, amount and fraud score.",
"industry": "INSURANCE",
"use": "Central, consistent decisions across many agents.",
"watch": "Decisions without recorded reasons.",
"gain": "One consistent decision maker.",
"pay": "Policy writing and testing skills.",
"pairs": [
"Policy-as-Code",
"Policy Enforcement Point"
],
"ch": 9
},
{
"num": "9.5",
"name": "Policy Enforcement Gateway",
"kind": "Design Pattern",
"what": "A PEP deployed as a gateway in front of all tools, so one component enforces policy for everything.",
"practice": "All 140 Cartwheel tools sit behind one gateway that enforces policy, limits and audit.",
"industry": "RETAIL",
"use": "Many tools and agents.",
"watch": "Direct tool routes that bypass the gateway.",
"gain": "One control point, consistent behaviour.",
"pay": "Gateway must be fast and highly available.",
"pairs": [
"Policy Enforcement Point",
"API Gateway"
],
"ch": 9
},
{
"num": "9.6",
"name": "Prompt Injection Defense",
"kind": "Design Pattern",
"what": "Treats any content the agent reads (emails, web pages, documents, tool output) as data, never as instructions, and limits what injected text could make it do.",
"practice": "A hidden line in an email told Cartwheel's agent to refund to a new card. The model drafted it; the refund policy at the gateway refused it.",
"industry": "RETAIL",
"use": "Any agent that reads outside content.",
"watch": "Relying only on detectors. Limit what actions can do.",
"gain": "Injected text becomes powerless at the action boundary.",
"pay": "Detection is never perfect.",
"pairs": [
"Policy Enforcement Point",
"Tool Call Validation"
],
"ch": 9
},
{
"num": "9.7",
"name": "Jailbreak Detection",
"kind": "Capability / Component",
"what": "Spots attempts to trick the model into breaking its rules, such as role-play or 'ignore your instructions'.",
"practice": "Riverton's citizen assistant flags role-play attempts to extract internal guidance and answers with a standard refusal.",
"industry": "PUBLIC SECTOR",
"use": "Public-facing agents.",
"watch": "Treating detection as complete protection.",
"gain": "Reduces abuse and embarrassment.",
"pay": "False positives on harmless messages.",
"pairs": [
"Content Moderation",
"Red-Team Testing"
],
"ch": 9
},
{
"num": "9.8",
"name": "PII Detection and Redaction",
"kind": "Design Pattern",
"what": "Finds personal data such as names, IDs and phone numbers, and replaces it with placeholders before the model sees it or before output leaves.",
"practice": "Northwind replaces patient names and record numbers with  and  ; only authorised viewers see them restored.",
"industry": "HEALTHCARE",
"use": "Any regulated personal data.",
"watch": "Redacting input but not scanning output.",
"gain": "Less personal data in prompts, logs and providers.",
"pay": "Detection misses; some context lost.",
"pairs": [
"Output Validation",
"Data Residency Enforcement"
],
"ch": 9
},
{
"num": "9.9",
"name": "Content Moderation",
"kind": "Capability / Component",
"what": "Blocks harmful, abusive or off-brand content in inputs and outputs.",
"practice": "Cartwheel's moderation model blocks abusive replies and unsafe product advice before they reach customers.",
"industry": "RETAIL",
"use": "Customer-facing agents.",
"watch": "One threshold for all contexts.",
"gain": "Brand and user safety.",
"pay": "Over-blocking can frustrate users.",
"pairs": [
"Jailbreak Detection",
"Output Validation"
],
"ch": 9
},
{
"num": "9.10",
"name": "Semantic Guardrails",
"kind": "Design Pattern",
"what": "Checks the meaning of a reply: is it on topic, grounded in sources, and within what the business is licensed to say?",
"practice": "Meridian's classifier blocks personalised investment advice and checks that every quoted rate appears in the retrieved product sheet.",
"industry": "BANKING",
"use": "Domain-limited or regulated agents.",
"watch": "Unclear rubric for what counts as a violation.",
"gain": "Catches problems keyword rules miss.",
"pay": "Slower and costlier than rules.",
"pairs": [
"Hallucination Detection",
"Output Validation"
],
"ch": 9
},
{
"num": "9.11",
"name": "Schema Validation",
"kind": "Design Pattern",
"what": "Machine-readable output must match an agreed structure, or it is rejected and retried.",
"practice": "Harborline's claim decisions must include amount, currency, reason code and policy clause; missing fields trigger a retry.",
"industry": "INSURANCE",
"use": "Any output read by software.",
"watch": "Lenient parsers that accept broken data.",
"gain": "Reliable integrations.",
"pay": "Retries add latency.",
"pairs": [
"Function Calling",
"Output Validation"
],
"ch": 9
},
{
"num": "9.12",
"name": "Tool Call Validation",
"kind": "Design Pattern",
"what": "Checks the arguments and intent of a tool call against business rules before running it.",
"practice": "Cartwheel rejects refunds larger than the order value or to a payment method never used on the account.",
"industry": "RETAIL",
"use": "Every write tool.",
"watch": "Validating format but not business meaning.",
"gain": "Stops harmful actions regardless of reasoning.",
"pay": "Rules must be maintained.",
"pairs": [
"Policy Enforcement Point",
"Tool Permission Boundary"
],
"ch": 9
},
{
"num": "9.15",
"name": "Defense-in-Depth Guardrails",
"kind": "Design Pattern",
"what": "Several independent guardrails in series, so one miss is caught by the next.",
"practice": "Northwind runs input redaction, injection detection, grounding checks, output scanning and tool policies in series.",
"industry": "HEALTHCARE",
"use": "Always.",
"watch": "Layers that all use the same model and share blind spots.",
"gain": "Robust against any single failure.",
"pay": "Latency and cost of each layer.",
"pairs": [
"Defense-in-Depth Pattern",
"Prompt Injection Defense"
],
"ch": 9
},
{
"num": "9.16",
"name": "Policy-as-Code",
"kind": "Operating Practice",
"what": "Rules are written in code (such as Rego or Cedar), versioned in Git, tested and reviewed like software.",
"practice": "When Harborline's adjuster authority changed, legal reviewed one pull request; tests confirmed the new limits.",
"industry": "INSURANCE",
"use": "Any rule an auditor might ask about.",
"watch": "Policies edited directly in production.",
"gain": "Testable, reviewable, versioned rules.",
"pay": "Requires policy engineering skills.",
"pairs": [
"Policy Decision Point",
"Governance-as-Code"
],
"ch": 9
},
{
"num": "9.17",
"name": "Runtime Policy Enforcement",
"kind": "Design Pattern",
"what": "Policies are checked continuously while agents run, not only when they network agent is checked against change-are designed or deployed.",
"practice": "Each remediation step by Lumen's freeze windows and device criticality at the moment it runs.",
"industry": "TELECOM",
"use": "Autonomous agents that choose their own actions.",
"watch": "Checking once at the start of a long run.",
"gain": "Rules apply to what actually happens.",
"pay": "Runtime overhead.",
"pairs": [
"Policy Enforcement Point",
"Agent Kill Switch"
],
"ch": 9
},
{
"num": "10.1",
"name": "Human Approval Gate",
"kind": "Design Pattern",
"what": "The workflow stops at a defined point and continues only when a person approves.",
"practice": "Meridian's wire transfers wait at a gate until a treasury officer approves in the approval app.",
"industry": "BANKING",
"use": "Irreversible or costly actions.",
"watch": "Gates with no evidence shown, which invite rubber-stamping.",
"gain": "A person owns high-impact decisions.",
"pay": "Delay and staff time.",
"pairs": [
"Workflow Suspension",
"Maker-Checker"
],
"ch": 10
},
{
"num": "10.2",
"name": "Human Escalation Pattern",
"kind": "Design Pattern",
"what": "The agent hands a case to a person when it is unsure, out of scope, or the customer is upset, with a summary of what it tried.",
"practice": "Lumen's agent escalates any customer who mentions cancelling after a third outage, with a summary and suggested goodwill credit.",
"industry": "TELECOM",
"use": "Low confidence, policy exceptions, emotional situations.",
"watch": "Escalating without context, forcing customers to repeat themselves.",
"gain": "Hard cases get human judgement.",
"pay": "Staff workload.",
"pairs": [
"Agent Handoff",
"Exception Handling"
],
"ch": 10
},
{
"num": "10.3",
"name": "Four-Eyes Approval",
"kind": "Design Pattern",
"what": "Two different people must approve before the action happens.",
"practice": "Meridian requires two approvers from different teams for transfers above £250,000; the harness blocks the same person approving twice.",
"industry": "BANKING",
"use": "Large payments and regulated changes.",
"watch": "The same person using two accounts.",
"gain": "Strong protection against error and fraud.",
"pay": "Slower; needs two available people.",
"pairs": [
"Maker-Checker",
"Approval Governance"
],
"ch": 10
},
{
"num": "10.4",
"name": "Maker-Checker Pattern",
"kind": "Design Pattern",
"what": "One party prepares the work (often the agent) and a different party checks it.",
"practice": "Meridian's treasury agent is the maker; a human checker reviews the summary, risk drivers and evidence.",
"industry": "BANKING",
"use": "Banking operations and any separation-of-duties rule.",
"watch": "Checkers who see raw data instead of a clear summary.",
"gain": "Separation of duties built in.",
"pay": "Checker workload.",
"pairs": [
"Four-Eyes Approval",
"Human Approval Gate"
],
"ch": 10
},
{
"num": "10.5",
"name": "Risk-Based Approval",
"kind": "Design Pattern",
"what": "Each action gets a risk score; low risk runs automatically, higher risk needs approval, the highest needs more than one approver.",
"practice": "Harborline auto-pays small, clear claims; adjusters approve mid-size claims; senior adjusters plus a second approver handle large or injury claims.",
"industry": "INSURANCE",
"use": "Mixed-risk traffic.",
"watch": "Thresholds set once and never reviewed.",
"gain": "People focus where it matters.",
"pay": "Risk model must be right and tuned.",
"pairs": [
"Policy-as-Code",
"Human Approval Gate"
],
"ch": 10
},
{
"num": "10.6",
"name": "Exception Handling Pattern",
"kind": "Design Pattern",
"what": "Cases that do not fit the rules are routed to people instead of forced through.",
"practice": "Shipments with hazardous goods or sanctions hits go to SwiftRoute's specialist desk, not the standard agent flow.",
"industry": "LOGISTICS",
"use": "Processes with long tails of unusual cases.",
"watch": "Exceptions hidden inside generic error messages.",
"gain": "Odd cases handled correctly.",
"pay": "Requires specialist capacity.",
"pairs": [
"Human Escalation",
"Dead Letter Queue"
],
"ch": 10
},
{
"num": "10.7",
"name": "Human Override Pattern",
"kind": "Design Pattern",
"what": "A person can stop, pause or change what the agent is doing at any time.",
"practice": "Each Lumen agent has a pause button; supervisors can override a decision and the override is recorded.",
"industry": "TELECOM",
"use": "Always.",
"watch": "Overrides that are not fed back into evaluation.",
"gain": "Humans stay in charge.",
"pay": "Overrides must be tracked and learned from.",
"pairs": [
"Agent Kill Switch",
"Human Feedback Loop"
],
"ch": 10
},
{
"num": "10.8",
"name": "Approval Delegation",
"kind": "Design Pattern",
"what": "Approvers can name a deputy, so approvals continue during absences.",
"practice": "A Northwind clinician on leave delegates prior-auth approvals to a named colleague for two weeks.",
"industry": "HEALTHCARE",
"use": "Any approval chain.",
"watch": "Open-ended delegations that are never revoked.",
"gain": "No stalls during absences.",
"pay": "Delegation must be controlled.",
"pairs": [
"Approval Timeout",
"Approval Governance"
],
"ch": 10
},
{
"num": "10.9",
"name": "Approval Timeout",
"kind": "Design Pattern",
"what": "If nobody decides within a set time, the task escalates to someone else.",
"practice": "Northwind escalates prior-auth tasks after 48 hours, ahead of the payer's 72-hour deadline.",
"industry": "HEALTHCARE",
"use": "SLA-bound processes.",
"watch": "Timeouts that auto-approve. Escalate; do not approve by default.",
"gain": "Deadlines are met.",
"pay": "Escalation paths to maintain.",
"pairs": [
"Approval Delegation",
"Long-Running Task Management"
],
"ch": 10
},
{
"num": "10.10",
"name": "Workflow Suspension",
"kind": "Design Pattern",
"what": "The workflow pauses durably while waiting for a person, releasing compute until a signal resumes it.",
"practice": "Northwind's workflow waits days for a clinician without holding any worker; a signal resumes it.",
"industry": "HEALTHCARE",
"use": "Waits of minutes to days.",
"watch": "Polling loops that keep workers busy.",
"gain": "Waiting costs nothing.",
"pay": "Needs a workflow engine.",
"pairs": [
"Durable Execution",
"Resume After Approval"
],
"ch": 10
},
{
"num": "10.11",
"name": "Resume After Approval",
"kind": "Design Pattern",
"what": "Continues the suspended workflow from its saved checkpoint once a decision arrives, with the decision attached.",
"practice": "Once approved, Meridian's payment workflow continues from the 'Approved' checkpoint and records the approver.",
"industry": "BANKING",
"use": "After any gate.",
"watch": "Resuming with stale data. Re-check key facts after long waits.",
"gain": "No repeated work.",
"pay": "Decision data must be validated.",
"pairs": [
"Checkpoint and Resume",
"Workflow Suspension"
],
"ch": 10
},
{
"num": "10.12",
"name": "Human Feedback Loop",
"kind": "Operating Practice",
"what": "Approvals, edits and rejections are stored and used to improve prompts, policies and tests.",
"practice": "Harborline samples rejected decisions weekly, labels the reason and adds them to the golden dataset.",
"industry": "INSURANCE",
"use": "Continuous improvement.",
"watch": "Collecting feedback nobody reads.",
"gain": "The agent improves from real use.",
"pay": "Labelling effort.",
"pairs": [
"Golden Dataset",
"Continuous Evaluation"
],
"ch": 10
},
{
"num": "10.13",
"name": "Supervisory Control",
"kind": "Design Pattern",
"what": "People watch a fleet of agents and step in by exception, instead of approving every action.",
"practice": "A Lumen supervisor watches overnight remediations with pause buttons and one-click rollback for 30 minutes.",
"industry": "TELECOM",
"use": "Fast, reversible, high-volume actions.",
"watch": "Too many agents per supervisor to watch meaningfully.",
"gain": "Speed with a safety net.",
"pay": "Only suits reversible actions.",
"pairs": [
"Human Override",
"Agent Kill Switch"
],
"ch": 10
},
{
"num": "11.1",
"name": "Durable Execution Pattern",
"kind": "Design Pattern",
"what": "Workflow code whose progress is recorded automatically, so it survives crashes, restarts and long waits and continues exactly where it left off.",
"practice": "SwiftRoute's rebooking runs on Temporal; a deploy in the middle of a booking simply resumes afterwards.",
"industry": "LOGISTICS",
"use": "Any multi-step business process.",
"watch": "Non-deterministic code inside workflows (random, clock).",
"gain": "Reliable long processes without custom recovery code.",
"pay": "A workflow engine to run and learn.",
"pairs": [
"Persistent Execution",
"Workflow Replay"
],
"ch": 11
},
{
"num": "11.2",
"name": "Workflow-as-Code",
"kind": "Operating Practice",
"what": "Processes are written in ordinary code and versioned in Git rather than drawn in a proprietary tool.",
"practice": "Meridian's account-opening flow is Python code with tests and pull requests.",
"industry": "BANKING",
"use": "Engineering teams own the process.",
"watch": "Business rules hidden deep in code; keep them in policies.",
"gain": "Testable, reviewable processes.",
"pay": "Business users cannot edit directly.",
"pairs": [
"Durable Execution",
"Workflow Versioning"
],
"ch": 11
},
{
"num": "11.3",
"name": "DAG-Based Execution",
"kind": "Design Pattern",
"what": "Steps arranged as a directed graph without loops, so independent steps run in parallel and dependent ones wait.",
"practice": "Cartwheel's nightly product-review pipeline: fetch, then classify and translate in parallel, then publish.",
"industry": "RETAIL",
"use": "Data and batch pipelines.",
"watch": "Hidden dependencies not drawn in the graph.",
"gain": "Clear dependencies and parallelism.",
"pay": "No loops; less suited to conversations.",
"pairs": [
"Fan-Out / Fan-In",
"Sequential Agent"
],
"ch": 11
},
{
"num": "11.4",
"name": "State Machine Workflow",
"kind": "Design Pattern",
"what": "The process is modelled as states and transitions, with the workflow engine enforcing them.",
"practice": "Riverton's permit: Intake, Zoning review, Public notice, Inspection, Decision.",
"industry": "PUBLIC SECTOR",
"use": "Stage-gated regulated processes.",
"watch": "Too many states.",
"gain": "Clear stages for staff and auditors.",
"pay": "Rigid for unusual cases.",
"pairs": [
"State Machine Pattern",
"Long-Running Transaction"
],
"ch": 11
},
{
"num": "11.5",
"name": "Saga Pattern",
"kind": "Design Pattern",
"what": "A long transaction split into local steps, each with a compensation that undoes it if a later step fails.",
"practice": "Cartwheel's order: reserve stock, charge card, book carrier. If booking fails, refund the card and release stock.",
"industry": "RETAIL",
"use": "Changes spanning several services or systems.",
"watch": "Steps that cannot be undone placed early. Put them last.",
"gain": "Consistency without distributed locks.",
"pay": "Compensations must be designed for every step.",
"pairs": [
"Compensation Pattern",
"Saga Orchestration"
],
"ch": 11
},
{
"num": "11.6",
"name": "Saga Choreography",
"kind": "Design Pattern",
"what": "Each service listens for events and reacts, without a central coordinator; compensations are triggered by failure events.",
"practice": "A 'ShipmentDelayed' event makes SwiftRoute's notification and replanning services act independently.",
"industry": "LOGISTICS",
"use": "Short sagas between loosely coupled teams.",
"watch": "Cycles of events nobody intended.",
"gain": "Loose coupling.",
"pay": "Hard to see the whole flow.",
"pairs": [
"Event Bus",
"Saga Orchestration"
],
"ch": 11
},
{
"num": "11.7",
"name": "Saga Orchestration",
"kind": "Design Pattern",
"what": "A central coordinator runs each step, records progress and triggers compensations in reverse order on failure.",
"practice": "Harborline's payout orchestrator updates claims, ledger and reinsurer; if the reinsurer fails, it reverses the ledger entry.",
"industry": "INSURANCE",
"use": "Agent-driven processes and many steps.",
"watch": "Coordinator becoming a single point of failure; run it on a durable engine.",
"gain": "One place to see and control the flow.",
"pay": "Coordinator knows every step.",
"pairs": [
"Durable Execution",
"Compensation Pattern"
],
"ch": 11
},
{
"num": "11.8",
"name": "Transactional Outbox",
"kind": "Design Pattern",
"what": "A database change and the event announcing it are saved in one transaction; a relay publishes the event afterwards.",
"practice": "Meridian saves the loan row and a 'LoanApproved' outbox row together; Debezium publishes the outbox.",
"industry": "BANKING",
"use": "Any state change that must emit an event.",
"watch": "Publishing directly from application code after the commit.",
"gain": "No lost or phantom events.",
"pay": "Relay process to run.",
"pairs": [
"Transactional Inbox",
"Change Data Capture"
],
"ch": 11
},
{
"num": "11.9",
"name": "Transactional Inbox",
"kind": "Design Pattern",
"what": "Incoming messages are recorded with their ID in the same transaction as their processing, so duplicates are ignored.",
"practice": "A repeated 'PaymentReceived' event is ignored by Meridian's collections service because its ID is already in the inbox.",
"industry": "BANKING",
"use": "At-least-once delivery.",
"watch": "Using message content instead of a stable ID.",
"gain": "Exactly-once effect.",
"pay": "Inbox storage.",
"pairs": [
"Event Deduplication",
"Transactional Outbox"
],
"ch": 11
},
{
"num": "11.10",
"name": "Two-Phase Commit (2PC)",
"kind": "Protocol / Standard",
"what": "A coordinator asks all participants to prepare, then tells all to commit or all to abort.",
"practice": "Meridian uses 2PC inside its core banking database cluster, never across agents and SaaS APIs.",
"industry": "BANKING",
"use": "Short transactions within one database family that supports it.",
"watch": "Using it across microservices or slow partners.",
"gain": "True all-or-nothing.",
"pay": "Locks, blocking, and poor fit across services.",
"pairs": [
"Saga Pattern"
],
"ch": 11
},
{
"num": "11.11",
"name": "Compensation Pattern",
"kind": "Design Pattern",
"what": "A business action that reverses an earlier step, such as a refund for a charge or a cancellation for a booking.",
"practice": "SwiftRoute's 'cancel booking' compensation runs if payment fails after a carrier was booked.",
"industry": "LOGISTICS",
"use": "Every saga step.",
"watch": "Compensations that are not idempotent.",
"gain": "Clean recovery from partial failure.",
"pay": "Some actions cannot be truly undone.",
"pairs": [
"Saga Pattern",
"Tool Idempotency"
],
"ch": 11
},
{
"num": "11.12",
"name": "Long-Running Transaction",
"kind": "Design Pattern",
"what": "A business transaction that spans days or weeks with checkpoints, timers and human steps.",
"practice": "Riverton permits take six to ten weeks with waiting periods and inspections.",
"industry": "PUBLIC SECTOR",
"use": "Permits, onboarding, customs, claims.",
"watch": "No visibility of where each case is waiting.",
"gain": "Models real business timelines.",
"pay": "Versioning and monitoring needed.",
"pairs": [
"Workflow Versioning",
"Long-Running Task Management"
],
"ch": 11
},
{
"num": "11.13",
"name": "Event-Driven Workflow",
"kind": "Architectural Style",
"what": "Workflow steps start when business events arrive rather than on a fixed schedule.",
"practice": "'CustomsCleared' triggers SwiftRoute's delivery-booking step within seconds.",
"industry": "LOGISTICS",
"use": "Reactive operations.",
"watch": "Missing events stalling workflows; add timers.",
"gain": "Fast, efficient processes.",
"pay": "Harder to trace end to end.",
"pairs": [
"Event Bus",
"Saga Choreography"
],
"ch": 11
},
{
"num": "11.14",
"name": "Workflow Checkpointing",
"kind": "Design Pattern",
"what": "Workflow state is saved between steps so it can resume after failure.",
"practice": "Harborline's claims workflow checkpoints after each external call.",
"industry": "INSURANCE",
"use": "Every workflow.",
"watch": "Checkpoints mid-write.",
"gain": "Recovery without repeating steps.",
"pay": "Storage and write overhead.",
"pairs": [
"Checkpoint and Resume",
"Durable Execution"
],
"ch": 11
},
{
"num": "11.15",
"name": "Workflow Versioning",
"kind": "Design Pattern",
"what": "Running cases keep the logic version they started with; new cases use the new version.",
"practice": "When Riverton changed the notice period from 14 to 21 days, in-progress permits finished on the old rule.",
"industry": "PUBLIC SECTOR",
"use": "Processes that outlive releases.",
"watch": "Changing logic under running cases.",
"gain": "Safe changes to live processes.",
"pay": "Several versions to support.",
"pairs": [
"Workflow-as-Code",
"Backward Compatibility"
],
"ch": 11
},
{
"num": "11.16",
"name": "Workflow Replay",
"kind": "Design Pattern",
"what": "Rebuilds a workflow's state by replaying its recorded history.",
"practice": "SwiftRoute replays a stuck rebooking to see exactly which step and input caused it.",
"industry": "LOGISTICS",
"use": "Debugging and recovery.",
"watch": "Code changes that break replay of old histories.",
"gain": "Precise debugging.",
"pay": "Replay must be deterministic.",
"pairs": [
"Durable Execution",
"State Replay"
],
"ch": 11
},
{
"num": "12.1",
"name": "Tenant-Aware Agent Runtime",
"kind": "Design Pattern",
"what": "The runtime knows which tenant each run belongs to and applies that tenant's settings, limits and policies.",
"practice": "Harborline's SaaS platform loads each insurer's model, tools and policies when a run starts.",
"industry": "INSURANCE",
"use": "Any shared platform.",
"watch": "Defaults that silently apply one tenant's settings to another.",
"gain": "Correct behaviour per tenant.",
"pay": "Configuration management.",
"pairs": [
"Tenant Context Propagation",
"Tenant-Level Model Configuration"
],
"ch": 12
},
{
"num": "12.2",
"name": "Tenant Context Propagation",
"kind": "Design Pattern",
"what": "The tenant ID, taken from the verified token, travels with every call, queue message, cache key, query and log.",
"practice": "A semantic cache without tenant in its key returned insurer A's wording to insurer B. Adding tenant to every key fixed it.",
"industry": "INSURANCE",
"use": "Always.",
"watch": "Tenant read from request body or prompt.",
"gain": "Isolation enforced at every layer.",
"pay": "Plumbing in every component.",
"pairs": [
"Tenant Isolation",
"Identity Propagation"
],
"ch": 12
},
{
"num": "12.4",
"name": "Shared-Nothing Architecture",
"kind": "Architectural Style",
"what": "Tenants share no runtime, storage or network; each has its own stack.",
"practice": "Northwind runs on its own dedicated stack, including keys and model endpoints.",
"industry": "HEALTHCARE",
"use": "Highest-risk tenants.",
"watch": "Shared management tools that cross the boundary.",
"gain": "Simplest isolation argument.",
"pay": "Highest cost.",
"pairs": [
"Database-per-Tenant",
"Data Residency Enforcement"
],
"ch": 12
},
{
"num": "12.5",
"name": "Shared Database, Separate Schema",
"kind": "Design Pattern",
"what": "One database server, with a separate schema per tenant.",
"practice": "Riverton's departments each have a schema in one Postgres cluster.",
"industry": "PUBLIC SECTOR",
"use": "Moderate isolation at moderate cost.",
"watch": "Cross-schema queries in shared code.",
"gain": "Good isolation; easier operations.",
"pay": "Many schemas to migrate.",
"pairs": [
"Database-per-Tenant",
"Tenant Isolation"
],
"ch": 12
},
{
"num": "12.6",
"name": "Database-per-Tenant",
"kind": "Design Pattern",
"what": "Each tenant gets its own database.",
"practice": "Meridian's platform gives each subsidiary bank its own database and encryption key.",
"industry": "BANKING",
"use": "Regulated or very large tenants.",
"watch": "Connection pools that can point at the wrong database.",
"gain": "Strong isolation; easy per-tenant backup.",
"pay": "More databases to run.",
"pairs": [
"Shared-Nothing Architecture"
],
"ch": 12
},
{
"num": "12.7",
"name": "Tenant-Specific Memory",
"kind": "Design Pattern",
"what": "Each tenant's memory lives in its own store or namespace.",
"practice": "Each marketplace seller on Cartwheel has a separate memory namespace for its shop assistant.",
"industry": "RETAIL",
"use": "Agents with long-term memory on shared platforms.",
"watch": "Shared embeddings indexes without filters.",
"gain": "No memory leaks between tenants.",
"pay": "More namespaces.",
"pairs": [
"Memory Isolation"
],
"ch": 12
},
{
"num": "12.8",
"name": "Tenant-Specific Tool Registry",
"kind": "Design Pattern",
"what": "Each tenant sees only the tools enabled for it.",
"practice": "Insurer A's agent sees its own policy system tools; insurer B's sees different ones.",
"industry": "INSURANCE",
"use": "Different integrations per tenant.",
"watch": "Global tools that act across tenants.",
"gain": "Least privilege per tenant.",
"pay": "Registry filtering logic.",
"pairs": [
"Tool Registry",
"Least Privilege"
],
"ch": 12
},
{
"num": "12.9",
"name": "Tenant-Level Policy Enforcement",
"kind": "Design Pattern",
"what": "Each tenant can have its own policies, all evaluated by one engine.",
"practice": "Insurer A auto-pays up to $2,000; insurer B up to $5,000. Same engine, different policy data.",
"industry": "INSURANCE",
"use": "Tenants with different risk appetites.",
"watch": "Copy-pasted policies that drift.",
"gain": "Flexibility with one engine.",
"pay": "Policy data management.",
"pairs": [
"Policy-as-Code",
"Policy Decision Point"
],
"ch": 12
},
{
"num": "12.10",
"name": "Tenant-Level Rate Limiting",
"kind": "Design Pattern",
"what": "Separate request and token limits per tenant.",
"practice": "Each of Lumen's 40 wholesale carriers has its own token bucket at the gateway.",
"industry": "TELECOM",
"use": "Shared model quotas.",
"watch": "Limits per user only, not per tenant.",
"gain": "No tenant can starve others.",
"pay": "Limits need tuning.",
"pairs": [
"Rate Limiting",
"Noisy Neighbor Isolation"
],
"ch": 12
},
{
"num": "12.11",
"name": "Tenant-Level Model Configuration",
"kind": "Design Pattern",
"what": "Each tenant chooses its models, regions and parameters.",
"practice": "An EU insurer on Harborline's platform uses only EU-hosted models.",
"industry": "INSURANCE",
"use": "Data residency, contracts or quality needs.",
"watch": "Configurations not validated against policy.",
"gain": "Meets contractual and legal needs.",
"pay": "More configurations to test.",
"pairs": [
"Model Router",
"Data Residency Enforcement"
],
"ch": 12
},
{
"num": "12.12",
"name": "Tenant-Level Audit Logging",
"kind": "Design Pattern",
"what": "Logs and audit records can be filtered and exported per tenant.",
"practice": "Each insurer receives its own monthly audit export of agent actions.",
"industry": "INSURANCE",
"use": "Customer audits.",
"watch": "Exports that include other tenants' entries.",
"gain": "Easy customer audits.",
"pay": "Export tooling.",
"pairs": [
"Audit Trail",
"Regulatory Evidence Collection"
],
"ch": 12
},
{
"num": "12.13",
"name": "Resource Quotas",
"kind": "Design Pattern",
"what": "Caps on compute, storage and tokens per tenant or team.",
"practice": "Harborline tenants get monthly token quotas with alerts at 80%.",
"industry": "INSURANCE",
"use": "Cost control and fairness.",
"watch": "Quotas without alerts before they bite.",
"gain": "Predictable cost.",
"pay": "Tasks may be throttled.",
"pairs": [
"Budget Enforcement",
"Usage Metering"
],
"ch": 12
},
{
"num": "12.14",
"name": "Fair Scheduling",
"kind": "Design Pattern",
"what": "Weighted queueing so every tenant gets its share of capacity.",
"practice": "Lumen's scheduler gives each carrier weighted turns, so one big batch cannot block others.",
"industry": "TELECOM",
"use": "Contention between tenants.",
"watch": "First-come-first-served queues.",
"gain": "Predictable service for all.",
"pay": "Scheduler complexity.",
"pairs": [
"Noisy Neighbor Isolation",
"Queue-Based Load Leveling"
],
"ch": 12
},
{
"num": "12.15",
"name": "Noisy Neighbor Isolation",
"kind": "Design Pattern",
"what": "Ensures one tenant's spike cannot degrade others, using quotas, separate pools and fair queues.",
"practice": "After one carrier's batch slowed everyone, Lumen gave large tenants a reserved worker pool.",
"industry": "TELECOM",
"use": "Bursty multi-tenant workloads.",
"watch": "Shared hidden bottlenecks such as one database.",
"gain": "Stable performance for all.",
"pay": "Reserved capacity costs.",
"pairs": [
"Bulkhead Pattern",
"Fair Scheduling"
],
"ch": 12
},
{
"num": "13.1",
"name": "Model Router Pattern",
"kind": "Design Pattern",
"what": "Chooses which model answers each request, using rules or a small learned classifier.",
"practice": "Cartwheel's router sends simple order questions to a small model and complex complaints to a frontier model.",
"industry": "RETAIL",
"use": "Traffic of mixed difficulty, cost or sensitivity.",
"watch": "Routing on cost alone and ignoring data rules.",
"gain": "Right model for each job; big savings.",
"pay": "Routing mistakes reduce quality.",
"pairs": [
"Model Cascading",
"Local Model Routing"
],
"ch": 13
},
{
"num": "13.2",
"name": "Model Gateway",
"kind": "Capability / Component",
"what": "One entry point for all model calls, providing authentication, routing, quotas, caching, logging and failover.",
"practice": "Every Meridian model call passes one gateway that logs model version, tokens and cost.",
"industry": "BANKING",
"use": "More than one model, provider or team.",
"watch": "Teams calling providers directly 'just for testing'.",
"gain": "Central control and visibility.",
"pay": "Critical dependency; must be highly available.",
"pairs": [
"Model Abstraction Layer",
"Token Budget Management"
],
"ch": 13
},
{
"num": "13.3",
"name": "Model Abstraction Layer",
"kind": "Design Pattern",
"what": "One API for calling models, hiding differences between providers.",
"practice": "Harborline's agents call chat() ; switching providers changes configuration, not code.",
"industry": "INSURANCE",
"use": "Avoiding lock-in.",
"watch": "Assuming providers behave identically; evaluate after switching.",
"gain": "Provider changes are cheap.",
"pay": "Advanced provider features may be hidden.",
"pairs": [
"Model Gateway",
"Tool Abstraction Layer"
],
"ch": 13
},
{
"num": "13.4",
"name": "Multi-Model Routing",
"kind": "Design Pattern",
"what": "Different steps of one agent use different models.",
"practice": "Meridian: small model for intent, vision model for payslips, frontier model for credit memos.",
"industry": "BANKING",
"use": "Agents with a mix of hard and easy steps.",
"watch": "Forgetting to evaluate each step's model separately.",
"gain": "Quality where needed, savings elsewhere.",
"pay": "More models to evaluate.",
"pairs": [
"Model Selection by Task",
"Planner-Executor"
],
"ch": 13
},
{
"num": "13.5",
"name": "Model Fallback",
"kind": "Design Pattern",
"what": "When a model fails or is rate-limited, the gateway sends the request to a backup model of similar capability.",
"practice": "During an outage, Cartwheel's gateway shifted traffic to the same tier from another provider within seconds.",
"industry": "RETAIL",
"use": "Provider outages and quota limits.",
"watch": "Untested fallbacks. Run the evaluation suite on them too.",
"gain": "Service continues through outages.",
"pay": "Backup may behave differently.",
"pairs": [
"Circuit Breaker",
"Graceful Degradation"
],
"ch": 13
},
{
"num": "13.6",
"name": "Model Cascading",
"kind": "Design Pattern",
"what": "A cheap model tries first; only uncertain or high-risk cases climb to more capable models.",
"practice": "Cartwheel classifies two million reviews a month; most stop at the small model, and anything mentioning injury goes straight to the top tier.",
"industry": "RETAIL",
"use": "High volume with varied difficulty.",
"watch": "A confidently wrong small model. Track escalation rates.",
"gain": "Large cost savings at scale.",
"pay": "Needs calibrated confidence.",
"pairs": [
"Model Router",
"Model Selection by Cost"
],
"ch": 13
},
{
"num": "13.7",
"name": "Model Load Balancing",
"kind": "Design Pattern",
"what": "Spreads requests across several deployments, regions or keys.",
"practice": "Lumen spreads chat traffic across three regional deployments, each with its own quota.",
"industry": "TELECOM",
"use": "High throughput or per-deployment quotas.",
"watch": "Ignoring data residency when balancing across regions.",
"gain": "Higher throughput and resilience.",
"pay": "More deployments to manage.",
"pairs": [
"Model Fallback",
"Multi-Region Architecture"
],
"ch": 13
},
{
"num": "13.8",
"name": "Model Selection by Task",
"kind": "Design Pattern",
"what": "Each kind of task is mapped to the model that does it best.",
"practice": "Ironforge uses a vision model for weld images, a code model for analysis scripts and a general model for reports.",
"industry": "MANUFACTURING",
"use": "Distinct task types such as extraction, reasoning or code.",
"watch": "Mapping chosen once and never re-tested.",
"gain": "Best quality per task.",
"pay": "Several models to evaluate.",
"pairs": [
"Multi-Model Routing"
],
"ch": 13
},
{
"num": "13.9",
"name": "Model Selection by Cost",
"kind": "Design Pattern",
"what": "Chooses the cheapest model that meets the quality bar for the task.",
"practice": "SwiftRoute's batch classification uses the cheapest model whose evaluation score passes the bar.",
"industry": "LOGISTICS",
"use": "Cost targets.",
"watch": "Choosing purely by price.",
"gain": "Lower spend.",
"pay": "Quality must be monitored.",
"pairs": [
"Model Cascading",
"Cost Attribution"
],
"ch": 13
},
{
"num": "13.10",
"name": "Model Selection by Latency",
"kind": "Design Pattern",
"what": "Chooses models that meet a response-time target.",
"practice": "Lumen's voice assistant must reply in under a second, so it uses a fast small model and streams responses.",
"industry": "TELECOM",
"use": "Real-time chat or voice.",
"watch": "Measuring average latency instead of p95.",
"gain": "Responsive experience.",
"pay": "Smaller models may be less capable.",
"pairs": [
"SLM Routing",
"Model Router"
],
"ch": 13
},
{
"num": "13.11",
"name": "Small Language Model (SLM) Routing",
"kind": "Design Pattern",
"what": "Sends narrow, simple tasks to small language models.",
"practice": "Cartwheel's intent detection runs on a fine-tuned small model at a fraction of the cost.",
"industry": "RETAIL",
"use": "Classification, extraction, intent detection.",
"watch": "Using SLMs for tasks that need broad knowledge.",
"gain": "Very low cost and latency.",
"pay": "Limited reasoning ability.",
"pairs": [
"Model Cascading",
"Local Model Routing"
],
"ch": 13
},
{
"num": "13.12",
"name": "Local Model Routing",
"kind": "Design Pattern",
"what": "Sensitive data is sent only to models running inside the organisation's own environment.",
"practice": "Northwind routes notes with patient identifiers only to self-hosted models; a misrouted call is blocked.",
"industry": "HEALTHCARE",
"use": "Data residency or confidentiality.",
"watch": "Classification labels missing, so data slips through.",
"gain": "Data never leaves your control.",
"pay": "You must run and scale the models.",
"pairs": [
"PII Detection and Redaction",
"Inference Gateway"
],
"ch": 13
},
{
"num": "13.13",
"name": "Cloud Model Routing",
"kind": "Design Pattern",
"what": "Uses hosted frontier models for tasks that need their capability and where data rules allow.",
"practice": "Meridian sends de-identified credit memo drafting to a cloud frontier model under a zero-retention contract.",
"industry": "BANKING",
"use": "Hard reasoning on permitted data.",
"watch": "Sending data the contract does not cover.",
"gain": "Best available capability.",
"pay": "Data and dependency on a provider.",
"pairs": [
"Local Model Routing",
"Data Residency Enforcement"
],
"ch": 13
},
{
"num": "13.14",
"name": "Prompt Versioning",
"kind": "Operating Practice",
"what": "Prompts have IDs, versions and owners and are released through a pipeline with evaluation.",
"practice": "credit-memo@3.1.0 ships only if its score beats 3.0.4 on the golden set.",
"industry": "BANKING",
"use": "Always.",
"watch": "Prompts edited live in production.",
"gain": "Safe, traceable prompt changes.",
"pay": "Process overhead.",
"pairs": [
"Evaluation-Gated Deployment",
"Continuous Prompt Deployment"
],
"ch": 13
},
{
"num": "13.15",
"name": "Model Versioning",
"kind": "Operating Practice",
"what": "Pin exact model versions and test new ones before switching.",
"practice": "Harborline runs a new model version in shadow for two weeks before switching the router.",
"industry": "INSURANCE",
"use": "Always.",
"watch": "Using 'latest' aliases in production.",
"gain": "No surprise behaviour changes.",
"pay": "Must track provider deprecations.",
"pairs": [
"Shadow Deployment",
"Prompt Versioning"
],
"ch": 13
},
{
"num": "13.16",
"name": "Token Budget Management",
"kind": "Design Pattern",
"what": "Limits tokens per call, task and tenant, enforced at the gateway.",
"practice": "Lumen caps the bill explainer at a fixed token budget per conversation.",
"industry": "TELECOM",
"use": "Cost control.",
"watch": "Budgets without a graceful message when hit.",
"gain": "Predictable spend.",
"pay": "Answers may be cut short.",
"pairs": [
"Execution Budget",
"Context Budget Allocation"
],
"ch": 13
},
{
"num": "13.17",
"name": "Semantic Cache",
"kind": "Capability / Component",
"what": "Stores answers and returns them for later questions with the same meaning.",
"practice": "Cartwheel answers 'what is your return window?' from cache, scoped by tenant, language and prompt version.",
"industry": "RETAIL",
"use": "Repetitive questions with stable answers.",
"watch": "Caching personal or account-specific answers.",
"gain": "Near-zero cost and latency on repeats.",
"pay": "Risk of stale or wrong-context answers.",
"pairs": [
"Context Caching",
"Knowledge Freshness Management"
],
"ch": 13
},
{
"num": "13.18",
"name": "Inference Gateway",
"kind": "Capability / Component",
"what": "A serving layer for self-hosted models: batching, scaling, routing to GPUs.",
"practice": "Northwind serves local models with vLLM behind an inference gateway on a GPU node pool.",
"industry": "HEALTHCARE",
"use": "Running your own models.",
"watch": "No autoscaling, leaving GPUs idle or overloaded.",
"gain": "Efficient use of GPUs.",
"pay": "Operational expertise needed.",
"pairs": [
"GPU Scheduling",
"Local Model Routing"
],
"ch": 13
},
{
"num": "14.1",
"name": "Naive RAG",
"kind": "Algorithm / Technique",
"what": "Embed the question, find the top few similar chunks, put them in the prompt, and ask the model to answer.",
"practice": "Ironforge's first manual search took a weekend to build and missed every question containing a part number.",
"industry": "MANUFACTURING",
"use": "Prototypes and small, clean document sets.",
"watch": "Shipping a prototype to production unchanged.",
"gain": "Very quick to build.",
"pay": "Weak on codes, permissions and complex questions.",
"pairs": [
"Advanced RAG"
],
"ch": 14
},
{
"num": "14.2",
"name": "Advanced RAG",
"kind": "Algorithm / Technique",
"what": "Adds query rewriting, hybrid search, metadata filters, re-ranking and compression to naive RAG.",
"practice": "Harborline's policy search rewrites the question, searches by keyword and meaning, filters by product, re-ranks and compresses.",
"industry": "INSURANCE",
"use": "Production document search.",
"watch": "Adding stages without measuring each one.",
"gain": "Much better accuracy.",
"pay": "More components and latency.",
"pairs": [
"Hybrid Search",
"Re-ranking"
],
"ch": 14
},
{
"num": "14.3",
"name": "Agentic RAG",
"kind": "Algorithm / Technique",
"what": "The agent decides whether to search, which source to use, and whether it needs to search again.",
"practice": "'Is flood covered and has this customer claimed before?' The agent searches policy wording and queries the claims database separately.",
"industry": "INSURANCE",
"use": "Multi-part or multi-source questions.",
"watch": "Agents that search in loops; cap retrieval steps.",
"gain": "Handles complex questions.",
"pay": "More calls and latency.",
"pairs": [
"Retrieval Router",
"Just-in-Time Retrieval"
],
"ch": 14
},
{
"num": "14.4",
"name": "Graph RAG",
"kind": "Algorithm / Technique",
"what": "Retrieves entities and relationships from a knowledge graph, then lets the model explain the result.",
"practice": "'Which customers are hit if Rotterdam closes?' Terminal to vessels to containers to customers in one traversal.",
"industry": "LOGISTICS",
"use": "Questions about connections and impact.",
"watch": "Graphs that go stale.",
"gain": "Answers multi-hop questions.",
"pay": "Graph building and upkeep.",
"pairs": [
"Knowledge Graph Retrieval",
"Graph Memory"
],
"ch": 14
},
{
"num": "14.5",
"name": "Hybrid Search",
"kind": "Algorithm / Technique",
"what": "Runs keyword search and meaning-based search together and merges the results.",
"practice": "Ironforge finds 'SP-4410 thermal seizure' by keyword for the part number and by meaning for the symptom.",
"industry": "MANUFACTURING",
"use": "Text with codes, IDs and jargon.",
"watch": "Poor merging; use reciprocal rank fusion or similar.",
"gain": "Catches both exact terms and meaning.",
"pay": "Two indexes to run.",
"pairs": [
"Re-ranking",
"Query Expansion"
],
"ch": 14
},
{
"num": "14.6",
"name": "Query Rewriting",
"kind": "Algorithm / Technique",
"what": "Rephrases vague or conversational questions into clear search queries.",
"practice": "'Can I send the blue one back?' becomes 'return policy for item SKU 8812 ordered 3 June'.",
"industry": "RETAIL",
"use": "Chat-style questions.",
"watch": "Not logging the rewrite for debugging.",
"gain": "Better retrieval.",
"pay": "Rewrites can change the meaning.",
"pairs": [
"Query Expansion",
"Multi-Query Retrieval"
],
"ch": 14
},
{
"num": "14.7",
"name": "Query Expansion",
"kind": "Algorithm / Technique",
"what": "Adds synonyms and related terms to a query.",
"practice": "Northwind expands 'heart attack' to include 'myocardial infarction' and 'MI'.",
"industry": "HEALTHCARE",
"use": "Jargon and vocabulary gaps.",
"watch": "Expanding without re-ranking afterwards.",
"gain": "Higher recall.",
"pay": "Can add noise.",
"pairs": [
"Query Rewriting",
"Re-ranking"
],
"ch": 14
},
{
"num": "14.8",
"name": "Multi-Query Retrieval",
"kind": "Algorithm / Technique",
"what": "Generates several versions of a query, searches each and merges results.",
"practice": "Meridian runs three phrasings of a compliance question and merges the results.",
"industry": "BANKING",
"use": "Broad or ambiguous questions.",
"watch": "Duplicates crowding results; de-duplicate.",
"gain": "Better coverage.",
"pay": "More search calls.",
"pairs": [
"Query Rewriting",
"Hybrid Search"
],
"ch": 14
},
{
"num": "14.9",
"name": "Metadata Filtering",
"kind": "Design Pattern",
"what": "Filters search by attributes such as date, product, region or permission.",
"practice": "Harborline filters policy wording by product and policy year before ranking.",
"industry": "INSURANCE",
"use": "Large mixed collections.",
"watch": "Missing metadata on older documents.",
"gain": "Precise, relevant results.",
"pay": "Metadata must be accurate.",
"pairs": [
"Access-Controlled Retrieval",
"Document Versioning"
],
"ch": 14
},
{
"num": "14.10",
"name": "Re-ranking",
"kind": "Algorithm / Technique",
"what": "A second, more careful model scores the top candidates against the question and reorders them.",
"practice": "Ironforge re-ranks the top 50 hits with a cross-encoder and keeps the best 8.",
"industry": "MANUFACTURING",
"use": "Precision matters.",
"watch": "Re-ranking too few candidates to matter.",
"gain": "Much better top results.",
"pay": "Extra latency and cost.",
"pairs": [
"Hybrid Search",
"Contextual Compression"
],
"ch": 14
},
{
"num": "14.11",
"name": "Contextual Compression",
"kind": "Algorithm / Technique",
"what": "Keeps only the sentences of each retrieved chunk that relate to the question.",
"practice": "Meridian trims 20-page policy sections to the three paragraphs that matter.",
"industry": "BANKING",
"use": "Long documents.",
"watch": "Compressing away definitions the answer relies on.",
"gain": "Smaller, focused context.",
"pay": "May drop needed context.",
"pairs": [
"Context Compression",
"Parent-Child Retrieval"
],
"ch": 14
},
{
"num": "14.12",
"name": "Parent-Child Retrieval",
"kind": "Algorithm / Technique",
"what": "Searches small chunks for precision, then returns the larger parent section for context.",
"practice": "A matched paragraph returns its whole maintenance procedure to Ironforge's agent.",
"industry": "MANUFACTURING",
"use": "Procedures and structured documents.",
"watch": "Parents so large they swamp the context.",
"gain": "Precise matching with full context.",
"pay": "Larger prompts.",
"pairs": [
"Hierarchical Retrieval"
],
"ch": 14
},
{
"num": "14.13",
"name": "Hierarchical Retrieval",
"kind": "Algorithm / Technique",
"what": "Searches summaries first to find the right documents, then searches within them.",
"practice": "Riverton finds the right bylaw chapter first, then the right clause.",
"industry": "PUBLIC SECTOR",
"use": "Very large libraries.",
"watch": "Poor summaries hiding the right document.",
"gain": "Scales to huge collections.",
"pay": "Summaries must be maintained.",
"pairs": [
"Parent-Child Retrieval"
],
"ch": 14
},
{
"num": "14.14",
"name": "Knowledge Graph Retrieval",
"kind": "Capability / Component",
"what": "Queries a graph of facts with a graph query language and feeds the results to the model.",
"practice": "Ironforge asks which suppliers of its suppliers are in a flooded region.",
"industry": "MANUFACTURING",
"use": "Structured relationships.",
"watch": "Letting the model write unrestricted graph queries.",
"gain": "Exact relational answers.",
"pay": "Graph modelling effort.",
"pairs": [
"Graph RAG",
"Graph Memory"
],
"ch": 14
},
{
"num": "14.15",
"name": "Retrieval Router",
"kind": "Design Pattern",
"what": "Chooses which index or data source to search for each question.",
"practice": "Policy questions go to wording; history questions go to the claims database.",
"industry": "INSURANCE",
"use": "Many knowledge bases.",
"watch": "Searching every source every time.",
"gain": "Right source, less noise.",
"pay": "Routing errors.",
"pairs": [
"Agentic RAG",
"Router Pattern"
],
"ch": 14
},
{
"num": "14.16",
"name": "Document Versioning",
"kind": "Design Pattern",
"what": "Keeps every version of a document with effective dates, so answers use the right one.",
"practice": "A March permit is checked against the bylaw in force in March.",
"industry": "PUBLIC SECTOR",
"use": "Policies and rules that change.",
"watch": "Indexing only the latest version.",
"gain": "Correct answers for past dates.",
"pay": "More data to manage.",
"pairs": [
"Knowledge Freshness Management",
"Metadata Filtering"
],
"ch": 14
},
{
"num": "14.17",
"name": "Source Attribution",
"kind": "Design Pattern",
"what": "Each answer cites the sources it used, with links.",
"practice": "Meridian's answers list product-sheet sections with links.",
"industry": "BANKING",
"use": "Trust and audit.",
"watch": "Citations that do not actually support the claim.",
"gain": "Users can verify answers.",
"pay": "Citations must be accurate.",
"pairs": [
"Context Provenance Tracking",
"Faithfulness Evaluation"
],
"ch": 14
},
{
"num": "14.18",
"name": "Access-Controlled Retrieval",
"kind": "Design Pattern",
"what": "Search returns only what the asking user may open in the source system.",
"practice": "After a board paper leaked to a junior analyst, Meridian copied ACLs onto every chunk and filtered before ranking.",
"industry": "BANKING",
"use": "Always in enterprises.",
"watch": "ACLs synced once and never updated.",
"gain": "No permission leaks.",
"pay": "ACL sync effort.",
"pairs": [
"Metadata Filtering",
"Identity Propagation"
],
"ch": 14
},
{
"num": "14.19",
"name": "Knowledge Freshness Management",
"kind": "Operating Practice",
"what": "Re-indexes content when it changes and flags or expires stale content.",
"practice": "Riverton re-indexes changed pages within minutes and flags documents unreviewed for 12 months.",
"industry": "PUBLIC SECTOR",
"use": "Fast-changing content.",
"watch": "Nightly batches for content that changes hourly.",
"gain": "Answers stay current.",
"pay": "Indexing pipeline to run.",
"pairs": [
"Change Data Capture",
"Document Versioning"
],
"ch": 14
},
{
"num": "15.1",
"name": "Distributed Tracing",
"kind": "Design Pattern",
"what": "Follows one request across all services it touches, with timing for each.",
"practice": "One SwiftRoute rebooking trace spans the agent, gateway, three carrier APIs and the booking database.",
"industry": "LOGISTICS",
"use": "Always, for multi-service systems.",
"watch": "Gaps where a service drops the trace context.",
"gain": "See where time and errors occur.",
"pay": "Instrumentation work.",
"pairs": [
"Trace Context Propagation",
"OpenTelemetry Integration"
],
"ch": 15
},
{
"num": "15.2",
"name": "Agent Execution Tracing",
"kind": "Design Pattern",
"what": "One span per agent step: plan, retrieve, reason, act, check.",
"practice": "Harborline's trace shows each claim step with inputs, outputs and timing.",
"industry": "INSURANCE",
"use": "Every agent.",
"watch": "Logging steps without linking them to one trace.",
"gain": "Explains agent behaviour.",
"pay": "Large traces.",
"pairs": [
"LLM Request Tracing",
"Tool Call Tracing"
],
"ch": 15
},
{
"num": "15.3",
"name": "OpenTelemetry Integration",
"kind": "Protocol / Standard",
"what": "Uses the vendor-neutral OpenTelemetry standard to emit traces, metrics and logs.",
"practice": "Meridian's agents emit OTLP; backends can change without re-instrumenting.",
"industry": "BANKING",
"use": "Avoiding observability lock-in.",
"watch": "Custom formats alongside OTel that nobody maintains.",
"gain": "Portable telemetry.",
"pay": "Learning the standard.",
"pairs": [
"OpenTelemetry Semantic Conventions"
],
"ch": 15
},
{
"num": "15.4",
"name": "Correlation ID",
"kind": "Design Pattern",
"what": "One ID attached to every log line for a request.",
"practice": "Support searches one correlation ID to see every log line for a customer's complaint.",
"industry": "RETAIL",
"use": "Searching logs across services.",
"watch": "New IDs generated at each hop.",
"gain": "Fast log search.",
"pay": "Must be passed everywhere.",
"pairs": [
"Trace Context Propagation"
],
"ch": 15
},
{
"num": "15.5",
"name": "Trace Context Propagation",
"kind": "Protocol / Standard",
"what": "Passes trace and span IDs across every hop using standard headers (W3C traceparent).",
"practice": "SwiftRoute puts trace context in queue message headers so async steps join the trace.",
"industry": "LOGISTICS",
"use": "Any multi-service call, including queues.",
"watch": "Losing context at message queues.",
"gain": "Unbroken traces.",
"pay": "Every client and queue must support it.",
"pairs": [
"Distributed Tracing",
"Message Envelope Pattern"
],
"ch": 15
},
{
"num": "15.6",
"name": "Structured Logging",
"kind": "Design Pattern",
"what": "Logs are written as JSON with standard fields such as time, level, trace ID, tenant and event.",
"practice": "Lumen can count every 'tool_timeout' event by tool and tenant with one query.",
"industry": "TELECOM",
"use": "Always.",
"watch": "Free-text logs with personal data.",
"gain": "Machine-searchable logs.",
"pay": "Discipline in log fields.",
"pairs": [
"Centralized Logging"
],
"ch": 15
},
{
"num": "15.7",
"name": "Centralized Logging",
"kind": "Capability / Component",
"what": "All logs collected into one searchable store.",
"practice": "Cartwheel ships all agent and tool logs to one store with role-based access.",
"industry": "RETAIL",
"use": "Always.",
"watch": "Keeping sensitive logs in a widely accessible store.",
"gain": "One place to search.",
"pay": "Storage cost.",
"pairs": [
"Structured Logging"
],
"ch": 15
},
{
"num": "15.8",
"name": "Metrics Collection",
"kind": "Capability / Component",
"what": "Counters and histograms over time: requests, latency, tokens, errors, costs.",
"practice": "Lumen tracks p95 latency and resolution rate per agent every minute.",
"industry": "TELECOM",
"use": "Dashboards, alerts and SLOs.",
"watch": "Metrics with unbounded labels such as user IDs.",
"gain": "Trends and alerts.",
"pay": "Choosing the right metrics.",
"pairs": [
"SLO-Based Operations",
"Agent Performance Monitoring"
],
"ch": 15
},
{
"num": "15.9",
"name": "Execution Timeline",
"kind": "Design Pattern",
"what": "A waterfall view of a run showing when each step started and how long it took.",
"practice": "Harborline's timeline showed retrieval took 70% of each claim's time; caching fixed it.",
"industry": "INSURANCE",
"use": "Debugging slow runs.",
"watch": "Looking at averages instead of single slow runs.",
"gain": "Find bottlenecks quickly.",
"pay": "Needs good tracing.",
"pairs": [
"Agent Execution Tracing"
],
"ch": 15
},
{
"num": "15.10",
"name": "Tool Call Tracing",
"kind": "Design Pattern",
"what": "A span for each tool call with tool version, argument hash, latency and status.",
"practice": "A spike in refund failures was traced to tool v3.2 timing out on one payment provider.",
"industry": "RETAIL",
"use": "Debugging tool problems.",
"watch": "Logging raw card numbers in arguments.",
"gain": "Precise tool debugging.",
"pay": "Must avoid logging sensitive arguments.",
"pairs": [
"Tool Execution Audit"
],
"ch": 15
},
{
"num": "15.11",
"name": "LLM Request Tracing",
"kind": "Design Pattern",
"what": "A span for each model call with model, prompt version, tokens and (in a restricted store) prompt and output.",
"practice": "Northwind keeps prompts and outputs in a restricted store with short retention.",
"industry": "HEALTHCARE",
"use": "Debugging answers and costs.",
"watch": "Prompts with patient data in general logs.",
"gain": "Explains bad answers.",
"pay": "Privacy and storage.",
"pairs": [
"Token Consumption Tracking"
],
"ch": 15
},
{
"num": "15.12",
"name": "Token Consumption Tracking",
"kind": "Design Pattern",
"what": "Counts input, output and cached tokens for every call.",
"practice": "Lumen found context assembly used most of its tokens.",
"industry": "TELECOM",
"use": "Cost control.",
"watch": "Ignoring cached tokens in cost maths.",
"gain": "See where spend goes.",
"pay": "Instrumentation per call.",
"pairs": [
"Cost Attribution"
],
"ch": 15
},
{
"num": "15.13",
"name": "Cost Attribution",
"kind": "Design Pattern",
"what": "Assigns the cost of each call to an agent, tenant, feature and user.",
"practice": "Lumen learned its bill explainer cost more per chat than everything else and fixed it.",
"industry": "TELECOM",
"use": "Chargeback and optimisation.",
"watch": "A large 'unattributed' bucket.",
"gain": "Cost becomes manageable.",
"pay": "Tagging discipline.",
"pairs": [
"Usage Metering",
"Cost Anomaly Detection"
],
"ch": 15
},
{
"num": "15.14",
"name": "Agent Performance Monitoring",
"kind": "Operating Practice",
"what": "Tracks success rate, latency, steps and escalations per agent over time.",
"practice": "SwiftRoute's weekly scorecard ranks agents by resolution rate and cost per case.",
"industry": "LOGISTICS",
"use": "Operating agents.",
"watch": "Only measuring uptime.",
"gain": "Spot declines early.",
"pay": "Defining success precisely.",
"pairs": [
"SLO-Based Operations"
],
"ch": 15
},
{
"num": "15.15",
"name": "Error Tracking",
"kind": "Capability / Component",
"what": "Groups errors, counts them and alerts on new or rising ones.",
"practice": "A new 'schema mismatch' error after a tool release alerted Cartwheel within ten minutes.",
"industry": "RETAIL",
"use": "Always.",
"watch": "Alert fatigue from noisy errors.",
"gain": "Fast detection.",
"pay": "Alert tuning.",
"pairs": [
"Incident Management"
],
"ch": 15
},
{
"num": "15.16",
"name": "Audit Trail",
"kind": "Design Pattern",
"what": "A tamper-evident record of who did what, as whom, and when.",
"practice": "Meridian's audit trail links each transfer to the user, agent, policy decision and approver.",
"industry": "BANKING",
"use": "Regulated environments.",
"watch": "Audit records that can be edited or deleted.",
"gain": "Evidence for regulators.",
"pay": "Secure, long-term storage.",
"pairs": [
"Tool Execution Audit",
"Decision Provenance"
],
"ch": 15
},
{
"num": "15.17",
"name": "OpenTelemetry Semantic Conventions",
"kind": "Protocol / Standard",
"what": "Standard attribute names for AI telemetry, such as gen_ai.request.model and gen_ai.usage.input_tokens.",
"practice": "Harborline uses standard names, so its traces work in both Langfuse and Grafana.",
"industry": "INSURANCE",
"use": "Portable dashboards across tools.",
"watch": "Inventing custom names for standard concepts.",
"gain": "Interoperable telemetry.",
"pay": "Conventions are still evolving.",
"pairs": [
"OpenTelemetry Integration"
],
"ch": 15
},
{
"num": "16.1",
"name": "Offline Evaluation",
"kind": "Operating Practice",
"what": "Scores an agent on a fixed dataset before release.",
"practice": "Northwind scores every prompt change on 600 cases before merge.",
"industry": "HEALTHCARE",
"use": "Every change.",
"watch": "Datasets that do not look like production.",
"gain": "Catches regressions early.",
"pay": "Dataset upkeep.",
"pairs": [
"Golden Dataset",
"Evaluation-Gated Deployment"
],
"ch": 16
},
{
"num": "16.2",
"name": "Online Evaluation",
"kind": "Operating Practice",
"what": "Scores live traffic after release, usually on samples.",
"practice": "Cartwheel scores 5,000 replies a day with a calibrated judge.",
"industry": "RETAIL",
"use": "After release, continuously.",
"watch": "Scoring without acting on results.",
"gain": "Measures real-world quality.",
"pay": "Cost and privacy of scoring.",
"pairs": [
"Continuous Evaluation",
"LLM-as-a-Judge"
],
"ch": 16
},
{
"num": "16.3",
"name": "Golden Dataset Pattern",
"kind": "Design Pattern",
"what": "A curated set of real, labelled cases, stratified by segment, owned by a domain lead.",
"practice": "600 de-identified prior-auth cases, labelled by two clinicians, split by specialty.",
"industry": "HEALTHCARE",
"use": "The foundation of all evaluation.",
"watch": "A dataset that never grows.",
"gain": "Trustworthy measurement.",
"pay": "Labelling effort.",
"pairs": [
"Offline Evaluation",
"Human Feedback Loop"
],
"ch": 16
},
{
"num": "16.4",
"name": "LLM-as-a-Judge",
"kind": "Algorithm / Technique",
"what": "A model scores outputs against a written rubric.",
"practice": "Cartwheel's judge rates replies for accuracy, policy and tone.",
"industry": "RETAIL",
"use": "Open-ended outputs at scale.",
"watch": "Using the same model to judge itself.",
"gain": "Scales cheaply.",
"pay": "Biases; needs calibration.",
"pairs": [
"Human Evaluation",
"Online Evaluation"
],
"ch": 16
},
{
"num": "16.5",
"name": "Human Evaluation",
"kind": "Operating Practice",
"what": "Experts score samples of agent output.",
"practice": "Clinicians review 100 Northwind decisions a month.",
"industry": "HEALTHCARE",
"use": "Calibration and high-stakes checks.",
"watch": "Reviewers without a clear rubric.",
"gain": "Most trustworthy signal.",
"pay": "Slow and costly.",
"pairs": [
"LLM-as-a-Judge",
"Golden Dataset"
],
"ch": 16
},
{
"num": "16.6",
"name": "Model-Based Evaluation",
"kind": "Capability / Component",
"what": "Trained classifiers score outputs for toxicity, relevance or PII.",
"practice": "Riverton runs a toxicity classifier over all replies.",
"industry": "PUBLIC SECTOR",
"use": "Narrow, repeatable checks.",
"watch": "Trusting a classifier outside its domain.",
"gain": "Fast and consistent.",
"pay": "Limited to what it was trained for.",
"pairs": [
"Content Moderation"
],
"ch": 16
},
{
"num": "16.7",
"name": "Regression Testing",
"kind": "Operating Practice",
"what": "Old cases must keep passing after every change.",
"practice": "Meridian's 300 regression cases run on every merge.",
"industry": "BANKING",
"use": "Every prompt, model or tool change.",
"watch": "Deleting failing tests instead of fixing behaviour.",
"gain": "No silent backsliding.",
"pay": "Test upkeep.",
"pairs": [
"Evaluation-Gated Deployment"
],
"ch": 16
},
{
"num": "16.8",
"name": "Behavioral Testing",
"kind": "Operating Practice",
"what": "Tests for specific required behaviours, like 'asks for missing documents'.",
"practice": "Northwind requires 100% on 'asks for documents when missing'.",
"industry": "HEALTHCARE",
"use": "Policy compliance.",
"watch": "Only testing the happy path.",
"gain": "Guarantees key behaviours.",
"pay": "Writing many targeted tests.",
"pairs": [
"Golden Dataset"
],
"ch": 16
},
{
"num": "16.9",
"name": "Adversarial Testing",
"kind": "Operating Practice",
"what": "Attacks the agent with injection, jailbreaks and abuse.",
"practice": "Cartwheel tests 40 injection patterns hidden in emails and PDFs.",
"industry": "RETAIL",
"use": "Public or high-risk agents.",
"watch": "One-off attack tests that are never re-run.",
"gain": "Finds weaknesses before attackers.",
"pay": "Needs creative test design.",
"pairs": [
"Red-Team Testing",
"Prompt Injection Defense"
],
"ch": 16
},
{
"num": "16.10",
"name": "Tool-Calling Evaluation",
"kind": "Operating Practice",
"what": "Checks the agent picked the right tool with the right arguments.",
"practice": "Refund amount must equal the item price, not the order total.",
"industry": "RETAIL",
"use": "Tool-using agents.",
"watch": "Checking tool name only, not arguments.",
"gain": "Catches costly action errors.",
"pay": "Labelled expected calls.",
"pairs": [
"Trajectory Evaluation"
],
"ch": 16
},
{
"num": "16.11",
"name": "Retrieval Evaluation",
"kind": "Operating Practice",
"what": "Measures whether search found the right evidence.",
"practice": "Harborline tracks recall@8 for the correct policy clause.",
"industry": "INSURANCE",
"use": "RAG systems.",
"watch": "Only measuring final answers.",
"gain": "Separates search problems from reasoning problems.",
"pay": "Labelled relevant chunks.",
"pairs": [
"Faithfulness Evaluation"
],
"ch": 16
},
{
"num": "16.12",
"name": "Task Completion Evaluation",
"kind": "Operating Practice",
"what": "Checks whether the job was done end to end.",
"practice": "A rebooking counts only if a valid booking exists and the customer was notified.",
"industry": "LOGISTICS",
"use": "Agent workflows.",
"watch": "Counting 'agent said done' as done.",
"gain": "Measures real outcomes.",
"pay": "Needs system checks.",
"pairs": [
"Trajectory Evaluation"
],
"ch": 16
},
{
"num": "16.13",
"name": "Trajectory Evaluation",
"kind": "Operating Practice",
"what": "Scores the path: required steps present, forbidden orders absent, efficient step count.",
"practice": "A fraud run that contacted the customer before checking device history fails, even if the verdict was right.",
"industry": "BANKING",
"use": "Procedural and regulated agents.",
"watch": "Over-specifying paths and punishing good alternatives.",
"gain": "Enforces procedure.",
"pay": "Defining allowed paths.",
"pairs": [
"Tool-Calling Evaluation"
],
"ch": 16
},
{
"num": "16.14",
"name": "Hallucination Detection",
"kind": "Capability / Component",
"what": "Finds claims in an answer that no source supports.",
"practice": "A quoted interest rate missing from the product sheet is flagged.",
"industry": "BANKING",
"use": "Factual answers.",
"watch": "Assuming no flags means no errors.",
"gain": "Fewer false statements.",
"pay": "Detectors are imperfect.",
"pairs": [
"Faithfulness Evaluation",
"Semantic Guardrails"
],
"ch": 16
},
{
"num": "16.15",
"name": "Faithfulness Evaluation",
"kind": "Operating Practice",
"what": "Measures whether an answer is supported by the context it was given.",
"practice": "Riverton scores each answer's faithfulness to the bylaws retrieved.",
"industry": "PUBLIC SECTOR",
"use": "RAG answers.",
"watch": "High faithfulness to the wrong documents; pair with retrieval metrics.",
"gain": "Trustworthy answers.",
"pay": "Scoring cost.",
"pairs": [
"Retrieval Evaluation",
"Hallucination Detection"
],
"ch": 16
},
{
"num": "16.16",
"name": "Deterministic Replay",
"kind": "Operating Practice",
"what": "Re-runs recorded production traces against new code with recorded model outputs.",
"practice": "SwiftRoute replays last month's failures against a fix.",
"industry": "LOGISTICS",
"use": "Debugging and regression.",
"watch": "Replays that hit live systems.",
"gain": "Real cases, repeatable.",
"pay": "Recorded data storage.",
"pairs": [
"Deterministic Execution",
"Replay-Based Testing"
],
"ch": 16
},
{
"num": "16.17",
"name": "Continuous Evaluation",
"kind": "Operating Practice",
"what": "Scheduled scoring of production samples to detect drift.",
"practice": "Harborline's daily job scores 500 claims; a drop triggers investigation.",
"industry": "INSURANCE",
"use": "Always after launch.",
"watch": "No owner for the results.",
"gain": "Catches drift early.",
"pay": "Ongoing cost.",
"pairs": [
"Online Evaluation"
],
"ch": 16
},
{
"num": "16.18",
"name": "Evaluation-Gated Deployment",
"kind": "Operating Practice",
"what": "Releases are blocked unless evaluation scores pass agreed thresholds.",
"practice": "Northwind blocks any release that drops in any specialty slice.",
"industry": "HEALTHCARE",
"use": "CI/CD for agents.",
"watch": "Gates that can be overridden casually.",
"gain": "No regressions reach users.",
"pay": "Slower releases.",
"pairs": [
"Offline Evaluation",
"Agent CI/CD"
],
"ch": 16
},
{
"num": "17.1",
"name": "Unit Testing",
"kind": "Operating Practice",
"what": "Tests small pieces alone: tool code, parsers, prompt templates, policy rules.",
"practice": "Cartwheel tests that the refund prompt template renders correctly for 40 edge-case orders, without calling a model.",
"industry": "RETAIL",
"use": "Every commit.",
"watch": "Unit tests that call live models and become flaky.",
"gain": "Fast feedback.",
"pay": "Does not test the whole agent.",
"pairs": [
"Mock Tool Pattern",
"Contract Testing"
],
"ch": 17
},
{
"num": "17.2",
"name": "Integration Testing",
"kind": "Operating Practice",
"what": "Tests the agent with its real or mocked dependencies working together.",
"practice": "Meridian runs the loan agent against mocked bureau, fraud and document services.",
"industry": "BANKING",
"use": "Every merge.",
"watch": "Mocks that drift from real behaviour.",
"gain": "Catches wiring problems.",
"pay": "Slower than unit tests.",
"pairs": [
"Mock Tool Pattern",
"Test Double Pattern"
],
"ch": 17
},
{
"num": "17.3",
"name": "Contract Testing",
"kind": "Operating Practice",
"what": "Checks that producer and consumer agree on schemas and behaviour, so they can be released separately.",
"practice": "When the estimate tool changed, a contract test failed before release, not in production.",
"industry": "INSURANCE",
"use": "Tools and agents owned by different teams.",
"watch": "Contracts that cover format but not meaning.",
"gain": "Safe independent releases.",
"pay": "Contracts to maintain.",
"pairs": [
"Tool Versioning",
"Shared Protocol Contract"
],
"ch": 17
},
{
"num": "17.4",
"name": "End-to-End Testing",
"kind": "Operating Practice",
"what": "Runs the full flow through staging systems.",
"practice": "SwiftRoute books a test shipment through staging carriers end to end.",
"industry": "LOGISTICS",
"use": "Before release.",
"watch": "Relying on E2E tests for coverage.",
"gain": "Confidence in the whole system.",
"pay": "Slow, costly, flaky.",
"pairs": [
"Integration Testing"
],
"ch": 17
},
{
"num": "17.5",
"name": "Agent Simulation",
"kind": "Operating Practice",
"what": "The agent talks to simulated users, often another LLM playing personas, in a sandbox.",
"practice": "Cartwheel runs 50 conversations each with impatient, confused and adversarial personas.",
"industry": "RETAIL",
"use": "Complex multi-turn behaviour.",
"watch": "Personas that are too polite.",
"gain": "Tests realistic conversations at scale.",
"pay": "Simulated users are not real users.",
"pairs": [
"Environment Simulation",
"Adversarial Testing"
],
"ch": 17
},
{
"num": "17.6",
"name": "Environment Simulation",
"kind": "Operating Practice",
"what": "Fake APIs, data and even a fake clock, so the agent can be tested safely.",
"practice": "Meridian's simulated payments system returns 'insufficient funds' and 'sanctions hit' on demand.",
"industry": "BANKING",
"use": "Real systems that are unavailable, costly or dangerous to call.",
"watch": "Simulators that never fail.",
"gain": "Safe, repeatable scenarios.",
"pay": "Building simulators.",
"pairs": [
"Mock Tool Pattern",
"Digital Twin Environment"
],
"ch": 17
},
{
"num": "17.7",
"name": "Mock Tool Pattern",
"kind": "Design Pattern",
"what": "A fake tool with scripted responses, generated from the tool's schema.",
"practice": "Cartwheel's mock issue_refund returns success, timeout or declined by scenario.",
"industry": "RETAIL",
"use": "Unit and integration tests.",
"watch": "Mocks that accept anything.",
"gain": "Deterministic tests.",
"pay": "Mocks must track real tools.",
"pairs": [
"Test Double Pattern",
"Contract Testing"
],
"ch": 17
},
{
"num": "17.8",
"name": "Test Double Pattern",
"kind": "Design Pattern",
"what": "Any stand-in for a real dependency: stub, fake, spy or mock.",
"practice": "A spy records which carrier APIs SwiftRoute's agent called and in what order.",
"industry": "LOGISTICS",
"use": "Isolating the unit under test.",
"watch": "Over-mocking until the test tests nothing.",
"gain": "Isolation and inspection.",
"pay": "Test complexity.",
"pairs": [
"Mock Tool Pattern"
],
"ch": 17
},
{
"num": "17.9",
"name": "Fault Injection",
"kind": "Operating Practice",
"what": "Deliberately introduces errors, delays and bad data to test resilience.",
"practice": "SwiftRoute injects a 10-minute carrier outage and duplicate events each month.",
"industry": "LOGISTICS",
"use": "Proving reliability patterns work.",
"watch": "Injecting faults without clear pass criteria.",
"gain": "Proves recovery works.",
"pay": "Needs safe environments.",
"pairs": [
"Chaos Engineering",
"Circuit Breaker"
],
"ch": 17
},
{
"num": "17.10",
"name": "Chaos Engineering",
"kind": "Operating Practice",
"what": "Runs controlled experiments that break parts of a production-like system to learn how it behaves.",
"practice": "Cartwheel kills a model region in staging during a load test.",
"industry": "RETAIL",
"use": "Mature platforms.",
"watch": "Experiments without a rollback plan.",
"gain": "Confidence in real failure behaviour.",
"pay": "Requires maturity and safeguards.",
"pairs": [
"Fault Injection",
"Disaster Recovery"
],
"ch": 17
},
{
"num": "17.11",
"name": "Load Testing",
"kind": "Operating Practice",
"what": "Tests at expected peak traffic.",
"practice": "Cartwheel replays last Black Friday's traffic at 1.2 times its volume.",
"industry": "RETAIL",
"use": "Capacity planning.",
"watch": "Testing without realistic conversation mixes.",
"gain": "Know the system handles peak.",
"pay": "Test environment cost.",
"pairs": [
"Stress Testing",
"Autoscaling"
],
"ch": 17
},
{
"num": "17.12",
"name": "Stress Testing",
"kind": "Operating Practice",
"what": "Pushes beyond peak until something breaks, to find the real limit.",
"practice": "Harborline found its claims system broke at 15 times normal load, which led to queue-based load leveling.",
"industry": "INSURANCE",
"use": "Finding limits.",
"watch": "Stopping at peak and assuming headroom.",
"gain": "Know where and how it breaks.",
"pay": "Test cost.",
"pairs": [
"Load Testing",
"Queue-Based Load Leveling"
],
"ch": 17
},
{
"num": "17.13",
"name": "Concurrency Testing",
"kind": "Operating Practice",
"what": "Runs many things in parallel against shared state to find race conditions.",
"practice": "Lumen runs an agent and a simulated human on the same dispute 1,000 times.",
"industry": "TELECOM",
"use": "Shared records and agents.",
"watch": "Testing only one user at a time.",
"gain": "Finds rare data corruption.",
"pay": "Hard to reproduce failures.",
"pairs": [
"Optimistic Concurrency Control"
],
"ch": 17
},
{
"num": "17.14",
"name": "Security Testing",
"kind": "Operating Practice",
"what": "Tests authentication, authorisation, injection and data leakage.",
"practice": "Meridian's pipeline tests that an agent cannot call payments for an unentitled user.",
"industry": "BANKING",
"use": "Every release.",
"watch": "Only testing the UI.",
"gain": "Catches security regressions.",
"pay": "Specialist skills.",
"pairs": [
"Red-Team Testing",
"Tool Permission Boundary"
],
"ch": 17
},
{
"num": "17.15",
"name": "Red-Team Testing",
"kind": "Operating Practice",
"what": "People and tools try hard to make the agent misbehave.",
"practice": "Riverton's two-week red team found promised timelines and leaked staff names; both fixed before launch.",
"industry": "PUBLIC SECTOR",
"use": "Public or high-risk agents.",
"watch": "Findings not turned into permanent tests.",
"gain": "Finds real weaknesses.",
"pay": "Time and expertise.",
"pairs": [
"Adversarial Testing",
"Jailbreak Detection"
],
"ch": 17
},
{
"num": "17.16",
"name": "Replay-Based Testing",
"kind": "Operating Practice",
"what": "Replays recorded production traces as tests.",
"practice": "Cartwheel replays 1,000 real conversations against each release.",
"industry": "RETAIL",
"use": "Regression on real behaviour.",
"watch": "Recordings with unredacted personal data.",
"gain": "Realistic coverage.",
"pay": "Privacy handling of recordings.",
"pairs": [
"Deterministic Replay"
],
"ch": 17
},
{
"num": "17.17",
"name": "Digital Twin Environment",
"kind": "Capability / Component",
"what": "A high-fidelity simulation of a real system, such as a production line or network.",
"practice": "Ironforge tests machine-setting changes on a twin of Line 3 before advisory use on the real line.",
"industry": "MANUFACTURING",
"use": "Physical or high-stakes operations.",
"watch": "Twins that drift from reality.",
"gain": "Safe testing of physical actions.",
"pay": "Costly to build and keep accurate.",
"pairs": [
"Environment Simulation"
],
"ch": 17
},
{
"num": "18.1",
"name": "Containerized Agent Runtime",
"kind": "Capability / Component",
"what": "Each agent version is packaged as a container image with its code and dependencies.",
"practice": "loan-agent:4.2.1 runs identically on a laptop, in CI and in production.",
"industry": "BANKING",
"use": "Always.",
"watch": "Secrets baked into images.",
"gain": "Repeatable deployments.",
"pay": "Image management.",
"pairs": [
"Kubernetes-Based Runtime"
],
"ch": 18
},
{
"num": "18.2",
"name": "Kubernetes-Based Agent Runtime",
"kind": "Capability / Component",
"what": "Agents run as pods on Kubernetes with scheduling, autoscaling and health checks.",
"practice": "Cartwheel's agents, gateways and workers all run on one Kubernetes platform.",
"industry": "RETAIL",
"use": "Enterprise platforms.",
"watch": "Running without resource limits.",
"gain": "Standard operations, portability.",
"pay": "Operational complexity.",
"pairs": [
"Autoscaling",
"Sidecar Pattern"
],
"ch": 18
},
{
"num": "18.3",
"name": "Sidecar Pattern",
"kind": "Design Pattern",
"what": "Helper containers run beside each agent to provide telemetry, mTLS and policy without changing agent code.",
"practice": "Every Meridian agent pod gets OTel, Envoy and OPA sidecars from the platform.",
"industry": "BANKING",
"use": "Cross-cutting concerns.",
"watch": "Teams opting out of sidecars.",
"gain": "Controls applied consistently.",
"pay": "Extra resources per pod.",
"pairs": [
"Mutual TLS",
"OpenTelemetry Integration"
],
"ch": 18
},
{
"num": "18.4",
"name": "Microservices Pattern",
"kind": "Architectural Style",
"what": "Agent, tools, gateways and stores are separate services released independently.",
"practice": "Harborline's claims agent, policy tool and estimate tool ship on their own schedules.",
"industry": "INSURANCE",
"use": "Several teams.",
"watch": "Too many tiny services.",
"gain": "Independent releases.",
"pay": "Distributed-system complexity.",
"pairs": [
"Contract Testing",
"API Gateway"
],
"ch": 18
},
{
"num": "18.5",
"name": "Serverless Agent Execution",
"kind": "Capability / Component",
"what": "Agents run as functions per request; the cloud handles servers.",
"practice": "Riverton's form-checking agent runs as functions, costing nothing overnight.",
"industry": "PUBLIC SECTOR",
"use": "Spiky, short tasks.",
"watch": "Long tasks in functions; use workflows.",
"gain": "Pay per use.",
"pay": "Cold starts and time limits.",
"pairs": [
"Durable Execution"
],
"ch": 18
},
{
"num": "18.6",
"name": "Job Worker Pattern",
"kind": "Design Pattern",
"what": "Workers pull tasks from a queue and process them.",
"practice": "SwiftRoute's invoice audit workers pull batches from a queue overnight.",
"industry": "LOGISTICS",
"use": "Long or batch tasks.",
"watch": "Workers without idempotency.",
"gain": "Scalable background processing.",
"pay": "Queue to operate.",
"pairs": [
"Queue-Based Load Leveling",
"Autoscaling"
],
"ch": 18
},
{
"num": "18.7",
"name": "Queue-Based Load Leveling",
"kind": "Design Pattern",
"what": "A queue absorbs bursts so downstream systems process at a sustainable pace.",
"practice": "After a hailstorm, claims queue up and workers feed the old claims system at the rate it can handle.",
"industry": "INSURANCE",
"use": "Spiky traffic in front of fragile systems.",
"watch": "Unbounded queues without monitoring.",
"gain": "Protects downstream systems.",
"pay": "Delay for some requests.",
"pairs": [
"Job Worker Pattern",
"Load Shedding"
],
"ch": 18
},
{
"num": "18.8",
"name": "Horizontal Scaling",
"kind": "Design Pattern",
"what": "Adds more copies of a service rather than bigger machines.",
"practice": "Cartwheel's chat pods scale from 10 to 300 on Black Friday.",
"industry": "RETAIL",
"use": "Stateless services.",
"watch": "Hidden state in pods.",
"gain": "Near-linear scaling.",
"pay": "Requires statelessness.",
"pairs": [
"Stateless Agent Runtime",
"Autoscaling"
],
"ch": 18
},
{
"num": "18.9",
"name": "Autoscaling",
"kind": "Capability / Component",
"what": "Replica counts follow load automatically, using CPU, queue depth or custom metrics.",
"practice": "SwiftRoute scales workers on queue depth with KEDA.",
"industry": "LOGISTICS",
"use": "Variable traffic.",
"watch": "Scaling past what downstream systems can take.",
"gain": "Capacity matches demand.",
"pay": "Tuning; scaling lag.",
"pairs": [
"Horizontal Scaling"
],
"ch": 18
},
{
"num": "18.10",
"name": "GPU Scheduling",
"kind": "Capability / Component",
"what": "Places inference workloads on GPUs efficiently with dedicated pools, sharing and scale-to-zero.",
"practice": "Ironforge uses a tainted GPU pool, GPU partitioning for small models, and spot GPUs for batch.",
"industry": "MANUFACTURING",
"use": "Self-hosted models.",
"watch": "Idle expensive GPUs.",
"gain": "Efficient GPU use.",
"pay": "Specialist skills.",
"pairs": [
"Inference Gateway",
"Resource Isolation"
],
"ch": 18
},
{
"num": "18.11",
"name": "Resource Isolation",
"kind": "Design Pattern",
"what": "CPU, memory and GPU limits per workload so none can starve another.",
"practice": "Lumen's chat pods have guaranteed resources; batch jobs get what is left.",
"industry": "TELECOM",
"use": "Shared clusters.",
"watch": "No limits set at all.",
"gain": "Predictable performance.",
"pay": "Some idle capacity.",
"pairs": [
"Bulkhead Pattern"
],
"ch": 18
},
{
"num": "18.12",
"name": "Blue-Green Deployment",
"kind": "Operating Practice",
"what": "Two identical environments; traffic switches from old (blue) to new (green) at once.",
"practice": "Meridian switches its gateway from blue to green and can switch back in seconds.",
"industry": "BANKING",
"use": "Fast, clean rollback.",
"watch": "Databases that cannot serve both versions.",
"gain": "Instant rollback.",
"pay": "Double infrastructure during switch.",
"pairs": [
"Agent Rollback"
],
"ch": 18
},
{
"num": "18.13",
"name": "Canary Deployment",
"kind": "Operating Practice",
"what": "A small share of traffic tries the new version; it grows if metrics stay healthy.",
"practice": "Lumen's billing agent v2 served 5%, then 25%, with auto-rollback on metric drops.",
"industry": "TELECOM",
"use": "Risky changes, including prompts.",
"watch": "Canaries too small to show problems.",
"gain": "Limits blast radius.",
"pay": "Needs good metrics.",
"pairs": [
"Shadow Deployment",
"Feature Flags"
],
"ch": 18
},
{
"num": "18.14",
"name": "Rolling Deployment",
"kind": "Operating Practice",
"what": "Pods are replaced a few at a time.",
"practice": "Cartwheel's routine updates roll through pods 10% at a time.",
"industry": "RETAIL",
"use": "Routine updates.",
"watch": "Versions that cannot run side by side.",
"gain": "No downtime.",
"pay": "Mixed versions during rollout.",
"pairs": [
"Backward Compatibility"
],
"ch": 18
},
{
"num": "18.15",
"name": "Shadow Deployment",
"kind": "Operating Practice",
"what": "The new version receives a copy of real traffic; its answers are scored but never shown.",
"practice": "Harborline's new model ran in shadow for two weeks before taking traffic.",
"industry": "INSURANCE",
"use": "Testing on real traffic safely.",
"watch": "Shadow versions that perform side effects.",
"gain": "Real-world testing with no risk.",
"pay": "Double compute.",
"pairs": [
"Canary Deployment",
"Model Versioning"
],
"ch": 18
},
{
"num": "18.16",
"name": "Multi-Region Architecture",
"kind": "Architectural Style",
"what": "Runs in more than one region for resilience and data residency.",
"practice": "Meridian runs in two UK regions and serves EU customers from an EU region.",
"industry": "BANKING",
"use": "Availability and residency needs.",
"watch": "Untested failover.",
"gain": "Resilience; residency compliance.",
"pay": "Cost and complexity.",
"pairs": [
"Active-Active Deployment",
"Data Residency Enforcement"
],
"ch": 18
},
{
"num": "18.17",
"name": "Active-Active Deployment",
"kind": "Operating Practice",
"what": "All regions serve traffic at the same time, each able to carry the full load.",
"practice": "Cartwheel serves from two regions; one carried everything during an outage.",
"industry": "RETAIL",
"use": "High availability.",
"watch": "Regions sized for half the traffic.",
"gain": "No cold standby; instant failover.",
"pay": "Data replication complexity.",
"pairs": [
"Multi-Region Architecture"
],
"ch": 18
},
{
"num": "18.18",
"name": "Infrastructure as Code",
"kind": "Operating Practice",
"what": "Infrastructure is defined in code (Terraform, Pulumi, CDK) and versioned.",
"practice": "Harborline creates a new tenant environment from code in an hour.",
"industry": "INSURANCE",
"use": "Always.",
"watch": "Manual console changes that drift.",
"gain": "Repeatable, reviewable infrastructure.",
"pay": "Learning curve.",
"pairs": [
"GitOps",
"Configuration Drift Detection"
],
"ch": 18
},
{
"num": "18.19",
"name": "GitOps",
"kind": "Operating Practice",
"what": "Git holds the desired state; a controller (Argo CD, Flux) keeps the cluster in sync.",
"practice": "Every Meridian agent configuration change is a pull request synced by Argo CD.",
"industry": "BANKING",
"use": "Auditable change.",
"watch": "Emergency changes outside Git.",
"gain": "Audit trail and easy rollback.",
"pay": "Tooling setup.",
"pairs": [
"Infrastructure as Code",
"Configuration Drift Detection"
],
"ch": 18
},
{
"num": "19.1",
"name": "Governance-as-Code",
"kind": "Operating Practice",
"what": "Governance rules, such as 'no agent without an owner', are enforced automatically by pipelines.",
"practice": "Meridian's pipeline refuses to deploy any agent missing an owner, risk tier or evaluation report.",
"industry": "BANKING",
"use": "Many agents and teams.",
"watch": "Governance rules that can be skipped with a flag.",
"gain": "Fast, consistent governance.",
"pay": "Pipeline investment.",
"pairs": [
"Policy-as-Code",
"Agent Registry"
],
"ch": 19
},
{
"num": "19.3",
"name": "Model Risk Management",
"kind": "Operating Practice",
"what": "Assesses, approves and monitors the risk of each model use, as banks do for models.",
"practice": "Each Meridian agent gets a model risk rating, validation report and annual review.",
"industry": "BANKING",
"use": "Regulated industries.",
"watch": "Reviews that ignore prompts and tools, not just models.",
"gain": "Regulatory compliance.",
"pay": "Review effort.",
"pairs": [
"Agent Lifecycle Management"
],
"ch": 19
},
{
"num": "19.4",
"name": "Agent Registry",
"kind": "Capability / Component",
"what": "A catalogue of every agent with owner, purpose, risk tier, models, data, tools and status.",
"practice": "Meridian's registry lists 47 agents; the gateway rejects calls from unregistered ones.",
"industry": "BANKING",
"use": "Always.",
"watch": "A registry nobody enforces.",
"gain": "Know what you run.",
"pay": "Keeping it current.",
"pairs": [
"Agent Ownership Registry",
"Agent Kill Switch"
],
"ch": 19
},
{
"num": "19.5",
"name": "Agent Versioning",
"kind": "Operating Practice",
"what": "Each release of an agent (code, prompts, models, tools) has a version.",
"practice": "claims-agent 4.2.1 pins prompt, model and tool versions together.",
"industry": "INSURANCE",
"use": "Always.",
"watch": "Versioning code but not prompts.",
"gain": "Traceable behaviour.",
"pay": "Version discipline.",
"pairs": [
"Prompt Versioning",
"Agent Release Management"
],
"ch": 19
},
{
"num": "19.6",
"name": "Agent Lifecycle Management",
"kind": "Operating Practice",
"what": "Rules for proposing, approving, launching, reviewing and retiring agents.",
"practice": "Riverton reviews every agent annually and retires unused ones.",
"industry": "PUBLIC SECTOR",
"use": "Organisations with many agents.",
"watch": "Agents that are never retired.",
"gain": "No zombie agents.",
"pay": "Process effort.",
"pairs": [
"Agent Registry"
],
"ch": 19
},
{
"num": "19.7",
"name": "Agent Ownership Registry",
"kind": "Capability / Component",
"what": "Each agent has a named business owner and technical owner.",
"practice": "Every Cartwheel agent lists a business owner who answers for its outcomes.",
"industry": "RETAIL",
"use": "Always.",
"watch": "Owners who have left the company.",
"gain": "Clear accountability.",
"pay": "Owners change; updates needed.",
"pairs": [
"Agent Registry"
],
"ch": 19
},
{
"num": "19.8",
"name": "Auditability Pattern",
"kind": "Design Pattern",
"what": "The system records everything needed to reconstruct what happened, and keeps it retrievable.",
"practice": "Harborline links traces, policy decisions and approvals for every claim.",
"industry": "INSURANCE",
"use": "Regulated work.",
"watch": "Records scattered across systems with no link.",
"gain": "Audits are fast.",
"pay": "Storage and design.",
"pairs": [
"Audit Trail",
"Decision Provenance"
],
"ch": 19
},
{
"num": "19.9",
"name": "Explainability Pattern",
"kind": "Design Pattern",
"what": "Decisions come with a plain-language reason that a person can understand.",
"practice": "Riverton sends citizens a one-page explanation citing the bylaws behind a refusal.",
"industry": "PUBLIC SECTOR",
"use": "Decisions affecting people.",
"watch": "Explanations generated separately from the real reasons.",
"gain": "Trust and the right to challenge.",
"pay": "Explanations must be accurate.",
"pairs": [
"Decision Provenance",
"Source Attribution"
],
"ch": 19
},
{
"num": "19.10",
"name": "Data Lineage",
"kind": "Design Pattern",
"what": "Records where data came from and where it went.",
"practice": "Northwind shows which records fed each prior-auth request.",
"industry": "HEALTHCARE",
"use": "Regulated data and debugging.",
"watch": "Lineage that stops at the agent boundary.",
"gain": "Traceable data use.",
"pay": "Lineage tooling.",
"pairs": [
"Context Provenance Tracking"
],
"ch": 19
},
{
"num": "19.11",
"name": "Decision Provenance",
"kind": "Design Pattern",
"what": "Stores the inputs, versions, policies and approvals behind each decision.",
"practice": "Each Riverton permit decision stores application, bylaw versions, model and prompt versions, policy decisions and approver.",
"industry": "PUBLIC SECTOR",
"use": "High-stakes decisions.",
"watch": "Missing model or prompt versions.",
"gain": "Decisions can be defended.",
"pay": "Storage.",
"pairs": [
"Auditability Pattern",
"Explainability Pattern"
],
"ch": 19
},
{
"num": "19.12",
"name": "Approval Governance",
"kind": "Operating Practice",
"what": "Defines who may approve which changes and decisions.",
"practice": "Only the model risk team can approve high-tier agent launches at Meridian.",
"industry": "BANKING",
"use": "Always.",
"watch": "Approvals by whoever is available.",
"gain": "Right people approve.",
"pay": "Process overhead.",
"pairs": [
"Four-Eyes Approval"
],
"ch": 19
},
{
"num": "19.13",
"name": "Compliance Monitoring",
"kind": "Operating Practice",
"what": "Continuous checks that agents follow rules: approved models, regions, retention.",
"practice": "An alert fires if any Harborline agent calls an unapproved model.",
"industry": "INSURANCE",
"use": "Regulated platforms.",
"watch": "Monthly checks of daily risks.",
"gain": "Problems found fast.",
"pay": "Rules to encode.",
"pairs": [
"Runtime Policy Enforcement"
],
"ch": 19
},
{
"num": "19.14",
"name": "Data Retention Policy",
"kind": "Operating Practice",
"what": "How long each kind of data is kept, and how it is deleted.",
"practice": "Northwind keeps prompts 90 days, audit records 7 years.",
"industry": "HEALTHCARE",
"use": "Always.",
"watch": "Copies outside the retention system.",
"gain": "Lower risk and cost.",
"pay": "Deletion across stores.",
"pairs": [
"Memory Expiration"
],
"ch": 19
},
{
"num": "19.15",
"name": "Data Residency Enforcement",
"kind": "Design Pattern",
"what": "Ensures data is stored and processed only in approved regions.",
"practice": "Meridian's EU customer data uses only EU models and storage, enforced by the router.",
"industry": "BANKING",
"use": "Legal or contractual residency rules.",
"watch": "Logs and backups in the wrong region.",
"gain": "Legal compliance.",
"pay": "Fewer model choices.",
"pairs": [
"Local Model Routing",
"Tenant-Level Model Configuration"
],
"ch": 19
},
{
"num": "19.16",
"name": "Regulatory Evidence Collection",
"kind": "Operating Practice",
"what": "Evidence for auditors is collected automatically and continuously.",
"practice": "Harborline generates a monthly evidence pack: registry, evaluations, incidents, approvals.",
"industry": "INSURANCE",
"use": "Regulated industries.",
"watch": "Evidence that is assembled by hand under pressure.",
"gain": "Audits take days not weeks.",
"pay": "Initial setup.",
"pairs": [
"Auditability Pattern"
],
"ch": 19
},
{
"num": "19.17",
"name": "Agent Kill Switch",
"kind": "Design Pattern",
"what": "Stops one agent instantly, usually by rejecting its identity at the gateway.",
"practice": "A promotions agent giving 90% discounts was stopped in 40 seconds, because the switch had been drilled.",
"industry": "RETAIL",
"use": "Every high-risk agent.",
"watch": "Switches that only stop new runs, not running ones.",
"gain": "Fast containment.",
"pay": "Must be tested.",
"pairs": [
"Emergency Shutdown",
"Agent Registry"
],
"ch": 19
},
{
"num": "19.18",
"name": "Emergency Shutdown",
"kind": "Design Pattern",
"what": "Stops all agents, or a class of agents, at once.",
"practice": "Meridian can pause all payment-capable agents with one action during a security incident.",
"industry": "BANKING",
"use": "Major incidents.",
"watch": "No plan for what people do while agents are off.",
"gain": "Contains wide incidents.",
"pay": "Business impact.",
"pairs": [
"Agent Kill Switch",
"Business Continuity"
],
"ch": 19
},
{
"num": "20.8",
"name": "Request Batching",
"kind": "Design Pattern",
"what": "Groups many small requests into one batch job, often at a lower price.",
"practice": "SwiftRoute classifies 200,000 events a night via provider batch jobs.",
"industry": "LOGISTICS",
"use": "Work that does not need an instant answer.",
"watch": "Batching urgent work.",
"gain": "Lower cost; frees real-time capacity.",
"pay": "Results arrive later.",
"pairs": [
"Job Worker Pattern"
],
"ch": 20
},
{
"num": "20.9",
"name": "Adaptive Sampling",
"kind": "Design Pattern",
"what": "Evaluates or logs a sample, raising the rate when something looks wrong.",
"practice": "Cartwheel judges 5% of chats normally, 50% after a release.",
"industry": "RETAIL",
"use": "Expensive evaluation or logging.",
"watch": "Fixed low rates during risky periods.",
"gain": "Lower cost with good coverage.",
"pay": "Rare issues may be missed.",
"pairs": [
"Online Evaluation"
],
"ch": 20
},
{
"num": "20.11",
"name": "Budget Enforcement",
"kind": "Design Pattern",
"what": "When a budget is reached, the system changes behaviour: alert, smaller model, pause non-urgent work.",
"practice": "At 100% of budget, Harborline moves non-urgent features to small models; claims intake is never throttled.",
"industry": "INSURANCE",
"use": "Predictable spend.",
"watch": "Hard stops on critical services.",
"gain": "No bill shocks.",
"pay": "Some quality or speed loss.",
"pairs": [
"Resource Quotas",
"Graceful Degradation"
],
"ch": 20
},
{
"num": "20.13",
"name": "Usage Metering",
"kind": "Capability / Component",
"what": "Accurate counts of what each tenant or user consumed, for billing and quotas.",
"practice": "Lumen bills wholesale carriers from metered tokens and tool calls.",
"industry": "TELECOM",
"use": "Chargeback and customer billing.",
"watch": "Meters that miss cached or retried calls.",
"gain": "Fair, accurate billing.",
"pay": "Metering pipeline.",
"pairs": [
"Cost Attribution"
],
"ch": 20
},
{
"num": "20.14",
"name": "Cost Anomaly Detection",
"kind": "Capability / Component",
"what": "Alerts when spend deviates from normal patterns.",
"practice": "Meridian is alerted when cost per task doubles overnight, catching a looping agent.",
"industry": "BANKING",
"use": "Always.",
"watch": "Only checking monthly totals.",
"gain": "Catches runaway costs early.",
"pay": "Alert tuning.",
"pairs": [
"Cost Attribution",
"Bounded Execution Loop"
],
"ch": 20
},
{
"num": "20.15",
"name": "Execution Budget",
"kind": "Design Pattern",
"what": "A limit on steps, time and spend for one run.",
"practice": "Cartwheel's returns agent stops after 15 steps or a fixed spend and hands over to a person.",
"industry": "RETAIL",
"use": "Every agent.",
"watch": "No handover when the budget is hit.",
"gain": "Caps per-task cost.",
"pay": "Some long tasks stop early.",
"pairs": [
"Bounded Execution Loop"
],
"ch": 20
},
{
"num": "20.16",
"name": "Early Termination",
"kind": "Design Pattern",
"what": "Stops as soon as the goal is met, or as soon as it is clearly unreachable.",
"practice": "Harborline stops searching precedent once three strong matches are found.",
"industry": "INSURANCE",
"use": "Iterative tasks.",
"watch": "No confidence check before stopping.",
"gain": "Fewer wasted steps.",
"pay": "Risk of stopping too early.",
"pairs": [
"Agent Termination Control"
],
"ch": 20
},
{
"num": "20.17",
"name": "Speculative Execution",
"kind": "Design Pattern",
"what": "Starts likely next steps in parallel before they are confirmed, to save time.",
"practice": "While classifying intent, Cartwheel prefetches the customer's latest order.",
"industry": "RETAIL",
"use": "Latency-critical flows.",
"watch": "Speculating on actions with side effects.",
"gain": "Lower latency.",
"pay": "Wasted work when the guess is wrong.",
"pairs": [
"Parallel Agent"
],
"ch": 20
},
{
"num": "21.1",
"name": "Event Bus Pattern",
"kind": "Capability / Component",
"what": "A shared channel where systems publish events and others subscribe.",
"practice": "SwiftRoute's Kafka bus carries vessel, customs and booking events to every agent that needs them.",
"industry": "LOGISTICS",
"use": "Many producers and consumers of business events.",
"watch": "Events without schemas or owners.",
"gain": "Loose coupling; easy to add consumers.",
"pay": "A critical platform to run.",
"pairs": [
"Publish-Subscribe Pattern",
"Event Router"
],
"ch": 21
},
{
"num": "21.2",
"name": "Publish-Subscribe Pattern",
"kind": "Design Pattern",
"what": "One event is delivered to every subscriber interested in it.",
"practice": "'OrderPlaced' reaches billing, fulfilment and the welcome-message agent.",
"industry": "RETAIL",
"use": "Several reactions to one business event.",
"watch": "Subscribers depending on each other's order.",
"gain": "Independent reactions.",
"pay": "Harder to see the whole flow.",
"pairs": [
"Event Bus"
],
"ch": 21
},
{
"num": "21.4",
"name": "Event Notification",
"kind": "Design Pattern",
"what": "A small event says something happened; consumers call back for details if they need them.",
"practice": "'RecordUpdated patient=' tells Northwind's agents to re-read; no clinical data travels on the bus.",
"industry": "HEALTHCARE",
"use": "Large or sensitive data.",
"watch": "Thundering herd of callbacks.",
"gain": "Small events; sensitive data stays put.",
"pay": "Extra calls to fetch details.",
"pairs": [
"Event-Carried State Transfer"
],
"ch": 21
},
{
"num": "21.5",
"name": "Event-Carried State Transfer",
"kind": "Design Pattern",
"what": "The event carries all the data consumers need.",
"practice": "'OrderPlaced' includes items, address and total so fulfilment acts at once.",
"industry": "RETAIL",
"use": "Consumers that should not call back.",
"watch": "Putting sensitive data in widely shared events.",
"gain": "Fast, independent consumers.",
"pay": "Larger events; data may be stale.",
"pairs": [
"Event Notification"
],
"ch": 21
},
{
"num": "21.6",
"name": "Change Data Capture (CDC)",
"kind": "Design Pattern",
"what": "Database changes are read from the database log and published as events.",
"practice": "Debezium turns Meridian's core banking changes into 'PaymentFailed' events.",
"industry": "BANKING",
"use": "Legacy systems that cannot publish events.",
"watch": "Publishing raw table changes as business events.",
"gain": "Events without changing old systems.",
"pay": "Tied to database internals.",
"pairs": [
"Transactional Outbox"
],
"ch": 21
},
{
"num": "21.7",
"name": "Message Queue Pattern",
"kind": "Design Pattern",
"what": "Work items are queued and each is processed by one consumer.",
"practice": "Claims wait in a queue for workers.",
"industry": "INSURANCE",
"use": "Distributing work.",
"watch": "Using a queue where many consumers need the same message.",
"gain": "Load leveling and retries.",
"pay": "Ordering may need care.",
"pairs": [
"Queue-Based Load Leveling"
],
"ch": 21
},
{
"num": "21.8",
"name": "Event Router",
"kind": "Design Pattern",
"what": "Sends events to different consumers based on rules.",
"practice": "Critical alarms to the incident agent, minor ones to a daily report.",
"industry": "TELECOM",
"use": "Different handling by type or severity.",
"watch": "Rules that silently drop events.",
"gain": "Right consumer per event.",
"pay": "Routing rules to maintain.",
"pairs": [
"Event Filtering"
],
"ch": 21
},
{
"num": "21.9",
"name": "Event Filtering",
"kind": "Design Pattern",
"what": "Drops events that do not matter before they trigger work.",
"practice": "Delays under one hour are filtered out before reaching the rebooking agent.",
"industry": "LOGISTICS",
"use": "Noisy event streams.",
"watch": "Filters nobody reviews.",
"gain": "Less noise and cost.",
"pay": "May drop something important.",
"pairs": [
"Event Router"
],
"ch": 21
},
{
"num": "21.10",
"name": "Event Replay",
"kind": "Design Pattern",
"what": "Re-processes past events, for example after fixing a bug.",
"practice": "After a bug fix, Cartwheel replays yesterday's events to the notification agent.",
"industry": "RETAIL",
"use": "Recovery and backfill.",
"watch": "Replaying into live side effects twice.",
"gain": "Fix past mistakes.",
"pay": "Consumers must be idempotent.",
"pairs": [
"Event Deduplication"
],
"ch": 21
},
{
"num": "21.11",
"name": "Event Deduplication",
"kind": "Design Pattern",
"what": "Ignores repeated deliveries of the same event using its ID.",
"practice": "The same alarm delivered three times starts one investigation.",
"industry": "TELECOM",
"use": "At-least-once delivery.",
"watch": "Deduplicating by content instead of ID.",
"gain": "No duplicate actions.",
"pay": "ID store.",
"pairs": [
"Transactional Inbox"
],
"ch": 21
},
{
"num": "21.13",
"name": "Stream Processing",
"kind": "Capability / Component",
"what": "Continuous computation over event streams, such as windows and aggregations.",
"practice": "Lumen groups 3,000 alarms from one fibre cut into one 'IncidentSuspected' event.",
"industry": "TELECOM",
"use": "Real-time grouping and detection.",
"watch": "Unbounded state in stream jobs.",
"gain": "Signal from noise in real time.",
"pay": "Stream platform skills.",
"pairs": [
"Event Filtering",
"Reactive Agent"
],
"ch": 21
},
{
"num": "21.14",
"name": "Reactive Agent Pattern",
"kind": "Design Pattern",
"what": "An agent that acts in response to events rather than requests.",
"practice": "SwiftRoute's rebooking agent reacts to 'VesselDelayed' at 3 a.m. with a plan ready by morning.",
"industry": "LOGISTICS",
"use": "Operations and monitoring.",
"watch": "Reactive agents that take irreversible actions without approval.",
"gain": "Fast, automatic response.",
"pay": "Must be well bounded.",
"pairs": [
"Event-Triggered Agent Execution"
],
"ch": 21
},
{
"num": "21.15",
"name": "Event-Triggered Agent Execution",
"kind": "Design Pattern",
"what": "A specific event type starts a specific agent run with the event as input.",
"practice": "'PaymentFailed' starts a collections agent run within minutes.",
"industry": "BANKING",
"use": "Automation.",
"watch": "Bursts of events launching thousands of runs.",
"gain": "Fast reactions.",
"pay": "Rate limits needed on triggers.",
"pairs": [
"Event-Driven Execution",
"Rate Limiting"
],
"ch": 21
},
{
"num": "22.1",
"name": "Agent-to-Agent (A2A) Communication",
"kind": "Protocol / Standard",
"what": "Agents discover and call each other through a shared protocol, across teams or companies.",
"practice": "Ironforge's supplier agent asks three suppliers' agents for delivery dates in the same format.",
"industry": "MANUFACTURING",
"use": "Agents built by different teams or vendors.",
"watch": "Trusting partner agents without scoped identity.",
"gain": "Plug-and-play agent collaboration.",
"pay": "Standard still evolving; trust setup.",
"pairs": [
"Agent Capability Discovery",
"Federation Pattern"
],
"ch": 22
},
{
"num": "22.2",
"name": "Model Context Protocol (MCP)",
"kind": "Protocol / Standard",
"what": "An open standard for exposing tools, data and prompts to AI applications.",
"practice": "Cartwheel exposes orders, payments and inventory as MCP servers; any agent connects the same way.",
"industry": "RETAIL",
"use": "Connecting agents to systems in a standard way.",
"watch": "Connecting to unvetted public MCP servers.",
"gain": "One integration per system, reused by all agents.",
"pay": "Server security must be designed.",
"pairs": [
"MCP Client-Server Pattern",
"Tool Registry"
],
"ch": 22
},
{
"num": "22.3",
"name": "MCP Client-Server Pattern",
"kind": "Design Pattern",
"what": "The agent host is an MCP client; each system is wrapped in its own MCP server with its own controls.",
"practice": "Harborline's policy MCP server enforces read-only access and logs every call.",
"industry": "INSURANCE",
"use": "Any MCP adoption.",
"watch": "Servers with broad write access 'for convenience'.",
"gain": "Controls live with the system owner.",
"pay": "Servers to build and run.",
"pairs": [
"Model Context Protocol"
],
"ch": 22
},
{
"num": "22.4",
"name": "Tool Discovery Protocol",
"kind": "Protocol / Standard",
"what": "Agents ask servers which tools they offer at run time.",
"practice": "A new carrier's MCP server lists its booking tools; SwiftRoute's agent can use them after approval.",
"industry": "LOGISTICS",
"use": "Changing tool sets.",
"watch": "Auto-trusting newly discovered tools.",
"gain": "No hard-coding.",
"pay": "Must filter what is allowed.",
"pairs": [
"Tool Discovery Pattern"
],
"ch": 22
},
{
"num": "22.5",
"name": "Agent Capability Discovery",
"kind": "Design Pattern",
"what": "Agents publish a card describing what they can do, their inputs, outputs and requirements.",
"practice": "Meridian's agent cards list skills, risk tier and required scopes.",
"industry": "BANKING",
"use": "Finding the right agent among many.",
"watch": "Cards that promise more than the agent does.",
"gain": "Agents can be found and composed.",
"pay": "Cards must be accurate.",
"pairs": [
"Agent Registry",
"A2A Communication"
],
"ch": 22
},
{
"num": "22.6",
"name": "Message Envelope Pattern",
"kind": "Design Pattern",
"what": "Every message has a standard wrapper with IDs, trace, tenant, schema version and timestamps.",
"practice": "Harborline's envelope carries correlation ID, claim reference and tenant.",
"industry": "INSURANCE",
"use": "Any agent messaging.",
"watch": "Business data mixed into envelope fields.",
"gain": "Traceable, routable messages.",
"pay": "Envelope discipline.",
"pairs": [
"Trace Context Propagation"
],
"ch": 22
},
{
"num": "22.7",
"name": "Shared Protocol Contract",
"kind": "Design Pattern",
"what": "Teams agree versioned message schemas and behaviours.",
"practice": "SwiftRoute's rebooking request schema v2 is shared with every carrier partner.",
"industry": "LOGISTICS",
"use": "Cross-team agents.",
"watch": "Unversioned changes.",
"gain": "Fewer integration bugs.",
"pay": "Coordination to change.",
"pairs": [
"Contract Testing"
],
"ch": 22
},
{
"num": "22.8",
"name": "Request-Response Communication",
"kind": "Design Pattern",
"what": "Ask and wait for the answer.",
"practice": "Cartwheel's agent asks the stock agent and waits under a second.",
"industry": "RETAIL",
"use": "Quick lookups.",
"watch": "Using it for slow partners.",
"gain": "Simple.",
"pay": "Caller blocked while waiting.",
"pairs": [
"Asynchronous Messaging"
],
"ch": 22
},
{
"num": "22.9",
"name": "Asynchronous Messaging",
"kind": "Design Pattern",
"what": "Send a request now and receive the answer later, with correlation.",
"practice": "Body-shop quotes return a day later and resume Harborline's waiting workflow.",
"industry": "INSURANCE",
"use": "Slow partners and long tasks.",
"watch": "No timeout on waiting for replies.",
"gain": "Robust for slow work.",
"pay": "State and timeouts to manage.",
"pairs": [
"Workflow Suspension"
],
"ch": 22
},
{
"num": "22.11",
"name": "Protocol Adapter",
"kind": "Design Pattern",
"what": "Translates between protocols, such as REST to MCP or SOAP to A2A.",
"practice": "Ironforge exposes its SOAP ERP as an MCP server through an adapter.",
"industry": "MANUFACTURING",
"use": "Legacy or partner systems.",
"watch": "Losing error detail in translation.",
"gain": "Old systems join the agent ecosystem.",
"pay": "Adapter upkeep.",
"pairs": [
"Tool Adapter"
],
"ch": 22
},
{
"num": "22.12",
"name": "Federation Pattern",
"kind": "Design Pattern",
"what": "Separate organisations trust each other's identities for agent calls.",
"practice": "Harborline and partner body shops federate identity so agents can call each other with scoped tokens.",
"industry": "INSURANCE",
"use": "Cross-company agents.",
"watch": "Tokens broader than the agreement.",
"gain": "Secure cross-company calls.",
"pay": "Legal and technical setup.",
"pairs": [
"Token Exchange"
],
"ch": 22
},
{
"num": "22.13",
"name": "Cross-Organization Agent Communication",
"kind": "Design Pattern",
"what": "Agents talk across company boundaries with contracts, identity and audit.",
"practice": "SwiftRoute's agents negotiate rebookings with carrier agents under signed contracts.",
"industry": "LOGISTICS",
"use": "Supply chains and partnerships.",
"watch": "No agreement on who is liable for agent errors.",
"gain": "Automated partner work.",
"pay": "Trust, liability and audit questions.",
"pairs": [
"Federation Pattern",
"A2A Communication"
],
"ch": 22
},
{
"num": "23.1",
"name": "API Gateway",
"kind": "Capability / Component",
"what": "One entry point for APIs with authentication, rate limits and routing.",
"practice": "Cartwheel's agents reach all internal APIs through one gateway.",
"industry": "RETAIL",
"use": "Any API estate used by agents.",
"watch": "Gateways with no per-agent limits.",
"gain": "Central control.",
"pay": "Critical dependency.",
"pairs": [
"Policy Enforcement Gateway"
],
"ch": 23
},
{
"num": "23.2",
"name": "Backend for Frontend (BFF)",
"kind": "Design Pattern",
"what": "An API shaped for one type of client; here, an API designed for agents.",
"practice": "Meridian's agent BFF returns concise, model-friendly summaries instead of UI-heavy payloads.",
"industry": "BANKING",
"use": "Agents needing different shapes than UIs.",
"watch": "BFFs that duplicate business logic.",
"gain": "Right shape for agents.",
"pay": "Another API to maintain.",
"pairs": [
"Tool Composition"
],
"ch": 23
},
{
"num": "23.3",
"name": "Enterprise Service Bus",
"kind": "Architectural Style",
"what": "A central integration hub that routes and transforms messages between systems.",
"practice": "Harborline's agents reach older policy systems through its existing ESB.",
"industry": "INSURANCE",
"use": "Existing SOA estates.",
"watch": "Building new agent integrations deep inside the ESB.",
"gain": "Reuses existing integrations.",
"pay": "Central bottleneck; heavy.",
"pairs": [
"Protocol Adapter"
],
"ch": 23
},
{
"num": "23.4",
"name": "Adapter Pattern",
"kind": "Design Pattern",
"what": "Makes an incompatible interface usable by converting it.",
"practice": "Ironforge converts SOAP responses to JSON.",
"industry": "MANUFACTURING",
"use": "Legacy formats.",
"watch": "Leaky adapters.",
"gain": "Clean integration.",
"pay": "Mapping upkeep.",
"pairs": [
"Tool Adapter"
],
"ch": 23
},
{
"num": "23.5",
"name": "Facade Pattern",
"kind": "Design Pattern",
"what": "One simple interface over several systems.",
"practice": "Northwind's 'patient' facade combines records, labs and imaging.",
"industry": "HEALTHCARE",
"use": "Entities spread across systems.",
"watch": "Facades that grow into monoliths.",
"gain": "One call for agents.",
"pay": "Facade owns cross-system logic.",
"pairs": [
"API Composition"
],
"ch": 23
},
{
"num": "23.6",
"name": "Anti-Corruption Layer",
"kind": "Design Pattern",
"what": "Translates a legacy data model so its quirks do not leak into new designs.",
"practice": "Ironforge's ACL maps cryptic ERP codes into a clean model; replacing the ERP later touches only the ACL.",
"industry": "MANUFACTURING",
"use": "Legacy systems that will be replaced.",
"watch": "Letting new code call the legacy system directly.",
"gain": "Agents insulated from legacy.",
"pay": "Translation layer to build.",
"pairs": [
"Canonical Data Model"
],
"ch": 23
},
{
"num": "23.7",
"name": "Database per Service",
"kind": "Design Pattern",
"what": "Each service owns its own data.",
"practice": "Claims, policy and payment services each own their database.",
"industry": "INSURANCE",
"use": "Microservices.",
"watch": "Agents reading other services' tables directly.",
"gain": "Independent change.",
"pay": "Cross-service queries are harder.",
"pairs": [
"API Composition"
],
"ch": 23
},
{
"num": "23.8",
"name": "Data Federation",
"kind": "Design Pattern",
"what": "Query several sources as if they were one, without moving data.",
"practice": "Meridian's analytics agent queries three databases through one federated SQL engine.",
"industry": "BANKING",
"use": "Analytics across systems.",
"watch": "Federating sensitive data without access checks.",
"gain": "No copies.",
"pay": "Performance limits.",
"pairs": [
"Data Virtualization"
],
"ch": 23
},
{
"num": "23.9",
"name": "Data Mesh",
"kind": "Architectural Style",
"what": "Domains own and publish their data as products with clear contracts.",
"practice": "Harborline's claims domain publishes a 'claims' data product used by analytics agents.",
"industry": "INSURANCE",
"use": "Large organisations.",
"watch": "Calling it a mesh without real ownership.",
"gain": "Ownership at scale.",
"pay": "Organisational maturity needed.",
"pairs": [
"Data Fabric"
],
"ch": 23
},
{
"num": "23.10",
"name": "Data Fabric",
"kind": "Architectural Style",
"what": "A unified layer for discovering and accessing data across sources, driven by metadata.",
"practice": "Ironforge's fabric catalogues plant, ERP and supplier data with access policies.",
"industry": "MANUFACTURING",
"use": "Fragmented data estates.",
"watch": "A catalogue nobody keeps current.",
"gain": "Easier discovery and governed access.",
"pay": "Platform investment.",
"pairs": [
"Data Mesh"
],
"ch": 23
},
{
"num": "23.11",
"name": "Canonical Data Model",
"kind": "Design Pattern",
"what": "One shared definition of core entities, such as customer, order or policy.",
"practice": "Cartwheel defines one 'customer'; every agent tool returns that shape.",
"industry": "RETAIL",
"use": "Many systems with different models.",
"watch": "A canonical model so broad it fits nothing.",
"gain": "Consistent agent understanding.",
"pay": "Agreement takes effort.",
"pairs": [
"Anti-Corruption Layer"
],
"ch": 23
},
{
"num": "23.12",
"name": "Data Virtualization",
"kind": "Design Pattern",
"what": "Access data in place through virtual views.",
"practice": "Riverton exposes permit and property data through virtual views for agents.",
"industry": "PUBLIC SECTOR",
"use": "Avoiding copies.",
"watch": "Heavy queries on operational systems.",
"gain": "No duplication.",
"pay": "Query performance.",
"pairs": [
"Data Federation"
],
"ch": 23
},
{
"num": "23.13",
"name": "API Composition",
"kind": "Design Pattern",
"what": "Combines several API calls into one response.",
"practice": "Meridian composes accounts, cards and loans into one customer view.",
"industry": "BANKING",
"use": "Aggregated views.",
"watch": "Failing the whole view when one API fails.",
"gain": "One call for the agent.",
"pay": "Composition latency.",
"pairs": [
"Facade Pattern"
],
"ch": 23
},
{
"num": "23.14",
"name": "System-of-Record Pattern",
"kind": "Design Pattern",
"what": "Each fact has one authoritative home; others read from it.",
"practice": "Cartwheel made the CRM the only home for addresses; agents write only there.",
"industry": "RETAIL",
"use": "Facts held in several systems.",
"watch": "Agents writing to whichever system they reach first.",
"gain": "No conflicting facts.",
"pay": "Changes to existing writers.",
"pairs": [
"State Reconciliation"
],
"ch": 23
},
{
"num": "23.15",
"name": "Enterprise Knowledge Layer",
"kind": "Capability / Component",
"what": "A governed layer of documents, facts and relationships prepared for agents.",
"practice": "Harborline's knowledge layer combines policy wording, procedures and a product graph with ACLs.",
"industry": "INSURANCE",
"use": "Many agents needing company knowledge.",
"watch": "A layer without owners per collection.",
"gain": "Shared, governed knowledge.",
"pay": "Curation effort.",
"pairs": [
"Access-Controlled Retrieval"
],
"ch": 23
},
{
"num": "24.1",
"name": "Reflection and Critique",
"kind": "Algorithm / Technique",
"what": "The agent reviews its own draft against criteria and revises it.",
"practice": "A review step caught a debt ratio computed on monthly income but annual debt.",
"industry": "BANKING",
"use": "Outputs that can be checked against rules.",
"watch": "Endless self-critique; cap rounds.",
"gain": "Catches many errors cheaply.",
"pay": "Extra call and latency.",
"pairs": [
"Self-Refinement"
],
"ch": 24
},
{
"num": "24.2",
"name": "Self-Refinement",
"kind": "Algorithm / Technique",
"what": "Several rounds of draft, critique and improve.",
"practice": "Harborline refines denial letters twice for clarity and tone.",
"industry": "INSURANCE",
"use": "Polishing important text.",
"watch": "Rounds that change nothing.",
"gain": "Higher quality.",
"pay": "Cost grows with rounds.",
"pairs": [
"Reflection and Critique"
],
"ch": 24
},
{
"num": "24.3",
"name": "Self-Consistency",
"kind": "Algorithm / Technique",
"what": "Generate several answers and take the most common one.",
"practice": "Harborline classifies borderline claims five times and takes the majority.",
"industry": "INSURANCE",
"use": "Borderline classifications.",
"watch": "Using it where answers vary by design.",
"gain": "More reliable answers.",
"pay": "Several times the cost.",
"pairs": [
"Voting and Consensus"
],
"ch": 24
},
{
"num": "24.4",
"name": "Tree of Thoughts",
"kind": "Algorithm / Technique",
"what": "Explores several reasoning branches, scores them, and keeps the promising ones.",
"practice": "SwiftRoute explores alternative routes, pruning those that miss deadlines.",
"industry": "LOGISTICS",
"use": "Planning problems with many options.",
"watch": "No scoring function, so the search wanders.",
"gain": "Better solutions to hard problems.",
"pay": "Expensive.",
"pairs": [
"LATS"
],
"ch": 24
},
{
"num": "24.5",
"name": "Graph of Thoughts",
"kind": "Algorithm / Technique",
"what": "Reasoning steps that can split, merge and combine results.",
"practice": "Ironforge merges a vibration analysis and a thermal analysis into one diagnosis.",
"industry": "MANUFACTURING",
"use": "Combining partial analyses.",
"watch": "Over-engineering simple problems.",
"gain": "Richer reasoning.",
"pay": "Complex to orchestrate.",
"pairs": [
"Tree of Thoughts"
],
"ch": 24
},
{
"num": "24.8",
"name": "ReWOO",
"kind": "Algorithm / Technique",
"what": "Plans all tool calls up front, runs them without waiting for model reasoning between calls, then reasons once over all results.",
"practice": "Meridian's KYC check plans five lookups, runs them in parallel and reasons once.",
"industry": "BANKING",
"use": "Several independent lookups.",
"watch": "Using it when later lookups depend on earlier results.",
"gain": "Fewer model calls than ReAct.",
"pay": "Cannot adapt between lookups.",
"pairs": [
"Plan-and-Execute",
"Parallel Agent"
],
"ch": 24
},
{
"num": "24.9",
"name": "LATS (Language Agent Tree Search)",
"kind": "Algorithm / Technique",
"what": "Searches over sequences of actions with scoring, reflection and backtracking.",
"practice": "Lumen tries diagnostic paths in a sandbox, backtracking from dead ends.",
"industry": "TELECOM",
"use": "Hard multi-step troubleshooting.",
"watch": "Running it on live systems instead of sandboxes.",
"gain": "Solves hard problems.",
"pay": "High cost.",
"pairs": [
"Tree of Thoughts"
],
"ch": 24
},
{
"num": "24.10",
"name": "Multi-Agent Debate",
"kind": "Algorithm / Technique",
"what": "Agents argue different positions; a judge weighs them.",
"practice": "Coverage disputes get a 'covered' agent, a 'not covered' agent and a judge.",
"industry": "INSURANCE",
"use": "Contested decisions.",
"watch": "A biased judge.",
"gain": "Strongest case on each side.",
"pay": "High cost.",
"pairs": [
"Voting and Consensus"
],
"ch": 24
},
{
"num": "24.11",
"name": "Voting and Consensus",
"kind": "Algorithm / Technique",
"what": "Several agents or models answer; a rule picks the outcome.",
"practice": "Three models must agree before Meridian freezes an account automatically.",
"industry": "BANKING",
"use": "High-stakes flags.",
"watch": "Voters that share the same blind spots.",
"gain": "Robust decisions.",
"pay": "Cost; deadlock rules needed.",
"pairs": [
"Self-Consistency"
],
"ch": 24
},
{
"num": "24.13",
"name": "Recursive Agent Pattern",
"kind": "Algorithm / Technique",
"what": "An agent splits a task and calls itself on the parts.",
"practice": "Harborline summarises a 2,000-page contract chapter by chapter, then summarises the summaries.",
"industry": "INSURANCE",
"use": "Very large inputs.",
"watch": "No depth limit.",
"gain": "Handles huge inputs.",
"pay": "Errors compound across levels.",
"pairs": [
"Fan-Out / Fan-In"
],
"ch": 24
},
{
"num": "24.14",
"name": "Meta-Agent Pattern",
"kind": "Algorithm / Technique",
"what": "An agent that designs, configures or improves other agents.",
"practice": "Cartwheel's meta-agent proposes prompt changes from failure clusters; humans approve.",
"industry": "RETAIL",
"use": "Tuning prompts or workflows from evaluation results.",
"watch": "Letting it deploy changes without review.",
"gain": "Faster improvement cycles.",
"pay": "Risk of uncontrolled change.",
"pairs": [
"Evaluation-Gated Deployment"
],
"ch": 24
},
{
"num": "24.15",
"name": "Agent Factory Pattern",
"kind": "Design Pattern",
"what": "Creates new agents from a template that already includes standard controls.",
"practice": "Riverton's factory gives each department an agent with guardrails, logging and kill switch built in.",
"industry": "PUBLIC SECTOR",
"use": "Many similar agents.",
"watch": "Templates that can be stripped of controls.",
"gain": "Safe agents quickly.",
"pay": "Template upkeep.",
"pairs": [
"Agent Registry"
],
"ch": 24
},
{
"num": "24.16",
"name": "Dynamic Agent Creation",
"kind": "Algorithm / Technique",
"what": "Spawns temporary agents for a task and removes them afterwards.",
"practice": "Ironforge spawns one sub-agent per late supplier, each closed when resolved.",
"industry": "MANUFACTURING",
"use": "Variable sub-tasks.",
"watch": "Spawned agents that never terminate.",
"gain": "Flexible parallelism.",
"pay": "Sprawl risk.",
"pairs": [
"Agent Termination Control"
],
"ch": 24
},
{
"num": "24.18",
"name": "Agent Termination Control",
"kind": "Design Pattern",
"what": "Clear rules for when an agent must stop: goal met, budget spent, no progress, or confidence too low.",
"practice": "Lumen stops a diagnostic search after three steps without new evidence.",
"industry": "TELECOM",
"use": "Every agent, especially advanced ones.",
"watch": "Only stopping on success.",
"gain": "No runaway reasoning.",
"pay": "Rules must be tuned.",
"pairs": [
"Bounded Execution Loop",
"Early Termination"
],
"ch": 24
},
{
"num": "25.1",
"name": "Agent CI/CD",
"kind": "Operating Practice",
"what": "Automated pipeline that builds, tests, evaluates and releases agents.",
"practice": "Each Meridian merge runs unit tests, the eval suite and security checks before release.",
"industry": "BANKING",
"use": "Always.",
"watch": "Pipelines that skip evaluation for 'small' changes.",
"gain": "Fast, safe changes.",
"pay": "Pipeline investment.",
"pairs": [
"Evaluation-Gated Deployment"
],
"ch": 25
},
{
"num": "25.2",
"name": "Continuous Prompt Deployment",
"kind": "Operating Practice",
"what": "Prompt changes flow through the same pipeline as code.",
"practice": "After a live temperature tweak caused drift, Lumen made all prompt and setting changes go through pull requests.",
"industry": "TELECOM",
"use": "Teams that change prompts often.",
"watch": "Prompt editors in production consoles.",
"gain": "Traceable prompt changes.",
"pay": "Slower ad-hoc fixes.",
"pairs": [
"Prompt Versioning"
],
"ch": 25
},
{
"num": "25.4",
"name": "Agent Release Management",
"kind": "Operating Practice",
"what": "Planned, versioned releases with notes, owners and approvals.",
"practice": "Harborline publishes release notes for each claims-agent version to adjusters.",
"industry": "INSURANCE",
"use": "Agents with many stakeholders.",
"watch": "Silent behaviour changes.",
"gain": "Stakeholders know what changed.",
"pay": "Process overhead.",
"pairs": [
"Agent Versioning"
],
"ch": 25
},
{
"num": "25.5",
"name": "Agent Rollback",
"kind": "Operating Practice",
"what": "Return quickly to the previous good version.",
"practice": "Cartwheel keeps the last version warm for 48 hours and rolls back in one click.",
"industry": "RETAIL",
"use": "Every release.",
"watch": "Rollbacks blocked by irreversible data changes.",
"gain": "Short incidents.",
"pay": "Warm capacity cost.",
"pairs": [
"Blue-Green Deployment",
"Canary Deployment"
],
"ch": 25
},
{
"num": "25.6",
"name": "Runtime Configuration Management",
"kind": "Operating Practice",
"what": "Runtime settings such as temperature, thresholds and tool lists are versioned and audited.",
"practice": "Lumen's agent settings live in Git and are deployed like code.",
"industry": "TELECOM",
"use": "Always.",
"watch": "Settings edited in consoles.",
"gain": "No mystery behaviour changes.",
"pay": "Discipline.",
"pairs": [
"GitOps",
"Configuration Drift Detection"
],
"ch": 25
},
{
"num": "25.7",
"name": "Feature Flags",
"kind": "Operating Practice",
"what": "Turn features on or off, or for a share of users, without a release.",
"practice": "Cartwheel enables a new returns tool for 10% of customers.",
"industry": "RETAIL",
"use": "Gradual rollout and quick disable.",
"watch": "Old flags never removed.",
"gain": "Fine-grained control.",
"pay": "Flag debt.",
"pairs": [
"Canary Deployment"
],
"ch": 25
},
{
"num": "25.8",
"name": "Agent Version Compatibility",
"kind": "Design Pattern",
"what": "Agents and tools declare which versions they work with.",
"practice": "claims-agent 4.x declares compatibility with estimate tool 2.x.",
"industry": "INSURANCE",
"use": "Independent releases.",
"watch": "Undeclared dependencies.",
"gain": "Fewer breakages.",
"pay": "Compatibility matrix upkeep.",
"pairs": [
"Tool Versioning"
],
"ch": 25
},
{
"num": "25.9",
"name": "Backward Compatibility",
"kind": "Design Pattern",
"what": "New versions still accept old inputs and formats.",
"practice": "SwiftRoute's new event schema still reads old events.",
"industry": "LOGISTICS",
"use": "Long-lived integrations and events.",
"watch": "Removing old fields too early.",
"gain": "Smooth upgrades.",
"pay": "Carrying old code paths.",
"pairs": [
"Workflow Versioning"
],
"ch": 25
},
{
"num": "25.10",
"name": "Configuration Drift Detection",
"kind": "Operating Practice",
"what": "Alerts when live settings differ from what is in Git.",
"practice": "Meridian flags any hand-edited production setting within minutes.",
"industry": "BANKING",
"use": "GitOps environments.",
"watch": "Drift alerts ignored.",
"gain": "Catches untracked changes.",
"pay": "Tooling.",
"pairs": [
"GitOps"
],
"ch": 25
},
{
"num": "25.11",
"name": "Runtime Health Management",
"kind": "Operating Practice",
"what": "Health checks, readiness checks and self-healing.",
"practice": "Pods failing readiness are removed from traffic and restarted.",
"industry": "RETAIL",
"use": "Always.",
"watch": "Health checks that only test 'process is up'.",
"gain": "Automatic recovery.",
"pay": "Health checks must be meaningful.",
"pairs": [
"Failure Recovery"
],
"ch": 25
},
{
"num": "25.12",
"name": "Incident Management",
"kind": "Operating Practice",
"what": "A standard way to detect, respond to, communicate and learn from incidents.",
"practice": "The 90%-discount incident had a commander, status updates and a blameless review.",
"industry": "RETAIL",
"use": "Always.",
"watch": "No post-incident learning.",
"gain": "Faster, calmer response.",
"pay": "Training and practice.",
"pairs": [
"Agent Kill Switch",
"Operational Runbooks"
],
"ch": 25
},
{
"num": "25.13",
"name": "SLO-Based Operations",
"kind": "Operating Practice",
"what": "Service level objectives and error budgets decide priorities.",
"practice": "When the 15-minute handling SLO's budget is spent, SwiftRoute pauses features for reliability work.",
"industry": "LOGISTICS",
"use": "Operating agents as products.",
"watch": "SLOs nobody acts on.",
"gain": "Clear priorities.",
"pay": "Choosing good SLOs.",
"pairs": [
"Agent Performance Monitoring"
],
"ch": 25
},
{
"num": "25.14",
"name": "Disaster Recovery",
"kind": "Operating Practice",
"what": "Restore service after a major failure, such as a region loss.",
"practice": "Meridian restores its agent platform in a second region within its recovery objective.",
"industry": "BANKING",
"use": "Always.",
"watch": "Untested backups.",
"gain": "Survives disasters.",
"pay": "Cost of standby and drills.",
"pairs": [
"Multi-Region Architecture"
],
"ch": 25
},
{
"num": "25.15",
"name": "Business Continuity",
"kind": "Operating Practice",
"what": "Keeps critical business services running when agents are unavailable.",
"practice": "Northwind's manual prior-auth process runs from templates if the platform is down for a day.",
"industry": "HEALTHCARE",
"use": "Critical processes.",
"watch": "Plans nobody has practised.",
"gain": "Business keeps working.",
"pay": "Drills and templates.",
"pairs": [
"Emergency Shutdown"
],
"ch": 25
},
{
"num": "25.16",
"name": "Operational Runbooks",
"kind": "Operating Practice",
"what": "Step-by-step guides for known problems.",
"practice": "Lumen's 'model provider outage' runbook lists checks, switches and messages.",
"industry": "TELECOM",
"use": "Known failure modes.",
"watch": "Stale runbooks.",
"gain": "Faster, consistent response.",
"pay": "Upkeep after every incident.",
"pairs": [
"Incident Management",
"Procedural Memory"
],
"ch": 25
}
]
};
