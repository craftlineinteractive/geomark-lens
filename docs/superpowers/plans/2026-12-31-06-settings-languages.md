# Settings and Languages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Outline.** Files, interfaces and tests are fixed here. Add the step-by-step detail with superpowers:writing-plans right before starting, after re-checking package versions and rules.

**Goal:** Make every setting work and be remembered, and translate the app into 21 languages.

**Architecture:** Settings are one immutable object saved as JSON in shared_preferences. Text uses Flutter's own localisation files.

**Tech Stack:** shared_preferences, flutter_localizations, intl, url_launcher, in_app_review, share_plus, package_info_plus, flutter_email_sender.

**Spec:** `docs/superpowers/specs/2026-12-31-geomark-lens-design.md`, section 6. Interfaces come from Task 3 of the [screens plan](2026-12-31-02-screens.md).

## Global Constraints

- Everything in the screens plan's Global Constraints, except its ban on permissions and network calls.
- Language codes: en, hi, kn, ta, mr, gu, bn, id, es, vi, th, pt, ru, fr, ko, de, it, zh, ms, ar, ja.
- Never ask for an opinion before or during the review prompt.
- Machine-drafted text is marked as unreviewed until a speaker has checked it.

## Review Focus

1. Damaged or older saved settings must load with defaults, not crash (Task 1).
2. German and Tamil text, which runs long, must not overflow (Task 3).
3. A phone without a mail app must get a clear message (Task 2).
4. Changing language must update an open screen and the stamp at once (Task 3).
5. Rate App may show nothing because Google limits it; the store page must open instead (Task 4).

---

### Task 1: Save settings

File: `lib/data/settings/prefs_settings_repository.dart`. Tests: every item in spec section 6 survives a restart; unknown values fall back to the default.

### Task 2: Connect each setting

One test per row of spec section 6 that proves its effect, for example Auto Save Original gives two files, Show Reports mode off removes REPORTS, and Email Photo opens a draft with recipient, CC, subject, content and the photo attached. The app never sends mail by itself.

### Task 3: Translations

Files: `lib/l10n/app_<code>.arb` x 21, `assets/help/<code>.json` x 21. Tests: every file has the same keys and placeholders as English; no empty text; the screen matrix also runs in `de`, `ta` and `ar` at size 360.

### Task 4: Help, legal, rate, share, version

"Rate App" opens the Play Store page, because the review prompt must not be tied to a button. The in-app review prompt may appear once after the 10th saved photo. Legal pages load Prince's web address and fall back to a bundled copy offline. Version comes from the installed app.

### Task 5: First launch flow

Onboarding once, then permissions, then camera. Tests: killing the app halfway resumes at the same step; a returning user goes straight to the camera.
