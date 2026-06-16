# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Claude Code workspace containing a single-file Todo web app and a set of Claude Code extensions (skills, agents, hooks).

## Main Application: `todo-app.html`

A single-file, zero-dependency Todo app (Chinese UI). Pure vanilla HTML/CSS/JS — open in any browser to run.

**Architecture:**
- **State**: `todos[]` array in memory, persisted to `localStorage` under key `todo-app-data`
- **Data model**: `{ id, text, completed, priority (high|medium|low), dueDate, createdAt }`
- **Render**: Single `render()` function rebuilds the DOM from filtered todos on every state change. Event delegation via `data-action` attributes.
- **Features**: CRUD, inline edit, priority/due-date, search, status filter (all/active/completed), drag-and-drop reorder, overdue highlighting, keyboard shortcut (`Ctrl+K` → focus search, `Esc` → clear search)

No build step, no dependencies, no tests. To "run": open in browser. To modify: edit the single file.

## Claude Code Extensions

### Skills

| Skill | Location | Trigger |
|-------|----------|---------|
| `pptx` | `.claude/skills/pptx/` | Any `.pptx` file operation, or mentions of "deck", "slides", "presentation" |
| `research-to-slides` | `.claude/skills/research-to-slides/` | Research a topic AND create slides — combines WebSearch → organize → pptx |

`pptx` was installed from [anthropics/skills](https://github.com/anthropics/skills). It requires: `markitdown[pptx]`, `pptxgenjs` (npm), LibreOffice + Poppler (visual QA). Core files: `SKILL.md` (entry), `pptxgenjs.md` (from-scratch creation API), `editing.md` (template editing).

`research-to-slides` is custom-built. It orchestrates deep web research (WebSearch × 4-6, WebFetch deep-read, adversarial verification), structures findings into a slide outline, then invokes the pptx skill's pptxgenjs workflow to generate the `.pptx`. Targets 8-12 slide decks with enforced design quality.

### Agents

| Agent | File | Purpose |
|-------|------|---------|
| `evidence-researcher` | `.claude/agents/evidence-researcher.md` | Rigorous fact-checking with source tiering (T1-T4), information classification (fact/speculation/uncertain), and structured research briefs |

### Hooks

**Stop hook** (`.claude/hooks/stop-verify.sh`, also at `~/.claude/hooks/stop-verify.sh`): Blocks Claude from stopping if files were modified but no verification (test/lint/typecheck/functional/TODO) was reported. Uses Python for JSON parsing (no jq dependency on Windows). Configured in `~/.claude/settings.json`.

### Memory

The `evidence-researcher` agent has a persistent memory system at `.claude/agent-memory/evidence-researcher/` — stores user profile, project context, and reference pointers across sessions.

## No Build/Lint/Test

This workspace has no package manager, build pipeline, or test suite. The todo app is edited directly in the browser. For changes to the todo app, functional verification means opening it in a browser and manually testing the CRUD + filter + search + drag flows.
