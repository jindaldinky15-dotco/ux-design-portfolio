---
title: Tracto
headline: Health data that tells you what to do next
summary: A fitness and health-tracking app for busy professionals that turns raw numbers — recovery, calories, strain — into one clear, practical next step.
cover: ./cover.webp
coverAlt: Three dark-mode Tracto screens side by side — Nutrition with a calorie ring and meal timeline, Home with a recovery score of 88 out of 100, and Activity with a weekly strain report.
tags: [Health & fitness, Mobile app, Data visualisation, Design system]
type: Self-initiated
context: IIT Roorkee UI/UX programme
role: Product designer — research, ideation, UI and design system
timeline: Nov 2026
platform: Mobile app, paired with a smartwatch
team: Solo
tools: [Figma, FigJam]
statusNote: Usability testing is planned but has not been run yet. This case study marks clearly what came from research, what is an assumption, and what is still to be tested.
tldr:
  problem: People who track their health every day collect lots of numbers but rarely know what to do with them. Logging is tedious, devices fall out of sync, and one missed day often means giving up.
  did: Interviews, a survey, a literature review and an app review; eight quick concepts; three core screens and a small design system; then a review against my research and a test plan.
  outcome: A high-fidelity design for Home, Nutrition and Activity in which every key number comes with a recommendation. Next step — moderated testing with 8 participants.
order: 1
---

## The problem

Fitness apps and smartwatches are excellent at **collecting** data — steps, heart rate, sleep, calories. But when I asked people what they actually *did* with those numbers, most couldn't say.

I focused on **working professionals aged 25–34** who track something every day using both a phone and a wearable. They are motivated, short on time, and quick to drop anything that adds friction.

## Research

I used four sources so that no single method could mislead me:

- **One-on-one interviews** about daily tracking habits
- **A short survey** on what people track and what they want
- **A literature review** on why people abandon self-tracking
- **A review of the apps** my participants already used

<div class="stats">
  <div><strong>4</strong><span>in-depth interviews</span></div>
  <div><strong>5</strong><span>recurring pain points</span></div>
  <div><strong>5</strong><span>core motivations</span></div>
  <div><strong>7</strong><span>feature preferences</span></div>
</div>

The interviews surfaced things a survey never would:

> “If I'm not able to track food once, I feel like the whole day is wasted — and then the whole week gets wasted.”

> “Before AI it was tough. I didn't know how much I needed to push.”

- One participant checks their watch battery before every workout — and charges it during warm-up if needed.
- Trust broke at specific moments: a paywall on adjusting calorie targets, a watch logging less activity than was done, cooked and raw food weights giving different numbers.
- The participant who found tracking easiest wore a band all day and checked their recovery score first thing each morning — *“If the recovery score is good, I can push myself.”*

The survey showed what people track most — **steps, workout progress, sleep and heart rate** — and what they want: all metrics in one place, progress over time, easy-to-read reports, gentle reminders and a health assistant.

## What I learned

<ol class="cards">
  <li><h4>Numbers without meaning</h4><p>People collect data but can't say what it means for them. “What does a resting heart rate of 58 actually tell me?”</p></li>
  <li><h4>All-or-nothing tracking</h4><p>Missing one log — usually food — makes people abandon tracking entirely instead of carrying on with partial data.</p></li>
  <li><h4>Manual entry is the biggest chore</h4><p>Logging meals is tedious, so records end up incomplete and every insight becomes less accurate.</p></li>
  <li><h4>Sync failures break trust</h4><p>When the watch and phone disagree, people stop believing all of the numbers — even the correct ones.</p></li>
  <li><h4>Guidance is what people value</h4><p>The features people loved told them what to do: push hard today, or rest.</p></li>
</ol>

<div class="note" data-kind="research">
  <span class="label">From research</span>
  <p>All five insights come from my interviews and survey. Participant numbers are small (4 interviews), so I treat them as strong directions rather than proven facts.</p>
</div>

## Process

I worked in **short, iterative loops** rather than one linear pass — moving from sketch to screen and back several times a week. The project was small enough that this kept every decision close to the research.

## Exploring ideas

I sketched eight different home screens with Crazy 8s — each a different answer to *“what should someone see first?”*

![Eight quick wireframe sketches: big ring only, morning check-in, one-day timeline, coach chat, swipe-card stack, week-first calendar, build-your-own widgets, and today's one thing.](./crazy-8s.webp "Crazy 8s. Three of these concepts made it into the final design.")

Instead of choosing one winner, I gave each main screen the concept that best fitted its job:

<ol class="cards">
  <li><h4>Home — the big ring</h4><p>One score answers “how am I today?”. Everything else is a scroll away.</p></li>
  <li><h4>Nutrition — a one-day timeline</h4><p>Meals and water on one line, so a missed log reads as a gap, not a failed day.</p></li>
  <li><h4>Activity — week first</h4><p>See the week's strain at a glance, then today's workout in detail below.</p></li>
  <li><h4>Everywhere — a next step</h4><p>Borrowed from “coach chat” and “today's one thing”: every metric gets a plain-language suggestion.</p></li>
</ol>

## From wireframe to final design

I built every screen in **greyscale first** to get the hierarchy right, then added colour only where it carries meaning.

![Low-fidelity Home wireframe: a large ring, two small metrics, three quick actions and summary tiles.](./lofi-home.webp "Home — low fidelity") ![Final Home screen: recovery score 88/100, sleep and resting heart rate, quick actions, daily summary and a recommended training window.](./hifi-home.webp "Home — final. The recommendation card turns the score into an action: “Prime window 17:30–19:00”.")

![Low-fidelity Nutrition wireframe: a ring, three target tiles, a hydration bar and a meal list.](./lofi-nutrition.webp "Nutrition — low fidelity") ![Final Nutrition screen: 1,840 of 2,400 kcal with 560 remaining, macro targets, hydration quick-add buttons and a meal timeline with one planned dinner.](./hifi-nutrition.webp "Nutrition — final. One-tap water buttons cut typing; the planned dinner shows what's left, so falling behind feels recoverable.")

![Low-fidelity Activity wireframe: a recovery card, weekday icons, a route chart and stat tiles.](./lofi-activity.webp "Activity — low fidelity") ![Final Activity screen: 22 hours until optimal readiness, a weekly strain report, an evening tempo run with route and stats.](./hifi-activity.webp "Activity — final. Instead of a bare percentage, it says when you'll be ready: “Tomorrow at 4:30 PM”.")

## Key design decisions

<div class="decision">
  <div><span class="label">Decision</span><h4>Every number comes with a next step</h4></div>
  <div><span class="label">Why</span><p>Interpretation was the biggest gap in the research. A recovery score of 88 means little; “your best training window is 17:30–19:00” is something you can act on.</p></div>
</div>

<div class="decision">
  <div><span class="label">Decision</span><h4>Make partial progress visible</h4></div>
  <div><span class="label">Why</span><p>All-or-nothing thinking made people quit. Progress bars, a meal timeline with visible gaps and a remaining calorie budget all show that the day is still recoverable.</p></div>
</div>

<div class="decision">
  <div><span class="label">Decision</span><h4>Reduce typing wherever possible</h4></div>
  <div><span class="label">Why</span><p>Manual entry was the top chore. Quick-add water buttons and Home shortcuts (log water, log meal, start workout) keep logging to a single tap.</p></div>
</div>

<div class="decision">
  <div><span class="label">Decision</span><h4>A dark UI with one signal colour</h4></div>
  <div><span class="label">Why</span><p>People check these screens first thing in the morning and mid-workout. A near-black base stays calm; a single lime accent marks progress and the primary action, so it's obvious where to look.</p></div>
</div>

<div class="note" data-kind="assumption">
  <span class="label">Assumption to test</span>
  <p>That a recommendation next to each number increases trust and follow-through. This comes from the interviews, but it hasn't been tested with the final screens yet.</p>
</div>

## Design system

I set up the foundations **before** the screens, so the three screens stayed consistent and new ones would be quick to add.

<div class="swatches">
  <div><i style="background:#0E141A"></i><span>Background<br><code>#0E141A</code></span></div>
  <div><i style="background:#1A2026"></i><span>Surface<br><code>#1A2026</code></span></div>
  <div><i style="background:#C3F400"></i><span>Signal lime<br><code>#C3F400</code></span></div>
  <div><i style="background:#EEEEEE"></i><span>Text<br><code>#EEEEEE</code></span></div>
</div>

- **Type scale:** 1.25 ratio (major third), from 8 px to 61 px
- **Spacing:** a doubling scale — 2, 4, 8, 16, 32, 64 px
- **Components:** metric, progress, macro card, meal card, meal thumbnail, hydration, quick log, section heading, navigation and nav item, button, badge, icon and avatar
- **Accessibility:** written guidelines for contrast, touch-target size and text size

My first palette explored warmer colours — orange, magenta and brown. The final design settled on a dark base with one accent.

## Evaluating the design

I haven't tested Tracto with users yet, and I don't want to present assumptions as findings. Here is what I did instead.

**A review against my research.** I checked the mockups against every pain point I found. Strengths: one view of fitness, nutrition and recovery; clear hierarchy; recovery advice with a specific “unlock time”. Gaps: some screens still show raw numbers without interpretation, and the design doesn't yet show what happens when the watch fails to sync.

<div class="note" data-kind="planned">
  <span class="label">Planned — not yet run</span>
  <p>Moderated, task-based sessions with 8 participants across ages, fitness levels and wearable use, thinking aloud · A heuristic evaluation by three evaluators against Nielsen's 10 heuristics · The System Usability Scale after each session · Fictional data throughout, and no questions about anyone's medical history.</p>
</div>

## Reflection

**Design for missing data, not just perfect data.** Real tracking is patchy — a flat watch, a skipped meal. The next version needs clear states for “no data”, “estimated” and “out of sync”, because that's exactly when people lose trust.

**People don't need more charts.** The interviews made it clear that the value lies in explaining what the numbers mean, not in showing more of them. That idea shaped every screen.

**Next:** run the usability study, then redesign around whatever breaks.
