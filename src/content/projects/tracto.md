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
  - heading: The brief
    text: Design a tracker that does more than count. Each screen should answer one question — **how am I doing, and what should I do next?**
    cards:
      - title: Too many numbers
        text: Steps, heart rate, sleep and calories, with little explanation.
      - title: No next step
        text: A score of 88 means nothing until it suggests an action.
      - title: Logging is a chore
        text: Typing every meal is where most people give up.

  - heading: The final screens
    text: Three screens, one job each.
    imageLayout: showcase
    images:
      - image: ../../assets/projects/tracto/hifi-nutrition.webp
        alt: "Nutrition screen: 1,840 of 2,400 kcal with 560 remaining, macro targets, hydration buttons and a meal timeline."
        caption: Nutrition
      - image: ../../assets/projects/tracto/hifi-home.webp
        alt: "Home screen: readiness score 88 out of 100, sleep and resting heart rate, quick actions and a daily summary."
        caption: Home
      - image: ../../assets/projects/tracto/hifi-activity.webp
        alt: "Activity screen: 22 hours until optimal readiness, a weekly strain report and an evening tempo run."
        caption: Activity

  - heading: Exploring ideas
    text: Eight quick sketches of the home screen, each a different answer to *“what should someone see first?”*
    images:
      - image: ../../assets/projects/tracto/crazy-8s.webp
        alt: "Eight quick wireframe sketches: big ring only, morning check-in, one-day timeline, coach chat, swipe-card stack, week-first calendar, build-your-own widgets, and today's one thing."
        caption: Crazy 8s. Three of these made it into the final design.
    imageLayout: full
    cards:
      - title: Home — one big ring
        text: One score answers “how am I today?”
      - title: Nutrition — a day timeline
        text: A missed log reads as a gap, not a failed day.
      - title: Activity — week first
        text: The week at a glance, today's workout below.

  - heading: Sketch to screen
    text: Greyscale first to fix the hierarchy, then colour only where it means something.
    imageLayout: side-by-side
    images:
      - image: ../../assets/projects/tracto/lofi-home.webp
        alt: "Low-fidelity Home wireframe: a large ring, two small metrics, three quick actions and summary tiles."
        caption: Home — wireframe
      - image: ../../assets/projects/tracto/hifi-home.webp
        alt: "Final Home screen with a readiness score of 88 and a recommended training window."
        caption: Home — final
      - image: ../../assets/projects/tracto/lofi-nutrition.webp
        alt: "Low-fidelity Nutrition wireframe: a ring, three target tiles, a hydration bar and a meal list."
        caption: Nutrition — wireframe
      - image: ../../assets/projects/tracto/hifi-nutrition.webp
        alt: "Final Nutrition screen with calories remaining, macros, hydration buttons and a meal timeline."
        caption: Nutrition — final
      - image: ../../assets/projects/tracto/lofi-activity.webp
        alt: "Low-fidelity Activity wireframe: a recovery card, weekday icons, a route chart and stat tiles."
        caption: Activity — wireframe
      - image: ../../assets/projects/tracto/hifi-activity.webp
        alt: "Final Activity screen with readiness time, weekly strain and an evening run."
        caption: Activity — final

  - heading: Key design decisions
    decisions:
      - decision: Every number comes with a next step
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

  - heading: What's next
    cards:
      - title: Test it
        text: Task-based sessions with a small group of people who track their health.
      - title: Design for missing data
        text: Clear states for “no data”, “estimated” and “out of sync”.
      - title: Fix what breaks
        text: Redesign around whatever the sessions show.
---
