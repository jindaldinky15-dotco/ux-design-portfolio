---
title: Progress App
headline: School updates a parent can act on, not scroll past
summary: A parent–teacher progress app for primary schools in India. Parents get one clear monthly card about their child, in their own language, with a simple way to reply. Teachers with 40 children fill it in with a few taps.
cover: ../../assets/projects/progress-app/cover-case.webp
coverAlt: "Progress App case study cover: three phone screens on a teal panel showing a parent's monthly progress card, the weekly home check and a teacher rating a child, next to the project title and the details UX research and design, parents and teachers, mobile app."
tags:
  - EdTech
  - Mobile app
  - User research
  - Design system
type: Self-initiated
role: UX designer — interviews, synthesis, flows, UI and design system
timeline: Nov – Dec 2026
platform: Mobile app, with parent and teacher views
team: Solo
tools:
  - Figma
  - FigJam
  - Google Sheets
statusNote: Concept and prototype. Not tested with users yet; usability sessions with parents and teachers are next.
tldr:
  problem: Parents of young children hear about school through busy WhatsApp groups and one-way apps. They miss notices, can't reply easily, and some can't read the language.
  did: Interviewed parents, then designed three rounds that turned three separate features into one parent–teacher loop on a fixed monthly rhythm.
  outcome: Five core screens for parents and teachers, built on a v1 design system made for slow and multilingual reading.
order: 0
draft: false
sections:
  - heading: The problem
    text: |-
      **Parents get more school messages than ever, and still miss what matters.**

      In many Indian primary schools, a parent hears about school through a class WhatsApp group, a school app and a monthly parent–teacher meeting. None of them answers the simple question every parent has: *how is my child doing, and what can I do about it?*

      Teachers are stretched too. A class teacher may have **40 children**, and anything that adds work for them won't get filled in, so parents end up with nothing.
    cards:
      - title: Too many messages
        text: Several subject teachers post at once. An assessment posted a week ago is buried under today's homework.
      - title: Only one way
        text: Teachers post and parents follow. A call back can take a while, and texting a teacher can feel rude.
      - title: Not in my language
        text: Updates come in English. Parents who read Hindi or Tamil more easily ask other parents what a message means.

  - heading: Research
    text: |-
      **I asked parents to show me their last school message.**

      I ran 30-minute semi-structured interviews with parents of children in classes 1 to 5. A short screener kept only parents who had sent or received a progress message in the past month. The core of each session was recent stories: parents scrolled through their own WhatsApp and school app while we talked, so I saw real messages instead of opinions about them.

      *Interview flow: screener → warm-up (who tracks school at home) → recent stories → frustrations and workarounds → wrap-up.*
    cards:
      - title: Parent A · child in class 4
        text: Uses a WhatsApp group and a school app with daily notes. Missed an assessment posted a week earlier and had to rush it. Asks other parents when a message is unclear.
      - title: Parent B · child in class 2
        text: Uses WhatsApp, phone calls and a monthly in-person meeting. Missed a day-off notice shared only on WhatsApp. Finds language the hardest part, and gets reminders late at night.
    note:
      kind: research
      title: About the sample
      text: Two parent interviews so far, both with the parent who tracks school at home. Names are withheld to protect participants and their children.

  - heading: What I learned
    text: '**The problem isn''t too little information. It''s no summary and no way to reply.**'
    quotes:
      - quote: We have one way of communication. They just post and we do it. We need something responsive.
        by: Parent A, child in class 4
    cards:
      - title: A stream is not a status
        text: Parents scroll a feed of tasks but never get a picture of how their child is doing. Both had missed something important.
      - title: Parents want to answer, not just read
        text: The only ways to reply are a call that may not be returned, or a text that feels too informal for a teacher.
      - title: Language is a barrier, not a setting
        text: Parents more at ease in Hindi or Tamil depend on other parents to explain messages and meetings.
      - title: Timing matters as much as content
        text: Messages land late at night or with no warning. Nobody knows when the next update will come.

  - heading: Defining the direction
    text: |-
      **Design for two people with very little time.** Every screen had to work for a parent who may read slowly or in a second language, and for a teacher rating 40 children.

      > How might we give every parent a clear picture of their child's progress, and a way to respond, without adding work for teachers?

      Four principles came straight out of the interviews and guided every screen:
    cards:
      - title: Readable first
        text: Body text never goes below 15px; anything a parent must understand uses 17px.
      - title: Never colour alone
        text: Every status is an icon, a word and a colour, so it reads without colour vision or strong reading skills.
      - title: Big, calm targets
        text: Everything tappable is 44 to 48px tall, with space between choices.
      - title: The parent's language
        text: One type family covers Latin and Devanagari, so Hindi sits beside English without looking pasted in.

  - heading: Three rounds of design
    text: |-
      **From three features, to one loop, to one rhythm.** Each round started by asking what the previous one left a parent unable to do.

      **v1 — three features.** A monthly progress card, a weekly home check and a teacher rating screen. Clear, but each screen stood alone: a parent could see “Needs help” in maths and had nowhere to go next.
    images:
      - image: ../../assets/projects/progress-app/v1.webp
        alt: "Version 1: three separate screens. A parent's November progress card with subject ratings, a weekly home check with three questions, and a teacher rating screen."
        caption: "**v1 — three separate features.** Each screen worked, but they didn't talk to each other."
      - image: ../../assets/projects/progress-app/v2.webp
        alt: "Version 2: a four-step loop diagram above four screens: the progress card with change since October, a meet-a-teacher sheet, the home check with the teacher's task, and the teacher's rating screen showing what the parent shared from home."
        caption: "**v2 — one parent–teacher loop.** The home check feeds the rating, and the rating suggests who to meet."
    imageLayout: full
    textAfter: |-
      **v2 — one loop.** I connected the screens. Ratings show the change since last month. The teacher's home task comes back to the parent as “Did you try it?”, and the teacher sees those answers before rating. A Needs-help subject suggests the right teacher to meet.

      **v3 — one rhythm.** Dates and deadlines on every screen, a softer “Needs attention” tag, and a new teacher screen that turns a meeting into one activity in the parent's next home check. This closes the loop.

  - heading: The parent–teacher loop
    text: '**Four steps on one shared calendar.** A fixed rhythm answers “when will I hear?” before anyone asks, and keeps messages out of late evenings.'
    cards:
      - title: Parent shares
        text: A one-minute weekly home check, with “Did you try it?” for each task.
      - title: Teacher reviews and rates
        text: Sees “From home this month” beside last month's ratings, then adds new ratings, a short note and next month's home task.
      - title: Parent acts
        text: Sees the change since last month, and meets the right teacher.
      - title: Teacher follows up
        text: Records what was agreed and sends one activity home, which arrives as a “New” task back in step one.
    stats:
      - number: Sundays
        label: Home check due
      - number: 30th
        label: Teacher cards due
      - number: 1st
        label: Parents get their card
      - number: Fridays
        label: Teacher meetings, 2–3 pm

  - heading: Key design decisions
    text: For each decision, I've noted what I chose and what I said no to.
    decisions:
      - decision: A monthly card, not another feed
        why: "Both parents missed things because updates arrived as a stream. One card — a one-line summary, a rating per subject, the teacher's note and one thing to do at home — can't be buried. **Rejected:** a chat or timeline. Familiar from WhatsApp, but it would recreate the flood."
        image: ../../assets/projects/progress-app/progress-card.webp
        alt: "Parent progress card: a summary that Aarav is better than October in 2 skills and maths needs attention, ratings per subject, a teacher's note, a home task, and buttons to meet a teacher or mark as read."
      - decision: Three words instead of marks
        why: "Good, Improving or Needs help, each with its own icon, word and colour, plus whether it went up or down. Parents asked “is my child OK?”, not “what was the score?”, and three options let a teacher rate a whole class in one sitting. **Rejected:** marks or percentages, which are slower to rate and harder to read in a second language."
        image: ../../assets/projects/progress-app/teacher-rate.webp
        alt: "Teacher rating screen for Class 2B, 12 of 40 rated, with what the parent shared from home, a three-option rating per subject, tap-to-add notes and next week's home task."
      - decision: Replies with structure, not open chat
        why: "Parents reply with “I've read this”, a one-minute home check, or “Meet a teacher” with real free slots, and the teacher for a Needs-help subject is suggested first. In v2 that tag was red and read as a warning about the teacher, so in v3 it's teal. **Rejected:** free messaging, which brings back late-night messages and pressure to reply."
        image: ../../assets/projects/progress-app/meet-teacher.webp
        alt: "Meet a teacher sheet: the maths teacher is suggested and tagged needs attention, with options to meet at school or by phone, free time slots and an optional note."
      - decision: Listen, and switch language, on every screen
        why: "A Listen button reads each screen aloud, and the language switch sits at the top of every parent screen. Language was the most annoying part of keeping up for one parent, and listening helps anyone who reads slowly. **Rejected:** translation hidden in settings, where the parents who need it most may never find it."
        image: ../../assets/projects/progress-app/home-check.webp
        alt: "Weekly home check with a due date, the teacher's task with Did you try it options, a new task from the maths meeting, what the child practised, how practice went and an optional note."
      - decision: A meeting ends with one thing to do
        why: "After meeting a parent, the teacher picks one activity and how long it runs. It arrives in the parent's next home check, and the teacher sees whether they tried it. This is the step that turns three features into a loop. **Rejected:** free-text meeting minutes; a parent can't act on a paragraph."
        image: ../../assets/projects/progress-app/teacher-after-meeting.webp
        alt: "Teacher meeting notes: the parent's question about mixing up 6 and 9, what was agreed, a choice of activities to add to the home check and a duration."
    note:
      kind: assumption
      title: Assumption to test
      text: That three ratings give parents enough detail. Some may want to know *why* a subject needs help, which could need a short reason per rating.

  - heading: Design system
    text: |-
      **Calm colour, generous type.** I built the foundations before the screens so the parent and teacher views feel like one product. Deep teal is the brand: calm and trustworthy. Marigold is a small warm accent and is never used for a status. Status colours differ in lightness as well as hue, and always come with an icon and a word.
    colors:
      - name: Brand teal
        hex: "#0F766E"
      - name: Marigold accent
        hex: "#FBBF24"
      - name: Good
        hex: "#166534"
      - name: Improving
        hex: "#92400E"
      - name: Needs help
        hex: "#991B1B"
    cards:
      - title: Type
        text: Mukta for everything, covering Latin and Devanagari. Body large is 17/26; nothing important is smaller than 15px.
      - title: Spacing
        text: 4px base. 16 inside cards, 24 between sections, 8 between related items.
      - title: Shape
        text: Radius 8, 12 and 16. Chips and badges are fully rounded so the app feels friendly.
      - title: Icons
        text: Outline icons on a 24px grid with a 2px stroke, recoloured through one variable.

  - heading: Reflection
    cards:
      - title: Screens aren't the product; the loop is
        text: v1 looked finished. Only when I asked “what does the parent do next?” did I see that each screen was a dead end.
      - title: A colour can say the wrong thing
        text: Red on a suggested teacher read as a warning about the teacher. I now check words and colours together.
      - title: The second user decides if it works
        text: If rating 40 children feels slow, teachers skip it and parents get nothing. I designed the teacher screen as carefully as the parent's.
      - title: Two interviews is a start, not proof
        text: The patterns were strong, but I only spoke to parents. The teacher side rests on assumptions I still need to check.

  - heading: What's next
    text: Moderated sessions with the prototype — parents reading the card in English and in Hindi, and teachers rating a full class. These are the signals I'd use to judge whether it works.
    cards:
      - title: Understands the card
        text: A parent can say how their child is doing, and what to do at home, after one read.
      - title: Fast for teachers
        text: Time to rate one child, and a class of 40, compared with how they report today.
      - title: The loop gets used
        text: Share of home checks sent by Sunday, and of Needs-help subjects that lead to a meeting.
      - title: Fewer missed items
        text: How many notices or assessments a parent misses in a month, before and after.
---
