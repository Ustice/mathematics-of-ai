---
name: moa-create-lesson
description: Create or update forward-facing Mathematics of AI lesson pages, especially new dynamic HTML/MDX lessons, lesson metadata, source-map entries, and transcript-to-polished-lesson workflows. Use when Jason asks to create the next lesson, convert a raw transcript into a lesson page, connect exercise images, or prepare a lesson for review/publishing.
---

# MOA Create Lesson

## Overview

Create new lessons for the road ahead, not a bulk historical backfill.
Treat old transcripts as raw reference material and optimize for a repeatable forward production loop.

## Workflow

1. Confirm scope.
   - Default to the next new lesson or the named forward lesson.
   - Backfill an older lesson only when explicitly requested or needed as a prerequisite link.
   - Keep exported exercise images as reviewed learning artifacts, not lesson source pages.
   - If the lesson topic, audience, and source context are clear, finish the lesson to a coherent draft or review-ready stopping point instead of waiting for another prompt.

2. Read project state.
   - `START_HERE.md`
   - `README.md`
   - `course-state.yaml`
   - `docs/new-lesson-bootstrap.md`
   - `curriculum.md`
   - `curriculum/roadmap.md`
   - `data/lesson-artifacts.json`
   - `reference/notation.md`, `reference/glossary.md`, and existing learning notes when the lesson introduces notation, vocabulary, or durable learning observations.
   - Derive the active lesson and established paths from this live state. Do not treat lesson numbers, titles, or paths written in this skill or its examples as current repository facts.

3. Use the forward lesson shape.
   - If the Lesson Catalog already has the active or requested Lesson Page, continue that page instead of asking for a source artifact.
   - If the dynamic lesson platform exists, create or edit `src/content/lessons/lesson-NNN-slug.mdx`.
   - If the platform does not exist and the task requires a dynamic page, scaffold the smallest Astro/MDX vertical slice first.
   - Keep lesson identity and pedagogical metadata in MDX frontmatter; keep source and learner artifact relationships in `data/lesson-artifacts.json`.

4. Write the lesson as a learning path.
   - Start with intuition, then vocabulary, then notation, then computation.
   - Include a local symbol table whenever new notation appears.
   - Prefer small, concrete derivations over long formula walls.
   - Add explicit prerequisite links to prior raw or polished lessons.
   - Run an interaction-opportunity pass for every forward lesson. Identify any relationship, parameter sensitivity, or misconception that direct manipulation would reveal more clearly than prose alone.
   - When interaction materially clarifies the math, use `moa-build-widget` to add one focused widget. Otherwise keep the lesson static; do not add novelty interactions.

5. Wire artifacts.
   - Discover the current Exercise Artifact Module convention from existing `exercise_module` entries in `data/lesson-artifacts.json`.
   - Follow the established naming and lesson-directory convention rather than copying a path literal from this skill.
   - Use `transcript: null` when no raw transcript exists yet.
   - Register the lesson number, Source Transcript, and Exercise Artifact Module in the Artifact Record without duplicating Lesson Page identity.
   - Do not add page lifecycle statuses. Lesson completion lives in the Course Checkpoint; artifact presence lives in the Artifact Record.

6. Validate.
   - Run `bun run build`.
   - Run `bun run validate`.
   - If a page or widget was added, run any app-specific tests and inspect the rendered page.
   - When the lesson naturally implies exercise or continuity updates, either complete those updates with the relevant project skill guidance or leave an explicit reason why they were deferred.

## References

Read `references/lesson-schema.md` when adding frontmatter or Artifact Record fields.

## Guardrails

- Do not spend effort polishing the whole historical archive unless the user asks.
- Do not publish raw transcripts as polished lessons.
- Do not ask Jason for lesson source artifacts to start or continue a lesson; use submitted images only for exercise and handwritten-work review.
- Redact private app links and private-ish chatter from polished pages.
- Keep the lesson page useful without the widget; widgets enhance, they do not carry the explanation.
- Do not stop at an outline when enough information exists to create the actual lesson artifact.
