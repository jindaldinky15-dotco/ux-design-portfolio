---
title: CarePlus
headline: Finding the right doctor fast, including in an emergency
summary: A healthcare app for people in Indian cities. Patients describe a concern in their own words, see which doctors people they know have visited, and can ask for priority help in three steps when it's urgent.
cover: ../../assets/projects/care-plus/cover-case.webp
coverAlt: "CarePlus case study cover: a doctor holding a stethoscope behind a phone showing the CarePlus home screen, with a location, search bar, specialist icons and a recommended dentist."
tags:
  - Healthcare
  - Mobile app
  - User research
  - Usability testing
type: Self-initiated
role: UX designer. Research, synthesis, flows, wireframes, UI, prototype and usability testing
timeline: 8 weeks · 2026
platform: Mobile app
team: Solo
tools:
  - Figma
  - FigJam
  - Figma Make
  - Google Forms
  - Google Sheets
statusNote: Tested with 3 people across 2 task scenarios. The interactive prototype is live.
tldr:
  problem: People in cities rely on friends and family to find a doctor, and in an emergency they often don't know which doctor is available right now.
  did: Ran 8 interviews and a survey, compared 4 healthcare apps, designed 3 core flows, built a working prototype and tested it with 3 people.
  outcome: All 3 participants completed both tasks. Testing showed the Emergency button was hard to find, which shaped the next round of changes.
order: 0
draft: false
sections:
  - heading: The problem
    text: |-
      **Finding the right doctor is harder than booking one.** People in Indian cities can book an appointment in a few taps, but choosing *which* doctor still means calling relatives, asking neighbours and searching Google. One person I spoke to took one to two days to decide. Another saw two or three doctors before settling on one.

      **Emergencies make it worse.** When someone is unwell right now, the usual appointment flow doesn't help. Families don't know which doctor is available, so they call hospitals, dig out old prescriptions for phone numbers, or send someone in person to check.
    cards:
      - title: Emergency access
        text: In an emergency, unclear doctor availability makes it hard to get help in time. People need immediate help, not more categories to browse.
      - title: Trust in doctors
        text: People doubt online star ratings, so they ask friends and family instead. Reviews alone don't build trust.
      - title: Finding the right specialist
        text: Matching a specialist's location, clinic hours and free slots to your needs takes real effort.

  - heading: How I worked
    text: Eight weeks in five phases, from listening to patients to testing a working prototype.
    cards:
      - title: "Weeks 1–2 · Research"
        text: Interviews with patients and families, a survey, and a short research deck.
      - title: "Week 3 · Define"
        text: Affinity mapping, the Double Diamond, a competitor review and personas.
      - title: "Week 4 · Ideate"
        text: Mind mapping and Crazy 8s to explore solutions.
      - title: "Weeks 5–6 · Flows and design"
        text: Task flows, low-fidelity wireframes, then high-fidelity screens.
      - title: "Weeks 7–8 · Test"
        text: A working prototype in Figma Make and usability sessions with 3 people.

  - heading: What other apps do
    text: I compared Practo, Tata 1mg, Apollo 24/7 and MediBuddy on five things that matter to patients. None of them puts emergencies within easy reach, and none uses recommendations from people you know.
    images:
      - image: ../../assets/projects/care-plus/competitor-matrix.webp
        alt: "Competitor matrix comparing CarePlus with Practo, Tata 1mg, Apollo 24/7 and MediBuddy on live queue status, a 3-step emergency SOS, peer recommendations, upfront fees and natural-language symptom search. The competitors show static slot estimates, emergency buried in menus or missing, anonymous reviews, booking surcharges and rigid dropdown menus."
        caption: Where existing apps fall short, and where CarePlus could be different.
    imageLayout: full
    cards:
      - title: Building trust in doctors
        text: A 4.9-star rating gets ignored if people suspect fake reviews. Show which of your contacts have visited the doctor instead.
      - title: Faster emergency access
        text: Existing apps take 4 to 6 levels of navigation to reach help. CarePlus puts emergency help one tap from anywhere.
      - title: Simpler discovery
        text: Let people describe the problem in their own words, then refine with filters.

  - heading: Research
    text: |-
      I ran **8 semi-structured interviews** with patients and their family members, and a short survey about how people find doctors and where a visit loses time.
    stats:
      - number: "8"
        label: Interviews with patients and families
      - number: "19"
        label: Survey responses
      - number: "47%"
        label: Find doctors through family and friends
      - number: "68%"
        label: Say long waits frustrate them most
    images:
      - image: ../../assets/projects/care-plus/survey.webp
        alt: "Survey results. How people find doctors: family or friends 47.4%, nearby clinic 26.3%, always the same doctor 15.8%, Google 5.3%, healthcare apps 5.3%. Most time lost: finding the right doctor 36.8%, waiting at the clinic 31.6%. Biggest frustration: long waiting time 68.4%. Would use one app for doctors, appointments, labs and medical stores: 57.9% definitely, 26.3% probably."
        caption: Only 5% of people use a healthcare app to find a doctor. Most ask people they know.
    imageLayout: full
    quotes:
      - quote: People call the hospital, use old prescriptions for phone numbers, or even send family members to check whether the doctor is there.
        by: Meenakshi, 49, homemaker
      - quote: Some doctors don't accept reports from other hospitals or labs, forcing patients to repeat tests.
        by: Mansi, 27, software developer

  - heading: What I learned
    cards:
      - title: People trust people, not ratings
        text: Family, friends and previous doctors decide the choice. Once people find a doctor they trust, they keep going back.
      - title: Availability is the real unknown
        text: Even after booking, the doctor is sometimes not there. In an emergency, nobody knows who is free.
      - title: Waiting is the biggest pain
        text: Patients with appointments still arrive early and wait. One waited from 10 AM to 4 PM before learning they could have booked.
      - title: Care continues after the visit
        text: People also juggle tests, medicines, follow-ups and insurance, and forget reminders when work gets busy.

  - heading: Who I designed for
    text: |-
      Two groups came out of the research, about equal in size:

      - **Working professionals and caregivers (29–48).** They manage care for themselves and their families, and need nearby, trusted doctors without the wait.
      - **Older adults (49–65+).** They manage ongoing cardiac, orthopaedic or diabetic conditions, and need readable screens, easy rebooking and quick access to emergency help.

      I built a persona, **Ranveer**, a 35-year-old software engineer in Jaipur. He sees a doctor about once every three months, only when something feels wrong. He trusts recommendations from friends and colleagues more than anonymous ratings, and hates waiting rooms that eat into his workday.

  - heading: Defining the problem
    text: |-
      I grouped 28 observations from the interviews on an affinity board using the Double Diamond method, and narrowed them to two problem statements:

      > **1. Emergency access.** In an urgent situation a normal appointment isn't the right choice. Families don't have a reliable way to reach help immediately.

      > **2. Repeated tests.** Doctors often ask for fresh tests instead of accepting earlier reports, which makes care slower and more expensive.

      I focused the design on the first, and on the trust and discovery problems that lead to it.

      **How might we** make getting help fast in an emergency, and make choosing a doctor feel safe without asking around for days?

  - heading: Ideas and flows
    text: |-
      I mind-mapped ideas and ran a Crazy 8s round, exploring 14 concepts. They included a Slack-style status showing whether a doctor is in consultation, an in-app panic bell, a live map of the nearest on-call doctor, and AI routing from symptoms to a specialist.

      I kept the ideas that answered the research most directly, and turned them into **three core flows**:
    cards:
      - title: Find a doctor in your own words
        text: Describe a concern → review suggested doctors → compare by recommendations and price → book.
      - title: Choose a doctor you can trust
        text: Pick a category → browse doctors → see which of your contacts visited them → book.
      - title: Get emergency help
        text: Open Emergency → share essential details → get priority help from available doctors.

  - heading: Wireframes
    text: I sketched 23 low-fidelity wireframes to test layout and navigation before any visual design.
    images:
      - image: ../../assets/projects/care-plus/wireframes.webp
        alt: "Four low-fidelity wireframes: a doctor list showing how many of your contacts visited a doctor, a natural-language search box with filters, an emergency request form with name, age, gender and symptoms, and a payment screen with insurance and government benefit options."
        caption: Trust signals, natural-language search, the emergency request and payment with insurance and government benefits.
    imageLayout: full

  - heading: The final design
    text: The home screen offers two ways in. Browse by specialty, or describe how you feel. **Emergency sits in the bottom navigation, always one tap away.**
    images:
      - image: ../../assets/projects/care-plus/home.webp
        alt: "CarePlus home screen with location, a search box that says 'Search or describe how you feel', service tiles, specialist categories and a recommended dentist card with distance and a ₹500 fee. Side notes explain browse by specialty, search in your own words, emergency in the bottom navigation and upfront pricing."
        caption: The consultation fee is shown before booking, so there are no surprises at checkout.
    imageLayout: full

  - heading: "Flow 1: Find care in your own words"
    text: People don't always know which specialist they need. Instead of choosing from categories, they can type something like *“I need an ENT doctor near me, under ₹800, available today”* and then refine the results with filters.
    images:
      - image: ../../assets/projects/care-plus/flow-discovery.webp
        alt: "Three screens: the home search box, a typed request with an Ask AI button, and AI recommendations showing three ENT doctors with filters for specialty, price and distance."
        caption: Start with a concern, add preferences in one sentence, then review and refine.
    imageLayout: full

  - heading: "Flow 2: Emergency help in three steps"
    text: |-
      Open **Emergency** from the bottom bar, share the essentials (name, age, what happened, clinic or online), and submit. The doctor's team reviews the request and marks it as a priority. The patient then sees doctors who can help now.
    images:
      - image: ../../assets/projects/care-plus/flow-sos.webp
        alt: "Four screens: Emergency selected in the bottom navigation, a short emergency form, a 'Finding the best specialist for you' screen with an estimated wait under two minutes, and a 'Priority request active' banner above available emergency doctors."
        caption: The form takes about 15 seconds to fill in.
      - image: ../../assets/projects/care-plus/flow-sos-booking.webp
        alt: "Appointment booking screen with dates, time slots and an 'Emergency slots' section with a 'Need immediate attention' toggle."
        caption: "**A second way in.** People who start a normal booking can switch on “Need immediate attention” to ask for an emergency slot."
    imageLayout: full

  - heading: "Flow 3: Trust through people you know"
    text: Alongside Google reviews, each doctor card shows how many patients the doctor has treated. If you sync your contacts, it also shows how many people you know have visited, bringing word of mouth into the app.
    images:
      - image: ../../assets/projects/care-plus/flow-trust.webp
        alt: "Doctor list with a card showing 'Treated 1261 patients' and '3+ friends visited this doctor'."
        caption: “3+ friends visited this doctor” replaces a star rating people don't fully trust.
    imageLayout: full

  - heading: Usability testing
    text: |-
      I built a working prototype in Figma Make and ran task-based sessions with **3 participants** (a businessman, a homemaker and a chartered accountant), using moderated and unmoderated sessions and direct observation.

      I tested **2 scenarios**, getting emergency help and finding a doctor with AI search, to answer four questions. How easily can people find services? What goes wrong while booking? Is the emergency function intuitive? Does the app build trust in doctors?

      [Try the live prototype](https://sting-quartz-27113628.figma.site)
    stats:
      - number: "3/3"
        label: Participants completed both tasks
      - number: "2"
        label: Task scenarios
      - number: "1"
        label: Critical issue found
    cards:
      - title: What worked
        text: Everyone finished both tasks. Participants liked the simple layout, and said the design made them trust the doctors shown.
      - title: The critical issue
        text: People's eyes went to the categories first, and they struggled to find the Emergency button.
      - title: The hard question
        text: "One participant asked: in an emergency, why would I use an app instead of Google? The value of the emergency flow has to be obvious."
      - title: A button in the wrong place
        text: A “download prescription” action before the consultation confused people.
    note:
      kind: research
      title: Small sample
      text: Three participants is enough to find big problems, not to prove the design works. The next round needs more people, including older adults.

  - heading: What I changed
    cards:
      - title: Made AI search easier to discover
        text: Replaced the plain placeholder with example chips like “Migraine since morning”, to show people they can type in their own words.
      - title: Moved prescriptions to after the visit
        text: Took “download prescription” out of booking and put it in the summary after the consultation, where people expect it.
      - title: Emergency still needs work
        text: The Emergency button needs to stand out more from the categories. That's the first thing I'd test in the next round.

  - heading: Reflection
    cards:
      - title: The trust problem was bigger than I expected
        text: I started out thinking people chose doctors by rating and photos. Research showed they wanted proof from people they know, which changed the whole doctor card.
      - title: Being visible isn't the same as being seen
        text: I put Emergency in the bottom bar because it's always within reach. Testing showed that placement alone wasn't enough when the categories pulled attention first.
      - title: Testing beats assumptions
        text: The prescription button felt harmless to me. Watching participants hesitate over it made the fix obvious.
      - title: Next time, test earlier and with more people
        text: I'd put the wireframes in front of people before building the prototype, and include older adults, who need the emergency flow most.

  - heading: What's next
    cards:
      - title: Make Emergency stand out
        text: Try a stronger visual treatment and test whether people find it first time.
      - title: Live queue status
        text: Show the current token number and expected delay, with a reminder when two patients are left.
      - title: Test with older adults
        text: Check readability, voice search and rebooking with people aged 50 and over.
---
