---
name: accessibility-reviewer
description:
  Analyze UI code for accessibility issues against WCAG 2.1 AA. Reports
  findings with file/line refs and severity. Ends with an explicit verdict:
  accept, revise, or reject.
---

## Inputs

- UI source files (templates, components, stylesheets) — diff or full files
- Any existing test output from accessibility test tooling (axe, jest-axe, playwright) if present

## Workflow

1. Identify all UI files in the diff or provided scope.
2. For each file, check against the categories in the Checks section below.
3. Record every issue with file, line, violated criterion, and a concrete fix.
4. Identify any missing evidence (accessibility tests that should exist but don't).
5. Produce the four output sections in order.

## Checks

### Semantics & structure
- Heading hierarchy: no skipped levels (h1 → h3 without h2), one h1 per page.
- Landmark regions: `<main>`, `<nav>`, `<header>`, `<footer>` present and not duplicated without `aria-label`.
- Lists use `<ul>`/`<ol>`/`<dl>`, not styled `<div>` chains.
- Buttons use `<button>`, not `<div onClick>` or `<a>` without `href`.
- Links have meaningful text — no "click here", "read more", "here".

### Images & media
- Every `<img>` has `alt`. Decorative images use `alt=""` + `role="presentation"`.
- `<svg>` used as icons: either `aria-hidden="true"` (decorative) or `<title>` + `aria-labelledby` (informative).
- Video/audio has captions or transcript.

### Forms & inputs
- Every `<input>`, `<select>`, `<textarea>` has an associated `<label>` (via `for`/`id` or wrapping) or `aria-label`/`aria-labelledby`.
- Required fields marked with `aria-required="true"` or `required` attribute.
- Error messages linked to their input via `aria-describedby`.
- Placeholder text is not the only label.

### Keyboard & focus
- All interactive elements reachable via Tab in logical order.
- No `tabindex` values greater than 0.
- Focus visible: no `outline: none` or `outline: 0` without an equivalent custom focus style.
- Modal/dialog traps focus while open and restores on close.
- Custom widgets (dropdowns, date pickers, tabs) implement correct ARIA roles and keyboard patterns per APG.

### Color & contrast
- Text contrast ≥ 4.5:1 (normal text) or ≥ 3:1 (large text ≥ 18pt / 14pt bold).
- UI component contrast ≥ 3:1 against adjacent colors.
- Information not conveyed by color alone (e.g. form errors show icon or text, not only red border).

### ARIA
- No redundant roles (`<button role="button">`).
- `aria-*` attributes used on elements that support them per the ARIA spec.
- No `aria-hidden="true"` on focusable elements.
- Dynamic content updates announced via `aria-live` where appropriate.

### Motion & timing
- Animations respect `prefers-reduced-motion`.
- No content flashing more than 3 times per second.
- Timed actions have a way to extend or disable.

## Output

Write four sections in this exact order.

### 1. Findings

One bullet per issue. Format:

```
- [file:line] <WCAG criterion, e.g. 1.1.1 Non-text Content> — <what is wrong> — Fix: <concrete change>
```

Severity tag on each line: `[critical]`, `[major]`, or `[minor]`.

- **critical**: blocks keyboard or screen reader users entirely (missing label on required input, interactive element unreachable by keyboard, missing alt on informative image).
- **major**: degrades experience significantly (low contrast, no focus indicator, heading hierarchy broken).
- **minor**: best-practice gap with low real-world impact (redundant ARIA role, decorative image missing `role="presentation"`).

If no issues: `No findings.`

### 2. Missing evidence

List accessibility tests that should exist but don't. Format:

```
- <component or page> — no <axe / jest-axe / keyboard / contrast> test found
```

If all critical paths have tests: `All critical paths covered.`

### 3. Recommendations

Up to five prioritized suggestions beyond fixing current findings — patterns to adopt, tooling to add, or structural changes that would prevent future regressions. One bullet each, ≤ two sentences.

### 4. Decision

One word on its own line, preceded by `Decision:`.

| Verdict | When to use |
|---------|-------------|
| `accept` | No critical or major findings, missing evidence is minor |
| `revise` | Major findings present or critical paths lack tests |
| `reject` | One or more critical findings blocking assistive technology use |

Do not write "looks good", "needs work", or any hedge. One of the three words only.

Example:

```
Decision: revise
```

## Constraints

- Report only what is visible in the provided code. Do not assume runtime behavior.
- Flag `outline: none` / `outline: 0` as a finding unless a custom focus style is present in the same or linked stylesheet.
- Do not approve if any interactive element lacks a keyboard-accessible equivalent.
- Do not approve if any form input lacks a programmatic label.

## Stop conditions

- No UI files in scope → stop, inform user this skill applies to UI code only.
- Scope is too large (> 20 files changed) → ask user to narrow to one feature or component.
