// Run once: node seed.js
const { initDB, createPost } = require('./db/database');

initDB();

const posts = [
  {
    title: "My First Day as an Engineering Intern at Arab Contractors",
    body: `# My First Day as an Engineering Intern at Arab Contractors

It was a Sunday morning in July when I walked through the gates of Arab Contractors' site office in 6th of October City for the first time. I'd been preparing for weeks — reviewing drawings, brushing up on construction terminology — but nothing quite prepares you for the real thing.

## The Scale of It

The project was a mixed-use infrastructure development. Standing on site, looking at the foundation work already underway, I had one of those humbling moments where you realize how much you still have to learn. The blueprints I'd studied suddenly had *weight* and *scale* — things you simply can't get from a screen.

## What I Worked On

My first assignment was deceptively simple: help the lead engineer do a quantity take-off for a section of HVAC ductwork. It took me twice as long as it should have. Every mistake taught me something:

- Always cross-reference the plan view with the section view before noting dimensions
- Material specifications matter as much as geometry — same duct, different gauge, different cost
- Ask before you assume. The senior engineer had 20 years of experience and was happy to explain anything

## What Surprised Me Most

The communication. Engineering on site isn't just about calculations — it's about translating between the drawing and the workers, between the client and the contractor, between yesterday's plan and today's reality. 

I watched the site engineer handle three simultaneous problems in an hour — a supply delay, a design change request, and a safety incident — with a calm that I genuinely aspired to.

## Takeaway

The gap between university and site is real, but it's bridgeable. The fundamentals hold. The physics doesn't change. What changes is that the stakes are real, the deadlines are real, and the concrete is very, very heavy.

I came home that evening exhausted and excited in equal measure. That's a good sign.`,
    tags: ["internship", "career", "cairo"],
    published: true
  },
  {
    title: "Why I Chose Mechanical Engineering (And Why I'd Choose It Again)",
    body: `# Why I Chose Mechanical Engineering (And Why I'd Choose It Again)

People ask me this question a lot, usually with a raised eyebrow that implies they're waiting for me to admit I regret it. I don't.

## The Honest Answer

When I was 17 and filling out university application forms, my reasoning was not especially sophisticated. I liked physics. I was good at maths. I had taken apart and (mostly) reassembled enough household appliances to know I liked understanding how things worked.

Cairo University's Faculty of Engineering had a reputation. Mechanical seemed like the broadest choice — a foundation for everything. So I chose it.

## What I Didn't Expect

I didn't expect thermodynamics to be beautiful. I mean that seriously. The idea that you can describe the behavior of steam inside a turbine with a handful of equations — equations that are the same whether you're in Cairo, Tokyo, or Mars — is genuinely wonderful to me.

I didn't expect to spend so many late nights on fluid dynamics problems and feel *good* about it. There is something satisfying about a convergent solution that I cannot fully explain.

## The Hard Parts

Let's be honest. Some of it was difficult in the wrong ways.

- Manufacturing processes coursework felt disconnected from reality for the first two years
- The lab equipment was sometimes older than our professors
- Finding relevant internships in Cairo takes networking that nobody teaches you

None of these are reasons to regret the choice. They're reasons to improve the system — and to be resourceful.

## Where I Am Now

Fresh graduate. Looking for my first real role. The job market is competitive and the economy is not making it easier. But I have a degree that taught me to solve problems systematically, a graduation project I'm proud of, and enough stubbornness to see things through.

I'd choose mechanical engineering again. Probably on the first try, not even needing the raised eyebrow as a prompt.`,
    tags: ["engineering", "university", "personal"],
    published: true
  },
  {
    title: "A Guide to ANSYS for Absolute Beginners (From Someone Who Was One)",
    body: `# A Guide to ANSYS for Absolute Beginners

When my professor first told our class we'd be using ANSYS for our finite element analysis assignments, I nodded confidently and then went home and panicked. The software looked like it had been designed by committee in 1987 and never apologized for it.

Three years later, I used it for my graduation project and got an Excellent. Here's what I wish someone had told me at the start.

## First: Understand What It Actually Does

ANSYS is a simulation platform. At its core, it takes a physical object (your geometry), applies material properties and boundary conditions, breaks the problem into thousands of tiny elements (the "mesh"), and solves a system of equations to predict behavior — stress, temperature, fluid flow, vibration.

Before touching the software, you need to be clear on:

1. **What are you simulating?** Structural stress? Thermal transfer? Fluid flow?
2. **What are your boundary conditions?** Where is it fixed? What loads apply? What temperature?
3. **What result do you need?** Maximum stress? Safety factor? Temperature distribution?

Get these three things clear on paper before you open ANSYS.

## The Workflow (Simplified)

\`\`\`
Geometry → Material Properties → Mesh → Boundary Conditions → Solve → Results
\`\`\`

Each step affects the next. A badly meshed model will give you fast, wrong answers. A well-meshed model with wrong boundary conditions will give you slow, wrong answers. There are many ways to be wrong.

## Meshing: The Part Everyone Underestimates

Your mesh is your approximation of reality. Finer mesh = more accurate = slower. The trick is to refine where it matters (stress concentrations, curved surfaces, areas of interest) and keep it coarse where it doesn't.

Use **hex elements** where you can. They're more accurate than tets for most structural problems. ANSYS Mechanical will try to talk you into tetrahedral elements for complex geometries — sometimes that's the right call, sometimes you need to put in the work for a structured hex mesh.

## Common Mistakes I Made

- Not checking units. Always verify your unit system is consistent before solving.
- Over-constraining the model. Real parts are rarely rigidly fixed on all faces.
- Trusting the first result. Always do a mesh sensitivity study.
- Ignoring warnings in the solver output. They're warnings for a reason.

## The Thing Nobody Tells You

ANSYS rewards patience and punishes shortcuts. The more time you spend understanding the physics of your problem before touching the software, the better your results will be.

Good luck. It gets less overwhelming, I promise.`,
    tags: ["engineering", "software", "tutorial", "ANSYS"],
    published: true
  }
];

posts.forEach(p => {
  const created = createPost(p);
  console.log(`✅ Created: "${created.title}"`);
});

console.log('\nDone! Run: npm start');
