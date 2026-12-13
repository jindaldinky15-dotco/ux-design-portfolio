---
title: Progress App
headline: School updates a parent can act on, not scroll past
summary: A progress app for primary schools in India. Parents get one monthly card about their child, in their own language, and a simple way to reply. Teachers fill it in with a few taps.
cover: ../../assets/projects/progress-app/cover-case.webp
coverAlt: "Progress App case study cover: three phones showing the weekly home check, a parent's progress card and a teacher rating a child."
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
tldr:
  problem: Parents hear about school through busy WhatsApp groups. They miss notices, can't easily reply, and some struggle with English.
  did: Interviewed parents, looked at four existing apps, and designed three rounds that joined three separate screens into one parent–teacher loop.
  outcome: Five screens for parents and teachers and a small design system, ready to test.
order: 0
draft: false
sections:
  - heading: A phone full of school messages
    text: |-
      In many Indian primary schools, a parent hears about school through a class WhatsApp group, sometimes a school app, and a meeting once a month.

      **There are plenty of messages, but no picture.** Homework, notices and reminders arrive from several teachers at once. Important things sink. And none of it answers what a parent actually wants to know: *how is my child doing, and how can I help at home?*

      Teachers are stretched too. A class teacher can have 40 children, so anything that adds work for them won't get used.

  - heading: Listening to parents
    text: I ran 30-minute interviews with parents of children in classes 1 to 5. Instead of asking for opinions, I asked them to scroll through their real school messages with me and talk about the last time they missed something.
    stats:
      - number: "2"
        label: Parents interviewed
      - number: "30 min"
        label: Per interview
      - number: "3"
        label: Languages between them
      - number: "2"
        label: Important notices missed
    quotes:
      - quote: We have one way of communication. They just post and we do it. We need something responsive.
        by: Parent of a class 4 child
    note:
      kind: research
      title: Small sample
      text: Two parents is a start, not proof. I haven't interviewed teachers yet, so the teacher side is based on assumptions I still need to check.

  - heading: What surprised me
    cards:
      - title: More messages made things worse
        text: One parent missed an assessment because it was posted a week earlier, under a pile of newer messages.
      - title: Parents want to reply, politely
        text: A call may not be returned, and texting a teacher can feel rude. There's no middle option.
      - title: Language came up before anything else
        text: One parent called it the most annoying part. Another asks other parents what messages mean.
      - title: Nobody knows when the next update is
        text: Reminders come late at night or not at all, so parents check all the time.

  - heading: Deciding what to build
    text: |-
      > **Problem statement.** Parents of young children get lots of school messages but no clear picture of how their child is doing, and no easy way to respond. Teachers have little time to give them one.

      
      **How might we…**

      - give a parent one clear picture of their child's progress each month?
      - let parents respond without turning teachers into a help desk?
      - make every update readable in the parent's own language?

  - heading: Who else is trying
    text: I looked at four popular parent–teacher apps. Most are built for **sending messages**. Few give parents a regular summary of progress, and only one puts translation at the centre.
    cards:
      - title: ClassDojo
        text: Class updates, photos and messaging. Good for daily moments, not a monthly picture.
      - title: Remind
        text: Fast announcements and messages. Still a feed.
      - title: ParentSquare
        text: School-wide notices and documents. Built for the school office.
      - title: TalkingPoints
        text: Translated messaging. Strong on language, but still chat.
    note:
      kind: research
      title: The gap
      text: A short, regular progress summary, in the parent's language, with a structured way to reply.

  - heading: First ideas
    text: |-
      I sketched two simple flows:

      - **Parent:** open the card → see what changed → do one thing at home → reply or book a meeting.
      - **Teacher:** see what happened at home → rate each subject in a tap → add a note → move to the next child.

      **What I left out on purpose:** open chat (late-night messages), marks and percentages (slow to rate, hard to read), and daily updates (more noise).

  - heading: The choices that shaped it
    decisions:
      - decision: A monthly card, not a feed
        why: "Both parents missed things because updates came as a stream. One card replaces the last, so nothing gets buried. **Trade-off:** less day-to-day detail."
        image: ../../assets/projects/progress-app/progress-card-phone.webp
        alt: Parent progress card.
      - decision: Three words, not marks
        why: "Good, Improving or Needs help, each with its own icon and colour. Easy to read and quick to rate. **Trade-off:** less precise than a score."
        image: ../../assets/projects/progress-app/teacher-rate-phone.webp
        alt: Teacher rating screen with three options per subject.
      - decision: Set replies, not open chat
        why: "“I've read this”, a one-minute home check, or book a meeting. **Trade-off:** parents can't ask anything they like, any time."
        image: ../../assets/projects/progress-app/meet-teacher-phone.webp
        alt: Meet a teacher sheet with the maths teacher suggested first.
      - decision: Listen and language on every screen
        why: "Language was the biggest pain, so it's never more than one tap away. **Trade-off:** every string needs translating."
        image: ../../assets/projects/progress-app/home-check-phone.webp
        alt: Weekly home check with a Listen button and language switch.
      - decision: Every meeting ends with one task
        why: "The teacher picks one activity and it appears in the parent's next home check. **Trade-off:** one more step for the teacher after a meeting."
        image: ../../assets/projects/progress-app/teacher-after-meeting-phone.webp
        alt: Teacher meeting notes with an activity to send home.

  - heading: Three rounds of review
    text: Each round started with one question — *what can't the parent do yet?*
    images:
      - image: ../../assets/projects/progress-app/v1-card-phone.webp
        alt: Version 1 progress card with ratings only and Book slot and Seen buttons.
        caption: "**v1.** Ratings only. A parent sees “Needs help” and has nowhere to go."
      - image: ../../assets/projects/progress-app/progress-card-phone.webp
        alt: Version 3 progress card with change since October, Meet a teacher and I've read this buttons.
        caption: "**v3.** Shows what changed, who to meet, and when the next card comes."
    imageLayout: side-by-side
    cards:
      - title: v2 · Change since last month
        text: Each subject now says if it went up, down or stayed the same.
      - title: v2 · Home check feeds the rating
        text: Teachers see what happened at home before they rate.
      - title: v2 · Meet the right teacher
        text: A Needs-help subject suggests that subject's teacher.
      - title: v3 · Dates everywhere
        text: Due dates on the home check, card dates for teachers and parents.
      - title: v3 · Softer tag
        text: The red “Suggested” tag looked like a warning about the teacher. Now it's teal.
      - title: v3 · After the meeting
        text: A new teacher screen sends one activity home, which closes the loop.
    textAfter: The result is one loop on a calendar everyone knows.

  - heading: How it all connects
    images:
      - image: ../../assets/projects/progress-app/loop.webp
        alt: "Four steps: parent shares a home check, teacher rates, parent acts on the card, teacher sends one activity home. Dates: Sunday, 30th, 1st, Friday 2–3 pm."
    imageLayout: full
    text: "**For example:** Aarav's card says maths needs help. His parent books Mr. Verma for Friday and writes “He mixes up 6 and 9.” After the meeting, Mr. Verma sends a 6-or-9 card game. It shows up in Sunday's home check, and his parent ticks “A little”."

  - heading: The final design
    text: Four screens. Pick one to see what each number on it does.
    screens:
      - title: Progress card
        image: ../../assets/projects/progress-app/progress-card-annotated.webp
        alt: Progress card with four numbered markers.
        notes:
          - "**Listen.** Reads the whole card aloud, for parents who find long text hard."
          - "**One-line summary first.** The answer to “how is my child doing?” before any detail."
          - "**Change since last month.** Shows direction, not just a score."
          - "**The teacher's note in plain words.** No grades or school jargon."
      - title: Home check
        image: ../../assets/projects/progress-app/home-check-annotated.webp
        alt: Weekly home check with four numbered markers.
        notes:
          - "**A clear due date.** Parents know when the teacher will look at it."
          - "**“Did you try it?”** A simple question, not a report to write."
          - "**The task from the meeting, marked New.** What was agreed shows up here on its own."
          - "**Tap, don't type.** Answering takes a few seconds."
      - title: Rate a child
        image: ../../assets/projects/progress-app/teacher-rate-annotated.webp
        alt: Teacher rating screen with four numbered markers.
        notes:
          - "**How many are done.** The teacher sees how much of the class is left."
          - "**When cards are due.** One date for the whole class."
          - "**What happened at home.** The parent's answer sits next to the rating."
          - "**One tap per subject.** Rating a class stays quick."
      - title: Meet a teacher
        image: ../../assets/projects/progress-app/meet-teacher-annotated.webp
        alt: Meet a teacher sheet with four numbered markers.
        notes:
          - "**The right teacher suggested.** Picked from the subject that needs attention."
          - "**At school or by phone.** For parents who can't take time off work."
          - "**Only real free slots.** No back-and-forth to find a time."
          - "**An optional note.** So the teacher can prepare before the meeting."

  - heading: The design system
    text: Built before the screens, so parent and teacher views feel like one app. Deep teal for calm, marigold for small highlights.
    colors:
      - name: Brand teal
        hex: "#0F766E"
      - name: Marigold
        hex: "#FBBF24"
      - name: Good
        hex: "#166534"
      - name: Improving
        hex: "#92400E"
      - name: Needs help
        hex: "#991B1B"
    cards:
      - title: Readable first
        text: Nothing a parent must understand is smaller than 15px.
      - title: Never colour alone
        text: Every status has an icon and a word too.
      - title: Big, calm targets
        text: Every button is 44–48px tall.
      - title: The parent's language
        text: Mukta covers English and Hindi in one type family.

  - heading: Checking the design
    text: I haven't tested this with parents or teachers yet. Before calling it done, these are the sessions I'd run.
    cards:
      - title: Parents, in two languages
        text: Can they say how their child is doing after one read, in English and in Hindi?
      - title: Teachers, a full class
        text: How long does it take to rate 40 children?
      - title: The whole loop
        text: Does a meeting turn into a task that a parent actually tries?

  - heading: What I'd measure
    cards:
      - title: Cards read
        text: Share of parents who tap “I've read this” within two days.
      - title: Home checks in
        text: Share sent by Sunday each week.
      - title: Needs help → meeting
        text: How often a Needs-help subject leads to a booked meeting.
      - title: Fewer missed notices
        text: Missed items per month, before and after.

  - heading: What I learned
    cards:
      - title: The loop is the product
        text: v1 looked finished, but every screen was a dead end. Asking “what does the parent do next?” is what joined them up.
      - title: Design for the busier user too
        text: If rating 40 children feels slow, teachers skip it and parents get nothing. The teacher screen mattered as much as the parent's.
      - title: Colour says things you didn't mean
        text: A red “Suggested” tag made the teacher look like the problem. I now check every colour against the words beside it.
      - title: Less detail can be more useful
        text: Three ratings felt too simple at first. They're what make the card quick to read and quick to fill in.
      - title: Real messages beat opinions
        text: Scrolling through parents' actual WhatsApp groups showed problems they'd never have listed when asked.
---
