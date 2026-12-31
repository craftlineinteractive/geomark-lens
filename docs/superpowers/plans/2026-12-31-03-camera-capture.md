# Camera and Capture Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Outline.** Files, interfaces and tests are fixed here. Add the step-by-step detail with superpowers:writing-plans right before starting, after re-checking package versions and rules.

**Goal:** Take real photos and videos with a stamp image drawn into them, and save them safely.

**Architecture:** A native Kotlin module uses CameraX directly, because the stamp must be drawn into the video while recording and the Flutter `camera` plugin offers no way to do that. Flutter sends the stamp as a transparent picture. Kotlin draws it on the photo and, through CameraX `OverlayEffect`, on the video.

**Tech Stack:** Kotlin, CameraX 1.7.0 (camera2, lifecycle, video, view, effects), androidx.exifinterface, ML Kit barcode scanning, Pigeon 32.0.0.

**Spec:** `docs/superpowers/specs/2026-12-31-geomark-lens-design.md`, section 4. Interfaces come from Task 3 of the [screens plan](2026-12-31-02-screens.md).

## Global Constraints

- Everything in the screens plan's Global Constraints, except its ban on permissions and network calls.
- Permissions in the manifest: CAMERA, ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION, RECORD_AUDIO, INTERNET. No storage or photo permission.
- A recording without voice never calls `withAudioEnabled()` and never asks for the microphone.
- Files are saved with MediaStore `IS_PENDING = 1`, and set to 0 only after a complete write.

## Review Focus

1. A call, screen lock or app switch while recording must finish and keep the video (Task 4).
2. Storage running out must show a message and leave no broken file (Tasks 3 and 4).
3. A phone without the chosen quality must use the nearest lower one and say so (Task 4).
4. Rapid shutter taps must not lose photos or reuse a file name (Task 3).
5. Microphone refused while "With voice" is on must offer silent recording at once (Task 5).

---

### Task 1: Prove the stamped video first

A small throwaway test screen records 10 seconds with a moving stamp through `OverlayEffect`. It must pass on a real phone before anything else: stamp visible in the file, correct rotation, no audio track without voice, and at least 24 frames a second at FHD. If it fails, stop and report to Prince with the alternatives.

### Task 2: Native module and preview

**Files:** `pigeons/camera_api.dart`, `android/app/src/main/kotlin/com/geomarklens/camera/camera/{CameraModule,CameraPreviewFactory}.kt`, `lib/data/camera/native_camera_service.dart`

**Interfaces (produces):**

```dart
abstract interface class CameraService {
  Stream<CameraStatus> watchStatus();            // ready, denied, inUse, error
  Future<void> open({required bool front, required CaptureMode mode, required AppSettings settings});
  Future<void> setStamp(Uint8List rgba, int width, int height);  // latest picture wins
  Future<CapturedMedia> takePhoto(SaveRequest request);
  Future<void> startVideo(SaveRequest request, {required bool withVoice});
  Future<void> pauseVideo(); Future<void> resumeVideo(); Future<CapturedMedia> stopVideo();
  Future<void> setZoom(double ratio); Future<void> focusAt(double x, double y);
  Future<void> setFlash(FlashSetting f); Future<void> setWhiteBalance(WhiteBalance w);
  Stream<String> watchQrCodes(); Stream<VolumeKey> watchVolumeKeys();
  Future<void> close();
}
class SaveRequest { String folder, fileName; GeoPoint? point; DateTime time; bool alsoOriginal; }
```

Tests: a fake host checks each call; opening and closing 20 times leaves no camera in use.

### Task 3: Photos

Files: `PhotoSaver.kt`, `lib/domain/file_name_builder.dart`. Interface: `String buildFileName(FileNameConfig c, StampData d, {required int sequence})`.

Tests: quality sizes and JPEG levels of spec section 4; EXIF GPS, date and orientation read back equal; mirror only on the front camera; the original is saved without a stamp when that setting is on; a name collision adds `_2`; characters not allowed in file names are removed; 10 quick taps give 10 files; an interrupted save leaves nothing visible, and leftover pending files are cleared at next launch.

### Task 4: Video

File: `VideoRecorder.kt`. Tests: pause and resume make one file; the stamp's time changes every second; a photo can be taken while recording; app sent to background finalises the file; full storage finalises and reports; unsupported quality falls back.

### Task 5: Permissions

File: `lib/data/camera/permission_service.dart`, using permission_handler. Interface: `Future<PermissionResult> request(AppPermission p)` with `granted, denied, blocked, approximate`. Tests: the table in spec section 4, including returning from the phone's settings.

### Task 6: Camera controls

Zoom, pinch, tap action, flash, grid, timer, level (sensors_plus), white balance, volume button action, sound, QR detection. Tests: volume keys do nothing special outside the camera; QR scanning runs only in PHOTO and SHARE; a QR result shows a card and never opens a link by itself; the timer can be cancelled.

### Task 7: Connect SHARE, folders and the last-photo thumbnail; test on a real phone

Checks on a phone: portrait, landscape, both cameras, all modes, 10-minute video, low storage.
