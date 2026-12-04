---
title: Tracto
headline: Health data that tells you what to do next
summary: A mobile app for recording health metrics such as fitness activity, recovery, heart rate and nutrition, and turning each number into a clear next step.
cover: ../../assets/projects/tracto/cover-case.webp
coverAlt: "Tracto Healthcare case study cover: a hand holding a phone showing the Tracto home screen with a readiness score of 88, next to the project title and the details UI/UX design, 7 days, mobile app."
tags:
  - Health & fitness
  - Mobile app
  - Data visualisation
  - Design system
type: Self-initiated
context: IIT Roorkee UI/UX programme
role: UI/UX designer — concepts, wireframes, UI and design system
timeline: Nov 2026 · 7 days
platform: Mobile app, paired with a smartwatch
team: Solo
tools:
  - Figma
  - FigJam
statusNote: Not tested with users yet. A usability study is the next step.
tldr:
  problem: Fitness apps collect plenty of numbers but rarely say what they mean or what to do with them.
  did: Eight quick concepts, three core screens and a small design system, in seven days.
  outcome: High-fidelity Home, Nutrition and Activity screens where each key number comes with a next step.
order: 1
draft: false
sections:
  - heading: The problem
    text: Fitness apps and smartwatches are good at collecting numbers — steps, heart rate, sleep, calories. They are much less good at saying what those numbers mean. I set out to design a tracker where each screen answers one question — **how am I doing, and what should I do next?**
    cards:
      - title: Too many numbers
        text: Steps, heart rate, sleep and calories, with little explanation.
      - title: No next step
        text: A score of 88 means nothing until it suggests an action.
      - title: Logging is a chore
        text: Typing every meal is where most people give up.

  - heading: Exploring ideas
    text: Eight quick sketches of the home screen, each a different answer to *“what should someone see first?”*
    images:
      - image: ../../assets/projects/tracto/crazy-8s.webp
        alt: "Eight quick wireframe sketches: big ring only, morning check-in, one-day timeline, coach chat, swipe-card stack, week-first calendar, build-your-own widgets, and today's one thing."
        caption: Crazy 8s. Rather than pick one winner, I gave each screen the sketch that suited its job.
    imageLayout: full
    cards:
      - title: Home — one big ring
        text: One score answers “how am I today?”
      - title: Nutrition — a day timeline
        text: A missed log reads as a gap, not a failed day.
      - title: Activity — week first
        text: The week at a glance, today's workout below.

  - heading: From wireframe to final design
    text: Greyscale first to fix the hierarchy, then colour only where it means something.
    imageLayout: side-by-side
    images:
      - image: ../../assets/projects/tracto/lofi-home.webp
        alt: "Low-fidelity Home wireframe: a large ring, two small metrics, three quick actions and summary tiles."
        caption: Home — wireframe
      - image: ../../assets/projects/tracto/hifi-home.webp
        alt: "Final Home screen with a readiness score of 88 and a recommended training window."
        caption: "**Home — final.** The readiness score sits at the top, with sleep, resting heart rate and quick actions below it."
      - image: ../../assets/projects/tracto/lofi-nutrition.webp
        alt: "Low-fidelity Nutrition wireframe: a ring, three target tiles, a hydration bar and a meal list."
        caption: Nutrition — wireframe
      - image: ../../assets/projects/tracto/hifi-nutrition.webp
        alt: "Final Nutrition screen with calories remaining, macros, hydration buttons and a meal timeline."
        caption: "**Nutrition — final.** Calories left for the day, macro targets, one-tap water buttons and a meal timeline."
      - image: ../../assets/projects/tracto/lofi-activity.webp
        alt: "Low-fidelity Activity wireframe: a recovery card, weekday icons, a route chart and stat tiles."
        caption: Activity — wireframe
      - image: ../../assets/projects/tracto/hifi-activity.webp
        alt: "Final Activity screen with readiness time, weekly strain and an evening run."
        caption: "**Activity — final.** Time until you're ready to train again, the week's strain, then today's run."

  - heading: Key design decisions
    decisions:
      - decision: A suggestion beside every score
        why: A readiness score of 88 becomes “your best training window is 17:30–19:00”.
        image: ../../assets/projects/tracto/hifi-home.webp
        alt: Home screen with the readiness score and a recommended training window.
      - decision: Partial progress stays visible
        why: A meal timeline with gaps and a remaining calorie budget show the day can still be recovered.
        image: ../../assets/projects/tracto/hifi-nutrition.webp
        alt: Nutrition screen with calories remaining and a meal timeline.
      - decision: Readiness as a time, not a percentage
        why: “Ready tomorrow at 4:30 PM” is easier to plan around than a bare number.
        image: ../../assets/projects/tracto/hifi-activity.webp
        alt: Activity screen showing 22 hours until optimal readiness.
    note:
      kind: assumption
      title: Assumption to test
      text: That a suggestion next to each number helps people act on it. Not tested yet.

  - heading: Design system
    text: Foundations first, so the three screens stay consistent and new ones are quick to add.
    colors:
      - name: Background
        hex: "#0E141A"
      - name: Surface
        hex: "#1A2026"
      - name: Signal lime
        hex: "#C3F400"
      - name: Text
        hex: "#EEEEEE"
    cards:
      - title: Type scale
        text: 1.25 ratio, 8 px to 61 px.
      - title: Spacing
        text: 2, 4, 8, 16, 32, 64 px.
      - title: Components
        text: Metric, progress, meal card, quick log, navigation, button, badge.
      - title: Accessibility
        text: Rules for contrast, touch targets and text size.

  - heading: Reflection
    cards:
      - title: A number alone doesn't help anyone
        text: I expected the hard part to be fitting all the data on screen. The real problem was that a score like 88 means nothing on its own. Once I added a plain suggestion next to it, the screen finally made sense.
      - title: Choosing what not to show
        text: A health app could show dozens of metrics. With only seven days, I had to decide what each screen was for. Home answers “how am I today?” and everything else moved down or onto another screen.
      - title: Show the wireframes to people earlier
        text: I moved from sketches to final screens quickly. Next time I'd put the greyscale wireframes in front of two or three people before adding colour, because changes are cheapest at that stage.
      - title: Design for bad days, not perfect ones
        text: Real tracking is messy — a forgotten meal, a watch that didn't sync. A good design should still help on those days, and that's what I want to build into the next version and my next project.

  - heading: What's next
    cards:
      - title: Test it
        text: Task-based sessions with a small group of people who track their health.
      - title: Design for missing data
        text: Clear states for “no data”, “estimated” and “out of sync”.
      - title: Fix what breaks
        text: Redesign around whatever the sessions show.
---
