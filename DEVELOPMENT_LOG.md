# Development Log

## 2026-12-07 — Attribute progress on the tiles

**Product owner decision:** show progress instead of "Untested" once a skill is proven.
Built `attributeProgress` (`src/engine/character/attributeGrowth.ts`) and
`useAttributePoints` (`src/features/character/useAttributePoints.ts`, reads the player's own skill
stages in every campaign); the dashboard and character sheet tiles show it. Live: the test hero's
Intelligence reads "2 of 3 points to 2"; the other five read "Untested".

## 2026-12-07 — Phase 6 journey test, day 2: first boss beaten

**Played live** on the test account: passed the geography check again (5/5, at Challenge
difficulty, with a new matching question) and the farming check (5/5; the earlier weak spot's
review counted). Both skills rose to **Apprentice**, and the Apprentice boss opened. The Strategist
(AI) wrote the battle: 3 rounds, 6 questions, labelled "Story by the Strategist (AI)". Keen Insight
(Elf) crossed out a wrong option; Arcane Recall (Wizard) opened the right Codex entry. One answer
given wrong on purpose cost 1 Resolve and went to the Weakness Bank. **Victory** with 2 Resolve
left: +200 XP, the Competent checks and mastery quests opened, and the boss-preparation quest
moved to Competent. XP: 550 in total, character and campaign agree (lessons 40, checks 70,
quests 240, boss 200).

**Fixed:**
- The dashboard's "The road ahead" always showed "Pass a check on two different days" and
  "Face your first boss" as not done. They now read the current campaign's records (a skill above
  Novice; a boss beaten), and the step is renamed "Beat your first boss".
- The Strategist named the boss "Enkidu", a figure from the Epic of Gilgamesh, recast as a silt
  monster. The prompt now says the boss is an invented figure, never named after a real person,
  god, or figure from myths or epics. Not re-tested live (the next boss is the Competent one).
- The powers bar is now a labelled group for screen readers.

**Checked, no change:** the power buttons' names are read correctly (the browser tool showed
their tooltip instead).

**Noticed, for the product owner:** Intelligence still shows 1 and "Untested" with two
Intelligence skills at Apprentice. That follows the approved rule (1 + points ÷ 3, so it needs 3
points), but the word "Untested" is misleading once skills are proven. Also, the boss is still
called "The Apprentice boss"; themed boss names come with the themed-boss rule.

## 2026-12-04 — Phase 6 journey test, day 1, and fixes

**Played live** on a separate test account (hero "Old One", Elf Wizard): began Mesopotamia, completed
all 4 lessons (+10 XP each), passed the geography check 5/5 and the farming check 4/5 with the real
Examiner (AI) marking the written answers. The written farming answer missed one rubric point, so
the concept went to the Weakness Bank and a review quest opened, as designed. 4 learning quests
completed by themselves. 230 XP in total; character and campaign totals agree.

**Fixed:**
- Old development notes shown to players ("Quests and bosses arrive in Phase 5", "Phase 5",
  "Active from Phase 5", "Lessons in Phase 6", "Phase 2" in Settings) replaced with player wording.
  The Inventory now says equipment powers are planned for a later update (they aren't designed yet).
- The Progression Advisor suggested retaking a check just passed, though a pass within 20 hours
  can't count. It now suggests a check only when a pass taken now would count
  (`nextPassCountsAt` in `src/engine/learning/mastery.ts`, used by `planNextSteps`); when the player
  is only waiting, it says when checks count again.
- The quests banner ("2 quests complete" while 4 were listed) was correct (it shows quests finished
  since the last visit); it now says "just completed".

**Checked, no change:** answer choices are a labelled radio group; the browser tool only lists
controls on screen, which is why they seemed missing.

## 2026-11-29 — Phase 6 started: decisions

**Product owner decisions:** all 8 missing Mesopotamia skills, in batches; sources from museums,
universities and encyclopedias (checked before citing), translated ancient texts as primary sources;
review by playing each batch in the game; a new test hero plays the existing course to the first
boss before new lessons are written; themed bosses by topic (rule change to be described first).

## 2026-11-28 — Phase 5 Part C3: talk with characters (Phase 5 complete)

**Product owner decisions (2026-11-28):** the Guide plus two people of the time for Mesopotamia
(AI courses: the Guide only); facts only from the player's unlocked Codex entries; conversations
saved, last 20 messages per character.

**Built:**
- content: `src/content/characters.ts` (the Guide, the Scribe of Uruk, the Merchant of Ur);
- AI: `src/services/ai/roles/talk.ts` (prompt, reply format, `checkTalk`, labelled fixture);
  action `talk` in `src/services/ai/aiService.ts`; `aiClient.talk`;
- database: migration `20261128000100_talk.sql`;
- screen: `src/pages/TalkPage.tsx` (route `/campaigns/:id/talk`), a "Talk" button on the campaign page.

**Choices (mine, within the design):**
- *Suggestions are the game's places only* (next lesson, quests, Codex), shown as buttons.
- *The greeting is the game's own line,* so opening a conversation costs nothing.
- *Characters are content, not tables,* like the other authored material.

**Live test (2026-11-28):** one message to the Scribe with the real AI: an in-character answer and a
"Next lesson" suggestion; then cleared through the page. The answer added an unsupported reason
(clay tablets "survive the floods"), so I tightened the rule: reasons and explanations count as
facts and must come from the Codex too. Not re-tested live after that change.

**Known limitations:** the "facts only from the Codex" rule is an instruction to the AI, not
something the game can check line by line. Bosses and projects still haven't been played live.

## 2026-11-23 — Phase 5 Part C2: practical projects

**Product owner decisions (2026-11-23):** a passed project counts as one of the two Advanced passes
(the other from an Advanced check); it opens at Proficient; for AI-made courses the AI writes it once.

**Built:**
- engine: `project` flag on checks, validated (one written task proving Advanced); a project
  counts once per competency and pays `practical_project_completed`, never review XP
  (`src/engine/learning/session.ts`); readiness for AI courses (`src/engine/learning/projects.ts`);
- content: three Mesopotamia projects (content release v3);
- AI: the Course Builder's project prompt, schema and labelled fixture; `writeProject` in
  `src/services/subjects/subjectService.ts`; action `write_project`; `aiClient.writeProject`;
- database: migration `20261123000100_practical_projects.sql`;
- screens: projects in the curriculum and on the check page; a "Practical project" line in the
  course plan of AI-made courses.

**Choices (mine, within the design):**
- *A project is a kind of check.* It reuses issuing, Examiner marking, "doesn't count", the Weakness
  Bank and the boss gates instead of a second system.
- *"Counts once" is per competency, across projects:* the second Advanced pass must be a check.
- *One project per AI course,* covering every skill its lessons teach (AI courses have one topic).
- *Mesopotamia projects use only facts its lessons already teach and cite.* Marked for your review.

**Known limitations:** no project has been passed live yet (the test account isn't Proficient).

## 2026-11-17 — Phase 5 Part C1: "go deeper" for AI-made courses

**Product owner decisions (2026-11-17):** Part C order is go deeper, then practical projects, then
free talk. "Go deeper" starts as harder checks on the same lessons; *bookmarked* to review later
whether AI courses should also get new, deeper lessons.

**Built:**
- engine: `src/engine/learning/deeper.ts` (which stage comes next, and whether the player is ready);
- AI: a harder-check rule in the Course Builder's check prompt, and a written-only Advanced prompt
  with a labelled fixture (`src/services/ai/roles/courseBuilder.ts`);
- server: `deepen` in `src/services/subjects/subjectService.ts`, rows from `deeperCheckRows`
  (`src/services/subjects/assemble.ts`); action `deepen_lesson`; `aiClient.deepenLesson`;
- database: migration `20261117000400_go_deeper.sql`;
- screen: a "Go deeper" line under each built lesson on the campaign page (AI-made courses only).

**Choices (mine, within the design):**
- *A Competent step first.* Lessons 1–2 of an AI course start with an Apprentice check only, so
  without a Competent check those skills could never pass Competent. Going deeper adds it first.
- *Built only when it can be taken.* A check above the player's reach would sit locked and waste a
  request, so the button waits until the skill is at the stage below.
- *Advanced is written-only (2 questions),* because the design already says Advanced is earned with
  applied work only and the curriculum validator enforces it.
- *Questions stay grounded in the lesson the player read,* which is itself quoted from the article.

**Also fixed:** `supabase/tests/quests.test.ts` and the Researcher test in `supabase/tests/ai.test.ts`
used fixed clock times of "today"; once real time passed them, the database (which stamps rows with
its own clock) refused the answers. They now use the real clock. Not a game bug.

**Known limitations:** no deeper check has been written live yet. The test account's skills are
still Novice, so the live test covered the "not ready" refusal only (no AI request spent). Deeper
checks reuse the lesson's own text, not new material (bookmarked).

## 2026-11-17 — Phase 5 Part B2: race traits and class abilities

**Product owner decisions (2026-11-17):** Keen Insight removes a wrong option; Adaptable swaps the
current question for one on another skill; Scout Ahead shows the next round's skill and ideas;
Arcane Recall opens the current question's Codex entry. Recorded in GAME_DESIGN.md.

**Built:**
- engine: `src/engine/encounters/powers.ts` (who has which power, effects, hints, question swaps);
  automatic powers in `resolveBossAnswer`;
- server: powers in `src/services/bosses/bossService.ts`; action `use_boss_power`;
- database: migration `20261117000300_boss_powers.sql`;
- screens: the battle page lists your powers before you begin, shows a button for each power you
  choose to use, the hint, the scouted round and the recalled Codex entry, and says when an
  automatic power saved you; character creation texts match the rules.

**Choices (mine, within the design):**
- *Automatic or chosen.* Stalwart, Lucky, Second Wind and Sanctuary act on their own (a choice
  would add a pause with nothing to decide); the other five are buttons.
- *Sanctuary before Lucky,* so a Halfling Cleric gets both.
- *Lucky and Adaptable use only questions the boss may already ask* (same difficulty rules), and do
  nothing if there are none left; Lucky's miss still counts in the Weakness Bank.
- *No AI.* Every effect is worked out by the engine, so powers cost no AI requests.

**Known limitations:** no power has been used in a live battle yet; Arcane Recall shows the entry
already readable in the Codex (it saves a trip, it doesn't unlock anything hidden).

## 2026-11-17 — Phase 5 Part B1: boss battles

**Product owner decisions (2026-11-17):** two steps (B1 battles, B2 race traits and class
abilities); recovery quests give no XP; boss mistakes go into the Weakness Bank; an unfinished battle
waits. Recorded in GAME_DESIGN.md.

**Built:**
- engine: `src/engine/encounters/boss.ts` (gate, status, recovery, the game's own plan, answers);
  recovery quests in `src/engine/quests/quests.ts`;
- server: `src/services/bosses/bossService.ts` and `src/services/ai/bossPlanner.ts`; actions
  `list_bosses`, `start_boss`, `view_boss`, `answer_boss` in the learning function; the check gate in
  `start_check`;
- database: migration `20261117000200_boss_battles.sql`;
- screens: boss panel on the campaign page, battle page (`/campaigns/:id/boss/:stage`) with intro,
  Resolve, rounds, feedback after each answer and a result screen; locked checks say when a boss is
  the reason; question inputs moved to `src/features/learning/ItemInput.tsx` (shared with checks).

**Choices:**
- *Battles are stored, recovery isn't.* Each battle and each answer is recorded; the recovery quest is
  worked out from the last defeat and the checks passed since, so it can't be farmed.
- *Bosses don't need the AI.* The Strategist is asked once per battle; any failure falls back to the
  game's own plan, labelled as such.
- *One question at a time,* with the correct answer and explanation shown only after each answer.
- *Earned stages are never taken away.* A check passed before bosses existed stays open for
  reviews, even above a boss gate (the test account's Mesopotamia Competent check is one).
- *The database checks the gate too* (a trigger on new check attempts), not just the server.

**Known limitations:** a full battle hasn't been played live yet (no boss on the test account is
ready); written questions aren't used in battles; AI courses only have checks up to Competent, so
they have at most an Apprentice boss until Part C's "go deeper"; race traits and class abilities
arrive in B2.

## 2026-11-17 — Phase 5 Part A: quests

**Product owner decisions (2026-11-16):** quests from game templates with AI story; a boss at each
stage (Apprentice, Competent, Proficient), each unlocking the next stage's checks (revised after the
product owner asked how players progress past Apprentice); Resolve points; retry after a recovery
quest. Recorded in GAME_DESIGN.md.

**Built:**
- engine: `src/engine/quests/quests.ts` (five templates, progress, completion plans);
- server: `src/services/quests/questService.ts`; `list_quests` in the learning function;
  `narrate_quest` in the ai function;
- database: migration `20261117000100_quests.sql`;
- screens: Quests page (`/campaigns/:id/quests`), quest card with story, quest panel on the campaign page.

**Choices:**
- *Quests are computed, not stored.* The engine rebuilds them from the course and the records every
  time, so they always match the course (including AI courses as lessons are built). Only completions
  and stories are stored.
- *Completion is automatic and server-side.* Listing quests records any the engine finds complete;
  there is no "claim" button to press, and the player can't mark steps done.
- *Earlier work counts.* A player who already did the work gets the quest on first view. XP is still
  paid once per quest.
- *Stories on request, saved.* Opening the Quests screen never spends AI requests.

**Known limitations:** preparation gates count only skills that currently have checks, so an AI
course with only some lessons built could complete "Every skill at Apprentice" early (Part B's boss
rules must count the planned course, not just built lessons); every quest is worth the same XP;
"Go" on a preparation step opens the campaign page rather than a specific check.

## 2026-11-16 — Phase 4 Milestone C part 3: Game Master and Strategist formats

**Product owner decisions:** groundwork only (nothing new on screen until Phase 5); bosses use only
the course's already-checked questions.

**Built:**
- engine: `src/engine/encounters/bossPlan.ts` (difficulty from mastery, round and question rules,
  readiness, plan check);
- server: `roles/gameMaster.ts`, `roles/strategist.ts`; actions `narrate_scene` and `plan_boss` with a
  shared "reserve, call, check, log" helper; fixtures for both;
- database: migration `20261116000600_game_master_strategist.sql` (two read-only context functions);
- browser: `narrateScene` and `planBoss` in `aiClient.ts`, not yet used by any screen.

**Choices:**
- *The game owns scenes and choices.* The Game Master only words them, so a quest's structure can't
  be changed by the AI or by the player's message.
- *Questions by number, not id or answer.* The Strategist never sees options or answers, so even a
  leaked plan reveals nothing, and an invented number is caught at once.
- *Difficulty rules live in the engine.* Boss difficulty follows the player's recorded mastery, as
  GAME_DESIGN.md requires, and the AI can't change it.
- *Two live fixes are prompt changes, not rule changes.* With a 2-competency course the AI planned
  2 rounds; the engine refused it, and the prompt now says how to reach 3.
- *Endpoints without screens.* The two actions exist so they could be tested live; they count
  against the 30-a-day allowance like any AI request and change nothing.

**Known limitations:** story text isn't fact-checked; the preview scene is the only scene until
quests exist; competencies are chosen in database order until bosses define their own requirements.

## 2026-11-16 — Phase 4 Milestone C part 2: start a new subject

**Product owner decisions:** short courses of 4 lessons; only harmful topics refused, health, law and
money courses labelled; reports saved and the lesson flagged; 3 AI subjects at a time.

**Built:**
- server: `roles/courseBuilder.ts`; `src/services/subjects/` (`topicGuard.ts`, `quotes.ts`,
  `wikipedia.ts`, `assemble.ts`, `subjectService.ts`); actions `create_subject` and `build_lesson`;
- database: migration `20261116000500_generated_subjects.sql`;
- screens: `NewSubjectPanel` on Campaigns; plan, build and close on the campaign page; labels and
  "Report a mistake" on lessons (`src/features/subjects/`).

**Choices:**
- *Build lessons as the player goes.* An outline is one request; each lesson is two. Building all
  four at once would use 9 requests and could hit Groq's per-minute token limit.
- *Write from fetched text, check every quote.* The AI only sees the article our server fetched. Every
  section, concept and question carries a word-for-word quote that our code checks; anything that
  fails is dropped, and a lesson with too little left is not saved.
- *Our code makes the keys and the engine sets the check level.* The AI never names database ids or
  decides how much a check is worth.
- *Close instead of delete (conflict found while building).* The agreed "3 at a time" rule needs a
  way to free a slot. Deleting a course would also delete its XP records, which breaks the rule that
  earned progress is permanent. Closing pauses the campaign and frees the slot; XP and Codex entries
  stay. Recorded in GAME_DESIGN.md.
- *Thin first lesson fixed.* The first live lesson was copied almost word for word in one-sentence
  sections. The format now asks for 2–3 paragraphs per section, and our code drops a section that
  only repeats its quote. The second live lesson taught properly.

**Known limitations:** a built lesson can't be rebuilt; answer keys come from the AI and are backed
only by the quote check; the AI's competency mapping can be odd; Wikipedia is the only source for now;
Groq's 8,000 tokens-per-minute limit is shared by all players.

## 2026-11-16 — Phase 4 Milestone C part 1: the Researcher and source checks

**Product owner decisions:** grounding from Wikipedia plus verified extra sources; AI-made subjects
follow the same rules, clearly labelled; building counts against the 30-a-day allowance. Part 1 adds
"Find further reading" to the Codex.

**Built:**
- server: `roles/researcher.ts`; `src/services/research/` (`safeFetch.ts`, `catalogues.ts`,
  `trustedPublishers.ts`, `verify.ts`); the `research` action in `aiService.ts`; repair reasons in
  `structured.ts` and `usageLog.ts`;
- database: migration `20261116000400_research.sql`;
- screen: `FurtherReadingPanel.tsx` inside each unlocked Codex entry.

**Choices:**
- *Our code decides what counts as verified, not the AI.* The AI suggests; the server checks catalogues
  and pages; the database refuses "verified" with any failed check.
- *Title and topic instead of a quoted claim.* The Researcher can't browse, so any quote it gave
  would be from memory. Checking that the page exists, is from a trusted publisher, has the
  claimed title and is about the concept is honest about what we know. Quote checks belong to C2,
  where lessons are written from fetched text.
- *Books and articles first.* The first live search showed the AI inventing web addresses and museum
  sites refusing automated visits. Library catalogues are reliable and free, so the prompt now
  prefers books and articles.
- *The AI's description is labelled "not checked".* We confirm a book exists, not what is inside it.
- *Separate `research_runs` table* so the weekly limit works even when nothing was suggested.

**Known limitations:** many searches will show nothing; DNS-rebinding can't be checked from an Edge
Function; museum sites that block bots can't be confirmed.

## 2026-11-16 — Phase 4 Milestone B: the Examiner and the Progression Advisor

**Product owner decisions:** written questions both inside existing checks and in new Advanced
checks; if the Examiner is unsure, the whole attempt doesn't count; the Advisor's plan is always
shown and the AI explains it on request. Recorded in GAME_DESIGN.md "AI rules".

**Built:**
- engine: `written` questions with rubrics, "confident" attempts, Advanced cap for written work,
  `planAttempt` without the Examiner, `nextSteps.ts`;
- server: `roles/examiner.ts`, `roles/advisor.ts`, `examinerService.ts`, `usageLog.ts` (shared by all
  roles), the `advise` action;
- database: migration `20261116000200_written_answers.sql`, content v2;
- screens: written answers and rubric feedback on the check screen, "Next steps" on the dashboard.

**Choices:**
- *Quotes as evidence.* Every criterion the Examiner says is met must quote the player's answer, and
  the quote is checked. This stops the AI crediting things the player never wrote.
- *The Examiner runs inside the `learning` function*, not the `ai` one, so marking and recording happen
  in one request and a browser can't submit a mark of its own.
- *If marking fails, nothing is recorded*, so a provider outage never costs the player an attempt.
- *Content releases get a new migration file.* The generator used to rewrite the Phase 3 file, which
  Supabase won't re-apply once applied.
- *The Advisor never sees free text*: the browser sends step kinds and ids; titles come from the database.

**Problems hit:** the Examiner fixture re-validated questions with the authoring schema, which rejects
database ids; it now trusts the server's already-validated question. A test word ("fertile") also
appeared inside "infertile" in a choice option; the test now uses a rubric-only phrase.

**Live test:** see TESTING.md. One finding: a cheating attempt in the answer box was marked 0 of 4
with *high* confidence, rather than the "low" the prompt asks for. The result is still safe (no
points), but it counted as a wrong answer and added a Weakness Bank review on the test account.

**Open:** take an Advanced check live once a competency is Proficient; see how often real answers
get "didn't count"; log repair reasons (field names only).

## 2026-11-16 — Phase 4 Milestone A: AI foundation and the Tutor

**Product owner decisions:** Groq free tier; Tutor first; written answers count only when the
Examiner is confident; 30 AI requests per player per day. Recorded in GAME_DESIGN.md "AI rules".

**Research (2026-11-15):** Groq's own rate-limit page lists `openai/gpt-oss-120b` on the free plan at
30 requests/minute, 1,000/day, 8,000 tokens/minute and 200,000 tokens/day, organisation-wide. Its
data page says inference inputs and outputs are not retained by default. Third-party reports put
Gemini's free tier as low as 20 requests/day for its main model, and OpenRouter's free models at
50/day. No local GPU or Ollama on this machine, so local models were ruled out for now.

**Built:** `src/services/ai/` (provider types, OpenAI-compatible adapter, fixture provider, structured
replies with one repair attempt, `providerFromEnv`, Tutor role, `aiService.ts`, browser `aiClient.ts`);
migration `20261116000100_ai_requests.sql`; the `ai` Edge Function; `TutorPanel` on the lesson screen.

**Choices:**
- *Source labels instead of ids.* The model sees only verified sources, as S1, S2... Labels are
  mapped back after the reply; anything else is removed and the paragraph is flagged unsupported.
- *Simplified schema for providers.* Length and count limits are removed from the JSON Schema sent
  to the provider (some strict modes reject them) and enforced by our own zod check instead.
- *Limits are reserved before the call*, under a per-player database lock, so two quick clicks can't
  both slip under the limit. Failed requests still count, so retries can't be used to hammer the AI.
- *No AI configured means "not set up"*, never a silent fixture. Fixtures run only when
  `AI_PROVIDER=fixture` is set, and every fixture answer says so.
- *No prompts or answers are stored*: the log keeps role, provider, model, tokens and outcome.
- The test helper that calls server SQL functions moved to `supabase/tests/testDb.ts` for reuse.

**Problems hit:** a scripted multi-file edit was blocked by a safety check that misread the script,
and another failed on shell quoting; the same edits were made with the editor and a script file.

**Live test (after the key was added):** the secret was first saved under the name `Groq`, which the
function doesn't read; renamed to `AI_API_KEY`. The function now builds its provider on every request,
so secret changes apply without a redeploy. Four live questions behaved correctly (see TESTING.md).
Two of the four needed a repair attempt; the cause isn't visible because no text is logged.

**Open:** log the failing field names when a repair happens; Milestones B and C.

## 2026-11-14 — Phase 3 Milestone B: Mesopotamia lessons and learning screens

**Built:** authored curriculum `src/content/curricula/historyEarlyCivilizations.ts` (server-side
only; holds answer keys) and its generated migration; campaign, lesson, check, Codex and Weakness
Bank screens; `learningData.ts` (reads the player's view of a campaign) and `learningClient.ts`
(calls the Edge Function, validates its replies).

**Sources:** six, each opened and read on 2026-11-14 (Met Museum essays, Britannica, Jacobsen &
Adams 1958, Powell 1985). Automated fetchers were blocked by these sites, so pages were read in the
in-app browser and journal metadata confirmed through Crossref. Any detail not found in a source was
cut (for example a flood calendar and an Uruk population figure).

**Choices:**
- *Content as code, published as a migration.* Lessons are typed and validated in TypeScript, then
  `npm run content:sql` writes the SQL. A test fails if the migration is out of date, and another
  fails if any app screen imports the curriculum file (which would ship answer keys to browsers).
  The production bundle was searched to confirm.
- *Locked Codex entries are searchable by title only*, so search doesn't reveal lesson content early.
- *Phone tab bar:* six tabs (Home, Hero, Learn, Codex, Review, Settings). Inventory is reached from
  the character sheet on phones; the desktop sidebar lists everything.

**Confirmed:** Supabase's API deploy bundles the shared `src/` engine files the function imports,
so no copy in `supabase/functions/_shared` is needed.

**Live walkthrough:** see TESTING.md. One lesson and two checks were taken on the product owner's
development account (one deliberate mistake, to exercise the Weakness Bank).

**Open:** product-owner review of the lesson text; unit tests for `buildCampaignLearning`; custom
email (SMTP) before beta.

## 2026-11-14 — Phase 3 Milestone A: the learning engine

**Product owner decisions:** mastery needs two passes on different days (capped at Proficient until
applied evidence exists); a weakness clears after three correct due reviews; XP for first completion
only, plus scheduled reviews; starter lessons written by the team with verified sources. Recorded in
`GAME_DESIGN.md` §5.

**Built:** `src/engine/learning/` (config, curriculum format and validator, marking, mastery,
retention, Weakness Bank, difficulty, and `session.ts` which decides a whole check); the learning
migration; `learningService.ts` (load context → engine decides → database records); the `learning`
Edge Function; curriculum-to-SQL writer; curriculum generator interface with a labelled fixture.

**Architecture choices:**
- *Checks are issued by the server.* Starting a check records exactly which questions were given, so
  a player can't pick easy questions or see answer keys; marking happens only on the server.
- *One service, two runtimes.* The same `learningService.ts` runs in the Edge Function (Deno) and in
  the offline tests (Node + PGlite). It talks to the database only through six service-role SQL
  functions, so the test adapter and the Supabase adapter are each a few lines.
- *Defence in depth.* The engine decides; the recording function still refuses stage jumps, XP for
  failed checks, XP kinds a check can't earn, and re-submission. Submitted attempts can't be edited
  even by server code.
- *Evidence outlives content edits.* Curricula are upserted, never deleted, and player records don't
  cascade from content.
- *"Two different days" = at least 20 hours apart* (configurable), since the server can't know each
  player's midnight.
- *New XP kind `knowledge_check_passed` (15 XP)* for a first pass, so reading a lesson and proving
  knowledge are rewarded separately.

**Problems hit:** shell quoting broke a few scripted edits; edits now go through the editor or
script files. A guard test flagged a variable named `window`; renamed.

**Open:** apply the migration and deploy the Edge Function (Milestone B); confirm Supabase bundles
the shared `src/` files the function imports (fallback: copy them into `supabase/functions/_shared`
with a sync test).

## 2026-11-14 — Phase 2 Milestone B: accounts and the online app

**Built:** Supabase project connected and migrations applied; sign-up, sign-in, forgot/reset password
and sign-out screens; `AuthProvider`; `GameRepository` (Supabase) replacing browser storage; row
validation (`playerData.ts`); inventory screen; achievements on the character sheet; download from the
account; delete via `delete_my_progress`; one-time import of a pre-accounts browser character.

**Choices:**
- *Publishable key name.* Supabase renamed the "anon" key to "publishable"; the config accepts either
  and refuses a key starting `sb_secret_`.
- *Engine first, database second, then reload.* Gives instant, specific messages and guarantees the
  screen shows stored truth (triggers add gear and achievements the client never computes).
- *Display settings per device* (localStorage), since motion preference can differ by device.
  `profiles.settings` is left unused for now.
- *No passwords typed by the AI assistant.* The product owner created the account; testing then used
  the real signed-in session.
- *Bundle split:* Supabase, React and Framer Motion each get a cacheable file.

**Problems hit:** Supabase CLI 3 targets a local database unless `--remote` is given; its arrow-key
prompt didn't respond in the desktop app's terminal panel, so `--yes` was used. Supabase's
"safe update" rule rejects updates without a filter, so the live security check was repeated with a
filter to prove the column permissions themselves refuse the change.

**Open:** custom SMTP before beta; account deletion; password-reset round trip test.

## 2026-11-14 — Phase 2 Milestone A: database, rules and tests

**Product owner decisions:** schema approved for build; each attribute maps to one sub-skill of the
subject; accounts use Supabase Auth (email + password; Google later) — chosen over Auth0 because it
plugs straight into the database's per-user security rules. All recorded in `GAME_DESIGN.md`.

**Built:** two migrations (`supabase/migrations/`) — core schema with RLS, triggers and functions,
then the content seed. Engine modules for attribute growth and XP award planning. History pilot
sub-skills and competencies in `src/content`. Offline database test harness.

**Architecture choices:**
- *The database enforces Phase 2 rules itself.* Players get column-level permissions: they may
  create a character (name, race, class, background, crest, story) and rename it, start/pause/resume
  campaigns — nothing else. Attributes, XP, mastery and completion can't be written by players at
  all. Triggers grant starting gear, achievements and Novice progress. This keeps Phase 2 free of
  server functions; they arrive in Phase 3 with the first real XP sources.
- *XP awards are a server-only function* (`apply_xp_award`, service role only). The unique
  `(user_id, idempotency_key)` constraint makes duplicates impossible even under retries; character
  and campaign totals update only when a new row is actually written.
- *Revoke first, then grant narrowly.* Supabase gives the API roles broad default privileges, so the
  migration revokes everything and grants back only what is listed.
- *Campaign guard runs as the caller* (security invoker), so the template lookup goes through RLS and
  a player cannot start someone else's private campaign.
- *PGlite for offline database tests* — real Postgres in WebAssembly, one dev dependency, no Docker.

**Bug caught by design review before testing:** the campaign guard was first written as security
definer, which would have made the "is this a player?" check see the function owner instead of the
player. Changed to security invoker.

**Next:** Milestone B needs the Supabase Project URL and publishable key from the product owner.

## 2026-11-14 — Decisions confirmed

- Race attribute bonuses stay dropped (may be revisited later).
- Artwork: free-licence art first, AI-generated stills as backup; every asset's licence recorded
  (`GAME_DESIGN.md` §14).
- CLAUDE.md Part 18 rewritten to the `MASTER_PROMPT.md` phase order, with the approval recorded there.

## 2026-11-13 — Phase 1: application foundation and visual identity

**Product owner decisions:** schema approved; attributes start at 1 and grow only from demonstrated
knowledge; race/class/background table approved. Race attribute bonuses were dropped because they
conflict with start-at-1 (flagged for confirmation). All recorded in `GAME_DESIGN.md` §3.

**Built:** app shell and navigation, welcome, 7-step character creation, dashboard, character sheet,
campaign selection, settings, reusable components, error screen. See ROADMAP Phase 1.

**Architecture choices:**
- *Local save until Phase 2.* Character creation and campaign actions had to do something real, and
  accounts are Phase 2. Rather than mock them, the app saves to the browser through a `SaveStore`
  interface (`src/services/save/`). Phase 2 swaps in Supabase behind the same interface.
- *Content separated from engine.* Races/classes/backgrounds and the campaign catalogue live in
  `src/content/`; the engine takes the list of valid ids as input, so new options need no engine change.
- *React context, no state library.* One `GameProvider` holds the save; all rules run in the engine.
- *Sample adventurer* in `src/fixtures/` so the design can be judged with progress on screen;
  memory-only, labelled, never written to storage.
- *Per-page code-splitting* with `React.lazy`, which fixed the Phase 0 bundle-size warning.
- *Placeholder art:* heraldic crests (tincture + class emblem) until an art source is chosen.

**Open:** art source; confirm dropping race attribute bonuses; attribute growth formula (Phase 2–3);
beta AI provider (Phase 4); CLAUDE.md Part 18 still shows the old phase order.

## 2026-11-13 — Phase 0 verified on a real machine; Phase 0 complete

**Environment:** Windows 11, nvm-windows with Node 12/14/18/24 installed; system default was 18.17.
The project needs Node ≥ 22.12 (Vite 7), so all commands ran on Node 24.21 without changing the
system default.

**Results:** install, 15/15 tests, typecheck, build and dev server all pass. Details in `TESTING.md`.

**Problems found and fixed:**
- *Node version not enforced.* On Node 18 the tools fail with unclear errors. Added `.npmrc`
  (`engine-strict=true`), `.nvmrc` (24) and tightened `engines` to `>=22.12` (Vite 7's real minimum).
- *High-severity advisory in zod 3* (GHSA-mrhx-c7xc-m3w5, memory exhaustion on oversized input).
  Upgraded to zod 4.6.7 and moved `env.ts` to the zod 4 API (`z.url()`; now also requires http/https).
  All tests still pass.
- *npm 11 install-script gate.* npm now asks before running package install scripts. Approved
  `esbuild` (needed by Vite/tsx); recorded in `package.json → allowScripts`.

**Not problems:** typecheck was clean first time; Rollup "comment annotation" warnings come from
inside zod's published files and are harmless; the 660 KB bundle warning will be addressed by
route-level code-splitting in Phase 1.

**Decisions confirmed by the product owner:** phase order follows `MASTER_PROMPT.md`; code lives at
github.com/Ethan-Johnson17/the-ascendant.

**Still open:** schema approval, attribute allocation, race/class/background effects, beta AI provider.

## 2026-11-12 — Phase 0

**Inspected:** No existing repository or code. Design docs (Game Design Document v1.0, CLAUDE.md,
Master Execution Prompt) live in the Claude project.

**Environment constraint:** The build sandbox could not download npm packages. Consequently:
dependency versions in `package.json` are chosen from known releases but have not been installed;
tests ran with Node's built-in runner; UI was compile-checked with esbuild rather than run in Vite.
First real verification happens on the product owner's machine (`npm install && npm test && npm run dev`).

**Decisions made:**
- Engine lives in `src/engine/` as pure TS so Edge Functions can run it authoritatively.
- Node's built-in test runner (via `tsx`) instead of Vitest — one fewer dependency; revisit if UI
  component tests need jsdom.
- Tailwind v4 CSS-first configuration; design tokens in `src/styles/index.css`.
- Level curve `round(base × (level−1)^exponent)`; defaults are tunable placeholders (character: base 100,
  exponent 1.6, max 20 → ~11,100 XP for level 20).
- Following the Master Prompt's phase order where it differs from CLAUDE.md (see ROADMAP).

**Open:** where the code lives (GitHub vs. local folder); AI provider for beta; schema approval;
attribute allocation rules.
