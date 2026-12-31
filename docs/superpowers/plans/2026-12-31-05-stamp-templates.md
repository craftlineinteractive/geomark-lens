# Stamp and Templates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Outline.** Files, interfaces and tests are fixed here. Add the step-by-step detail with superpowers:writing-plans right before starting, after re-checking package versions and rules.

**Goal:** Draw all seven templates identically in the preview, photos and videos.

**Architecture:** One painter draws a stamp on a canvas from a config and data. The preview paints it directly. Capture renders the same painter to a picture at the photo or video size.

**Tech Stack:** Flutter `dart:ui` canvas and paragraphs, qr, flutter_svg, sqflite.

**Spec:** `docs/superpowers/specs/2026-12-31-geomark-lens-design.md`, section 5. Interfaces come from Task 3 of the [screens plan](2026-12-31-02-screens.md).

## Global Constraints

- Everything in the screens plan's Global Constraints, except its ban on permissions and network calls.
- No layout code for stamps exists outside `StampPainter`.
- The stamp's width is relative to the photo's short side, so quality settings do not change its look.
- Ten open-licence fonts are bundled with their licence files.

## Review Focus

1. Full-size photos must have sharp text, not an enlarged preview (Task 2).
2. Hindi, Tamil, Thai and Arabic addresses must be shaped correctly in the saved photo (Task 2).
3. Every field turned on at once must still fit, by shrinking then shortening, without covering over 60% of the photo (Task 1).
4. Landscape and upside-down photos must have the stamp the right way up (Task 3).
5. A logo that was deleted from the phone must not break the stamp (Task 4).

---

### Task 1: Layout engine

File: `lib/features/stamp/stamp_layout.dart`. Interface: `StampLayout layoutStamp(StampTemplateId t, StampConfig c, StampData d, Size photo, TextDirection dir)`, returning positioned boxes. Tests: the 5 data sets from the mockups for 7 templates; no overlap; missing values leave no gap; height limit of 60%.

### Task 2: Painter and renderer

Files: `stamp_painter.dart`, `stamp_renderer.dart`. Interface: `Future<StampBitmap> render(StampLayout l, {required int photoWidth})`. Tests: golden images for each template in light text, long text, Hindi and Arabic; preview and render of the same input match when scaled.

### Task 3: Connect to camera

Send a new bitmap when data or config changes, at most once a second. Orientation follows the setting: Automatic, Portrait, Landscape. Tests: 4 rotations x 3 settings; rendering at FHD takes under 50 ms on Prince's phone, measured.

### Task 4: Template settings storage

Files: `lib/data/stamp/sql_stamp_config_repository.dart`. Logos are copied into the app's own storage. Tests: each template keeps its own settings; unknown fields in older data are ignored; the number field goes up only after a successful save.

### Task 5: Date and time formats

File: `lib/domain/date_formatter.dart`. 24 presets, the builder and 7 time zone forms. Tests: every preset against a fixed date; half-hour zones; midnight and noon in 12-hour form.

### Task 6: Added text, app logo and notes

Placing, moving, resizing and deleting text. "Ask for a note before capture". Tests: the logo is always present for a free user, whatever is stored in settings.

### Task 7: Check all seven on a phone, photo and video, and compare with the approved mockups
