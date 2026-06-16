---
name: research-to-slides
description: "Use when the user asks to research a topic and create a presentation slide deck from the findings. Trigger when the user mentions: researching any topic and making slides, turning web research into a presentation, creating a PPT on a subject they want to learn about, investigating a topic deeply and presenting findings, or any request that combines \"research X\" with \"make slides/presentation/deck/PPT.\" This skill orchestrates deep web research, structures findings into a coherent narrative, and generates a professional .pptx presentation."
---

# Research-to-Slides

Deep research a topic on the web, then synthesize findings into a professional slide deck.

## Workflow

```
User gives topic
  → Phase 1: Deep Research (WebSearch + WebFetch)
  → Phase 2: Organize & Structure
  → Phase 3: Generate Slides (via pptx skill)
  → Phase 4: QA & Deliver
```

---

## Phase 1: Deep Research

### 1.1 Decompose the Topic

Break the user's topic into 4-6 sub-questions covering different angles. For each angle, identify what kind of information is needed:

| Angle | Purpose |
|-------|---------|
| **Overview / Context** | What is this? Why does it matter now? |
| **Key Concepts / How It Works** | Core mechanisms, principles, or components |
| **Current Landscape** | Major players, recent developments, trends |
| **Data & Numbers** | Statistics, market size, growth rates, benchmarks |
| **Arguments / Perspectives** | Competing viewpoints, debates, controversies |
| **Future / Implications** | Where is this heading? What does it mean? |

### 1.2 Search Strategy

Use **WebSearch** for broad discovery with multiple query formulations:
- Direct queries: `"{topic} overview guide 2026"`
- Specific angle queries: `"{topic} statistics market size"` 
- Controversy/debate queries: `"{topic} debate controversy criticism"`
- Recent news queries: `"{topic} latest developments 2026"`

Run **at least 4-6 searches** with different phrasings. Each search returns different results — different queries surface different sources.

### 1.3 Deep-Read Key Sources

For the most promising results, use **WebFetch** to extract the full content. Prioritize:
- Authoritative sources (official sites, academic papers, industry reports)
- Recent content (within 2 years unless historical context is needed)
- Data-rich pages (containing statistics, comparisons, case studies)

Read at minimum 4-6 sources in full before proceeding to organization.

### 1.4 Adversarial Verification

Before trusting any claim, run at least one counter-search:
- `"criticism of {claim}"` or `"debunking {claim}"`
- `"{topic} limitations downsides"`
- `"{topic} failed predictions"`

Flag any claims that have significant disagreement among sources.

---

## Phase 2: Organize & Structure

### 2.1 Write a Research Summary

Synthesize all findings into a structured markdown document. This serves as the source of truth for the slides.

Organize by theme (not by source). For each theme:
- Key findings in 2-3 sentences
- Supporting data points with source attribution
- Conflicting perspectives (if any)

### 2.2 Design the Narrative Arc

Choose a slide structure that fits the topic:

**Option A: Pyramid (Explain & Convince)**
1. Title Slide
2. The Big Picture (why this matters)
3-5. Key Concepts (one per slide)
6. Data Deep-Dive (chart/stats)
7. Competing Perspectives
8. Future Outlook
9. Key Takeaways
10. Thank You / Sources

**Option B: Problem → Solution (For Persuasive Topics)**
1. Title Slide
2. The Problem (magnitude, impact)
3. Why Current Approaches Fail
4. The Solution
5. How It Works
6. Evidence / Case Studies
7. Objections Addressed
8. Call to Action
9. Key Takeaways

**Option C: Landscape Survey (For Broad Topics)**
1. Title Slide
2. What & Why
3. Historical Context
4. Major Players / Categories
5-7. Deep Dive on Each Category
8. Trends & Data
9. What's Next
10. Key Takeaways

Choose the best fit, or customize a hybrid. **Aim for 8-12 slides** (not including title and end slides).

### 2.3 Draft Slide-by-Slide Outline

For each slide, write:

```
Slide N: [Title]
  Layout: [style — e.g., two-column, big-stat, icon-row, timeline]
  Visual: [what image/chart/icon element drives the slide]
  Body:
    - [Key point 1]
    - [Key point 2]
    - [Data/quote/source]
```

**Every slide must have a visual element** — never plain bullets on white. Every slide must pass the design standards in the pptx skill.

---

## Phase 3: Generate Slides

### 3.1 Read the pptx skill's `pptxgenjs.md`

The pptx skill's [pptxgenjs.md](../pptx/pptxgenjs.md) guide contains the complete PptxGenJS API reference. **You must read this file** before writing any slide generation code. Key patterns:

- Base structure: `new pptxgen()`, `pres.addSlide()`, `pres.writeFile()`
- Text: `slide.addText(text, { x, y, w, h, fontSize, fontFace, color, bold, align })`
- Rich text arrays for mixed formatting within a single text block
- Shapes: `slide.addShape(pres.ShapeType.rect, { x, y, w, h, fill })`
- Images: `slide.addImage({ path: url, x, y, w, h })`
- Charts: `slide.addChart(pres.ChartType.bar, dataArray, { x, y, w, h })`
- Tables: `slide.addTable(rows, options)`
- Grid lines and alignment helpers

### 3.2 Follow the pptx design standards

The pptx skill requires:
- A topic-informed color palette (not default blue)
- Dominance: one color should have 60-70% visual weight
- Every slide has a visual element (image, chart, icon, or shape)
- Varied layouts across slides (not the same layout every time)
- Left-aligned body text (center only titles)
- Title font 36-44pt, body 14-16pt
- 0.5" minimum margins
- No accent lines under titles (hallmark of AI-generated slides)
- Dark background for title + conclusion, light for content ("sandwich" pattern)

### 3.3 Generate, then QA

After generating the `.pptx` file, follow the pptx skill's QA process:

```bash
# Content check
python -m markitdown output.pptx

# Visual check (if LibreOffice + Poppler available)
python scripts/office/soffice.py --headless --convert-to pdf output.pptx
pdftoppm -jpeg -r 150 output.pdf slide
```

Run at least one fix-and-verify cycle. Use subagents for visual inspection when possible.

---

## Phase 4: Deliver

Output the `.pptx` file path and a brief summary:

```
✅ Research complete: [topic]
   Sources reviewed: [N]
   Slides created: [N]
   File: [path/to/output.pptx]

Slide summary:
1. Title
2. ...
N. Thank You / Sources
```

---

## Quality Standards

### Research Quality
- Minimum 4-6 distinct sources, deep-read via WebFetch
- At least one adversarial search to surface counterpoints
- Data claims attributed to specific sources
- Distinguish between fact, opinion, and prediction

### Slide Quality
- Every slide passes pptx skill design standards
- Varied layouts (no two consecutive slides with identical structure)
- No text-only slides — every slide has at least one visual element
- Dark/light sandwich structure or consistent dark theme
- At least one fix-and-verify QA cycle completed

### Source Attribution
- On content slides: small footnote with source (8-10pt, muted color)
- Final slide: full source list with titles and URLs
- Use short-form citations inline: "(Source: org name, year)"

---

## Common Mistakes

- **Shallow research**: 1-2 searches → straight to slides. The entire value of this skill is depth. Search broadly first.
- **No adversarial check**: Presenting one-sided claims as fact without checking for disagreement.
- **Default blue slides**: The pptx skill has 10 color palettes. Pick one that fits the topic.
- **Repeating layouts**: Every slide should look different. Vary between two-column, icon rows, big stats, grids.
- **Skipping QA**: "It looks right" — but it rarely does on first render. Always run the QA cycle.
- **Too many slides**: Aim for 8-12 content slides. If you need more, check if you're being repetitive.
- **Too few slides**: If research uncovered 6 themes, don't cram them into 4 slides.
