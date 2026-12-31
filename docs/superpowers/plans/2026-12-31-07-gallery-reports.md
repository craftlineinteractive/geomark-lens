# Gallery and Reports Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Outline.** Files, interfaces and tests are fixed here. Add the step-by-step detail with superpowers:writing-plans right before starting, after re-checking package versions and rules.

**Goal:** Show, manage and map the app's own photos, and make Photo, Before / After and KMZ reports.

**Architecture:** The gallery reads only MediaStore items this app created. A small local table keeps location and folder data for fast maps. Report pages are drawn with Flutter and placed in the PDF as pictures, so all 21 languages look right.

**Tech Stack:** Kotlin MediaStore, sqflite, flutter_map, pdf 3.14.0, archive 4.8.3, share_plus.

**Spec:** `docs/superpowers/specs/2026-12-31-geomark-lens-design.md`, sections 3 and 4. Interfaces come from Task 3 of the [screens plan](2026-12-31-02-screens.md).

## Global Constraints

- Everything in the screens plan's Global Constraints, except its ban on permissions and network calls.
- Only the app's own files are listed. No wider photo access is requested.
- Photos from elsewhere enter a report only through the system photo picker.
- Deleting always asks first.

## Review Focus

1. Photos deleted in another app must disappear without an error (Task 1).
2. After a reinstall the empty gallery must explain why old photos are missing (Task 1).
3. 25 full-size photos in one report must not run out of memory (Task 3).
4. Photos without a location must be left out of the map and KMZ, with a count shown (Tasks 2 and 4).
5. Names with `&`, `<` or quotes must not break the KMZ file (Task 4).

---

### Task 1: Media repository, folders and viewer

Files: `MediaStoreModule.kt`, `lib/data/media/media_store_repository.dart`. Folders, copy, move, rename, delete, share, set as, print, info. Tests: 5,000 items open the grid in under 1 second; each file action updates the grid; a new folder needs either plan, in the repository as well as on screen.

### Task 2: Photo map

Interface: `List<PhotoCluster> clusterPhotos(List<MediaItem> items, double zoom)`. Tests: grouping by zoom; two photos at the same point; items without a location.

### Task 3: Photo report and Before / After

Files: `lib/features/reports/{report_page_painter,report_exporter}.dart`. Interface: `Stream<ExportProgress> export(Report r, ExportFormat f)` with `image, pdf`. Tests: 1, 2 and 25 photos give the right number of pages; memory stays under 300 MB for 25 photos, measured on the phone; cancel leaves no file; Hindi and Arabic titles look right; links open a map at the photo's place.

### Task 4: KMZ

Interface: `Uint8List buildKmz(List<MediaItem> items, {required bool routeLine})`. Tests: the file unzips to `doc.kml` and pictures; XML is valid; longitude comes before latitude; the route follows capture time.

### Task 5: Report history

Tests: open, share and delete; a file deleted elsewhere is removed from the list.
