---
# ════════════════════════════════════════════════════════════════
#  NEW CASE STUDY TEMPLATE
#  1. Create a folder:   src/content/projects/your-project-name/
#     (lowercase, words joined with hyphens — this becomes the URL:
#      yoursite/work/your-project-name/)
#  2. Copy THIS file into that folder and rename it to   index.md
#  3. Put all the project's images in the same folder.
#  4. Fill in everything below, write the story, save, and push.
#  The project card on the homepage and its page are created automatically.
# ════════════════════════════════════════════════════════════════

title: Project Name
headline: One line that says what the product does for people
summary: Two sentences. Who it's for, what problem it solves, and what you designed.
cover: ./cover.png                 # the image file in this folder
coverAlt: Describe what the cover image shows, for screen-reader users.
tags: [Category one, Category two, Category three]

# Be accurate. Choose ONE of:
#   Self-initiated | Academic | Freelance | Professional | Team project
type: Self-initiated
context: IIT Roorkee UI/UX programme   # optional — where/why it happened

role: Product designer — research, UI, prototyping
timeline: Dec 2026 · 3 weeks
platform: iOS & Android app         # optional
team: Solo                          # or e.g. "With 2 classmates — I led research and UI"
tools: [Figma, FigJam]

# Optional — a short honest note, e.g. what hasn't been tested yet.
statusNote: Usability testing hasn't been run yet. Results below are expected, not measured.

tldr:
  problem: The problem in one or two sentences.
  did: What you actually did, in one or two sentences.
  outcome: What came of it. Only real results — or say what's next.

order: 2          # position on the homepage: 1 = first
draft: true       # change to false when you're ready to publish
---

## The problem

Who has the problem, what it is, and why it matters. Keep paragraphs short.

## Research

What you did and with how many people. Use **bold** for the key facts.

<!-- BIG NUMBERS — copy-paste, keep it all together without empty lines -->
<div class="stats">
  <div><strong>5</strong><span>user interviews</span></div>
  <div><strong>32</strong><span>survey responses</span></div>
</div>

> “A real quote from a participant goes here.”

## What I learned

<!-- INSIGHT CARDS — copy-paste, add as many <li> lines as you need -->
<ol class="cards">
  <li><h4>Insight title</h4><p>One or two sentences explaining it.</p></li>
  <li><h4>Insight title</h4><p>One or two sentences explaining it.</p></li>
</ol>

<!-- EVIDENCE LABELS — data-kind can be: research, assumption, planned -->
<div class="note" data-kind="assumption">
  <span class="label">Assumption to test</span>
  <p>Say clearly what you believe but haven't proven yet.</p>
</div>

## Ideas and iterations

<!-- ONE IMAGE: alt text in [ ], file in ( ), caption in " " -->
![Describe the image](./sketches.png "Caption shown under the image")

<!-- SIDE-BY-SIDE: put two or three images on the SAME line -->
![Before: describe it](./before.png "Before") ![After: describe it](./after.png "After")

## Key design decisions

<!-- DECISION BLOCK — copy-paste one per decision -->
<div class="decision">
  <div><span class="label">Decision</span><h4>What you decided</h4></div>
  <div><span class="label">Why</span><p>The reason, linked back to research.</p></div>
</div>

## Final design

Show the final screens and explain the flow.

## Results and next steps

Only real results. If it isn't tested, say what you'd measure and how.

## Reflection

What you learned and what you'd do differently.
