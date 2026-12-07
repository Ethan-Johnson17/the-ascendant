# Changelog

## Unreleased — Phase 6
- Attributes show how close they are to rising (for example "2 of 3 points to 2") instead of
  "Untested" once you've proven a skill.
- The dashboard's "road ahead" now ticks off raising a skill and beating your first boss.
- Boss stories no longer borrow names of real or legendary figures.
- The Progression Advisor no longer suggests retaking a check that can't count yet; it tells you
  when checks count again.
- Removed leftover development notes from player screens.
- Quest banners now say "just completed".

## Unreleased — Phase 5 Part C3
- Talk with characters: a "Talk" button on each campaign. Every course has the Guide; Mesopotamia
  also has the Scribe of Uruk and the Merchant of Ur.
- Characters speak in character, only about ideas you've unlocked in the Codex, and can point you to
  your next lesson, your quests or the Codex. Talking never changes your progress.
- Each message uses 1 daily AI request. Your last 20 messages with each character are kept, and you
  can clear a conversation.

## Unreleased — Phase 5 Part C2
- Practical projects: one written task at the end of each topic, marked by the Examiner. Pass it
  for 75 XP (once). It counts as one of the two passes you need for Advanced; the other comes from
  an Advanced check.
- Projects open when every skill they cover is Proficient (after the Proficient boss).
- Mesopotamia has three: founding a village, a museum panel, and "help or hindrance?".
- Courses you made with AI get one project for the whole course, written by the AI once when you're
  ready for it (1 AI request).

## Unreleased — Phase 5 Part C1
- "Go deeper" for courses you made with AI: under each lesson, the game can write a harder check
  from the same lesson: Competent, then Proficient, then Advanced (written answers only).
- The button appears only when you can take the check; otherwise it says what to reach first.
  Each check uses 1 of your daily AI requests.
- Fixed two tests that broke once the real clock passed their fixed test time.

## Unreleased — Phase 5 Part B2
- Your race and class now matter in boss battles. Each gives one power, once per boss:
  - Human, Adaptable: swap the question for one on another skill.
  - Elf, Keen Insight: a wrong option is crossed out.
  - Dwarf, Stalwart: 4 Resolve instead of 3.
  - Halfling, Lucky: your first mistake costs nothing, and you get a new question on that skill.
  - Fighter, Second Wind: a correct answer after a mistake restores 1 Resolve.
  - Ranger, Scout Ahead: see the next round's skill and ideas.
  - Rogue, Gambit: skip a question and face it at the end.
  - Wizard, Arcane Recall: read the question's Codex entry.
  - Cleric, Sanctuary: your first mistake costs no Resolve.
- Character creation describes each power the same way.

## Unreleased — Phase 5 Part B1
- Boss battles: each course has a boss at Apprentice, Competent and Proficient. A boss opens when
  every skill it tests has reached its stage. Answer its questions with 3 Resolve; each mistake costs 1.
  Win for +200 XP; the next stage's checks open.
- Checks above Apprentice now need the boss below beaten first. Checks you have already passed stay open.
- Lose, and nothing you've earned is taken away: a recovery quest (no XP) shows which checks to pass
  again before you try once more. Boss mistakes go into the Weakness Bank.
- The Strategist (AI) writes each boss's story; if the AI isn't available, the game makes its own plan.
- A boss panel on the campaign page, and a battle page with a victory or defeat screen.

## Unreleased — Phase 5 Part A
- Quests: every course now has learning, mastery, boss-preparation, review and retention quests,
  built from its own lessons and checks. They complete on their own as you learn (+40 XP each, once).
  Work you'd already done counts.
- "Hear the Guide's story": the Game Master (AI) introduces a quest once; its choices take you to the
  next step.
- A Quests page for each campaign, and a quest panel on the campaign page.

## Unreleased — Phase 4 Milestone C part 3
- Behind the scenes, ready for quests and bosses (Phase 5): the Game Master (AI) narrates scenes
  using only the game's characters and choices, and the Strategist (AI) designs bosses from your
  course's own checked questions, with difficulty matched to your mastery. Nothing new on screen yet.

## Unreleased — Phase 4 Milestone C part 2
- "Start a new subject": describe any subject and goal, and the Course Builder (AI) plans a short
  4-lesson course from Wikipedia. Each lesson and its check are written when you reach it, and every
  section quotes the article word for word (checked automatically).
- AI-made lessons are labelled "AI-generated, not reviewed by a person". Health, law and money courses
  are marked "for learning, not personal advice". Harmful topics are refused.
- "Report a mistake" on AI-made lessons.
- Up to 3 AI subjects at a time; close one to start another (your XP stays).

## Unreleased — Phase 4 Milestone C part 1
- "Find further reading" on Codex entries: the Researcher (AI) suggests books, articles and museum
  pages, and the server checks each one against library catalogues or the live page. Only confirmed
  ones are shown, with how they were checked. One search per idea per week; it uses 1 of your 30
  daily AI requests.
- AI logs now record why a reply needed a second try (field names only).

## Unreleased — Phase 4 Milestone B
- Written questions: every knowledge check now asks one "explain in your own words" question, marked
  by the Examiner (AI) against a rubric. You see each point you earned, quoted from your answer.
- Two new Advanced checks for Mesopotamia (geography, agriculture), made of written questions. They
  are the only way to reach the Advanced stage.
- If the Examiner isn't sure how to mark an answer, that attempt doesn't count either way.
- "Next steps" on the dashboard: what to study next, from your own records. "Explain my plan" asks the
  Advisor (AI) to explain it.
- The 30-a-day AI allowance is now shared by the Tutor, the Examiner and the Advisor.

## Unreleased — Phase 4 Milestone A
- "Ask the Tutor" on every lesson: answers come only from the lesson and its checked sources, and
  any citation the AI makes up is removed and flagged.
- AI layer that works with Groq's free tier (or any compatible provider) and with labelled
  development fixtures when no AI is connected.
- AI usage log and limits: 30 Tutor questions per player per day, 5 per minute.

## Unreleased — Phase 3 Milestone B
- First real lessons: Ancient Mesopotamia geography and agriculture (4 lessons, 5 knowledge
  checks, 15 Codex entries), each fact tied to a checked source and labelled by certainty.
- Campaign page with your learning path, competency matrix and a difficulty nudge.
- Lesson, knowledge check, Knowledge Codex and Weakness Bank screens.
- Navigation: Codex and Weakness Bank added; on phones Inventory moved to the character sheet.
- The learning database changes and server function are now live.

## Unreleased — Phase 3 Milestone A
- Learning engine rules: curriculum checker, answer marking, evidence-based mastery, retention
  reviews, Weakness Bank, adaptive difficulty and repeat-proof XP.
- Database tables for curricula, the Knowledge Codex, sources, checks and the Weakness Bank, with
  answer keys hidden from players and submitted checks made permanent.
- Server function that issues checks, marks them and records lessons (not yet deployed).
- New XP reward: first pass of each knowledge check.
- Development fixture that builds a placeholder curriculum for any subject (clearly labelled).

## Unreleased — Phase 2 Milestone B
- Accounts: sign up (with email confirmation), sign in, forgot/reset password, sign out.
- Your character and campaigns are saved to your account instead of this browser.
- Inventory screen; achievements on the character sheet.
- Download your data from the account; delete your character and progress.
- Characters saved in this browser before accounts can be imported once.

## Unreleased — Phase 2 Milestone A
- Database schema, security rules and content seed as Supabase migrations (tested offline).
- XP ledger that refuses duplicate awards and keeps campaign XP separate.
- Attribute growth rule: scores rise only from demonstrated competency mastery.
- History pilot: six sub-skills (one per attribute) and ten competencies, shown on the Campaigns screen.
- First achievements and background starting gear, granted by the database.

## 0.1.0 — 2026-11-13 — Phase 1: application foundation
- App shell with desktop sidebar and mobile bottom navigation; per-page code-splitting.
- Screens: welcome, character creation (7 steps), dashboard, character sheet, campaigns, settings.
- Character rules: all attributes start at 1; approved race/class/background content.
- Campaigns: begin, pause, resume, make current. History pilot listed as an outline.
- Progress saved in this browser (validated; corrupt data backed up). Accounts come in Phase 2.
- Settings: motion preference, download save, delete character, sample adventurer preview, system status.
- Reusable UI components and heraldic crest placeholder art.

## 0.0.2 — 2026-11-13 — Phase 0 verified
- Verified install, tests (15/15), typecheck, build and dev server on a real machine.
- Security: zod 3 → 4 (fixes a high-severity advisory); env validation moved to the zod 4 API.
- Node ≥ 22.12 now enforced at install time (`.npmrc`, `.nvmrc`).

## 0.0.1 — 2026-11-12 — Phase 0 foundation
- Project scaffold: React 19, TypeScript (strict), Vite, Tailwind v4, Framer Motion, Lucide, Supabase client.
- Design tokens for the visual identity (charcoal surfaces, muted gold, Cinzel / Cormorant / Inter).
- Validated environment configuration with a setup-friendly error list.
- Game engine started: configurable progression values and level curves, with unit tests.
- Architecture, database, AI system, cost, roadmap and testing documents.
