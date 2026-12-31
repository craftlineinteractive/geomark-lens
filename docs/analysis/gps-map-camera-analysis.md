# GPS Map Camera: reference app analysis

**Status: complete, apart from the items in section 13.** Walked through on 31 Dec 2026 in two sessions on Prince's phone, free version. Do not treat a feature missing from this document as missing from the app without checking section 13.

Unless a line says "inferred", it was seen on the phone. Exact addresses and coordinates are left out. The screenshots do contain them, so do not commit or upload `screenshots/`.

## 1. Facts

| Item | Value |
|---|---|
| Phone | OnePlus 8T (KB2005), Android 14 (API 34) |
| Screen | 1080 x 2400, density 480 physical / 408 override, font scale 1.15 |
| App | GPS Map Camera, `com.gpsmapcamera.geotagginglocationonphoto` |
| Version | 1.9.53 (code 217), min SDK 32, target SDK 36, installed from Play Store |
| Account state | Free version |
| Permissions granted | Camera, precise and approximate location, notifications; microphone and the "GPS Map Camera" folder since the second session |
| Permissions not granted | General photo and video access, media location |
| SDKs visible in the package | Google Mobile Ads, Firebase (including Messaging), OneSignal, Facebook, ML Kit |

Pixel sizes below are from this phone.

### Geomark Lens project state

- An untouched Flutter starter project: 122-line `lib/main.dart`, no added packages, not a git repository, no CLAUDE.md.
- Flutter 3.44.9 stable, Dart 3.12.2, at `C:\flutter`. It is not on PATH.
- `flutter doctor`: some Android licenses are not accepted, and Visual Studio is missing (only needed for Windows apps).
- Package name wanted: `com.geomarklens.camera`. The Android project currently has `com.geomarklens.camera.geomark_lens` and iOS has `com.geomarklens.camera.geomarkLens`. Not changed yet.

## 2. Screen map

```
Launcher
  -> full-screen ad -> Camera (no home page)
       top bar:   Camera settings panel -> White Balance, Add Text -> Select Color
                  Flash
                  File Name -> PRO dialog -> Paywall
                  Image on Map -> Images (photos at one pin)
                  Switch camera
                  App settings -> Go Premium, Language, App Theme, option lists,
                                  Email Photo, How to Use, FAQ, Video Tutorials,
                                  Rate App, Share App, Privacy Policy
       modes:     SHARE PHOTO -> Android share sheet
                  PHOTO (default)
                  VIDEO -> recording
                  REPORTS -> Photo Report   -> photo picker, settings
                             Before / After -> settings
                             KMZ Report     -> photo picker, KMZ Reports (history)
       bottom:    Preview -> Media viewer -> More menu, Info
                  Edit Address -> address form with map, Help, import / export
                  Shutter
                  Folder ("Default") -> My Files -> Phone Storage -> Gallery -> Media viewer
                  Template -> Templates -> Template editor -> Notes, Color,
                                           Create Date & Time, Brand Details
       Back:      exit sheet with a native ad
```

## 3. Look and feel

- Camera: black, white line icons, yellow accent (about `#FFCC00`) for the active mode, zoom and shutter.
- Other screens: white, dark navy text, back arrow and title on the left, light shadow under the bar.
- Rounded geometric sans-serif, medium to bold weight.
- Selected check circles are solid yellow. Locked-on ones are pale yellow. Unselected ones are grey outlines.
- PRO items carry a green corner badge with a crown.
- Options open as bottom sheets with a drag handle, centred title and a yellow tick on the selected row. Longer ones open as full screens.
- Dark theme: very dark navy background, white text, same yellow accents. The premium card does not change.
- Panels close with a cross on the left and confirm with a tick on the right.

## 4. Camera screen

### Layout, top to bottom

1. Six icons: camera settings, flash, file name, photos on map, switch camera, app settings.
2. Live preview.
3. Live stamp over the bottom of the preview, with a small "GPS Map Camera" logo above its right edge.
4. Zoom chips: `1x` (default), `2x`. The same two chips show on the front camera.
5. Mode strip: SHARE PHOTO, PHOTO (default), VIDEO, REPORTS.
6. Bottom row: Preview (round thumbnail), Edit Address, shutter, folder (named "Default"), Template. Long labels scroll sideways.
7. Banner ad under the bottom row. It was absent for much of the time and present after returning to the app and later in the second session. It pushes the controls up by about 169 px.

### Flash

One icon that cycles: off -> on -> auto -> torch (bulb icon) -> off. Found on: off.

### Camera settings panel

Opens over the top bar as a 3-column grid. Tapping outside closes it. "Found on" is this phone's value, not necessarily the factory default.

| Control | Values in tap order | Found on |
|---|---|---|
| Ratio | 4:3, 16:9 (fixed at 16:9 in VIDEO) | 4:3 |
| Grid | Off, 3X3, PHI, 4X4 | Off |
| Timer | Off, 3sec, 5sec | Off |
| Focus | Manual, Auto | Manual |
| Mirror | Off, On | Off |
| Sound | Off, On | Off |
| White Balance | opens a strip | None |
| Camera Level | Off, On | Off |
| Add Text | opens an editor | - |
| Video voice | Video with Voice, Video without Voice | With Voice |

After cycling, the timer label reads "TimerOff" without a space. That is a small bug in the reference app.

### White Balance

Bottom strip of thumbnails: None, Incandescent, Fluorescent, Daylight, Cloudy, Shade, Twilight. Cancel and confirm buttons.

### Add Text

Dims the camera and shows "Type Something" in the centre with the keyboard open. Tabs:

- **Color:** palette button plus swatches. White is selected.
- **BG Color:** palette button, "none", plus swatches.
- **Fonts:** chips that each show "GPS Map Camera" in that font. At least 3; the full list was not scrolled.
- **Style:** bold, italic, underline.
- **Alignment:** left, centre (selected), right.

**Select Color** sheet: colour square, hue slider, opacity slider, HEX field with a percentage, 5 preset swatches, Reset and Apply.

Placing, moving or resizing the text on the photo was not tested.

### Permission behaviour

- VIDEO asks for the microphone even when set to "Video without Voice".
- Dismissing that prompt shows a "Permission Denied" dialog whose only button is SETTINGS. Back and tapping outside do not close it. Geomark Lens should avoid this dead end and allow silent video without the microphone.
- Photos on map shows a message at the bottom: folder access required, with ALLOW.
- With folder access given, the map, the report pickers and photo Info still ask for general photo access. All of them worked after that prompt was dismissed, so Geomark Lens should not need the wider permission.

### Capture

- **PHOTO:** saves at once and stays on the camera. No result screen, and no ad after 2 captures.
- **SHARE PHOTO:** saves, then opens the Android share sheet at once. No ad on return.
- **VIDEO:** shutter becomes a white dot. While recording: red timer pill, stop, pause, and a button that takes a photo. All top icons except flash are dimmed. The stamp time shows seconds. After stopping it stays on the camera, with no ad.
- **Video without Voice:** records normally. The file still has an audio track, but every audio frame is the same size, so it is silent (inferred, not listened to).
- Files go to `DCIM/GPS Map Camera/Default`, for example `YYYYMMDD_HHMMSSAMByGPSMapCamera.jpg`. The real name has no underscore before "By", unlike the File Name preview.

### Leaving the app

Back on the camera opens a bottom sheet with a large native ad and "Tap here to exit app".

## 5. File Name

A preview box shows the resulting name, for example `YYYYMMDD_HHMMSSAM_ByGPSMapCamera.jpg`. Below it are parts with a check circle, an expand arrow and a handle icon (inferred: drag to reorder).

| Part | On | PRO | Options |
|---|---|---|---|
| Date and Time | Yes | | Date & Time (locked on), Day, Hour Minute Second (locked on), 24 Hour |
| Sequence Number | | | start number, value `1` |
| Custom Name 1 | Yes | Yes | text, `ByGPSMapCamera` |
| Custom Name 2 | | Yes | not opened |
| Custom Name 3 | | Yes | not opened |
| Full Address | | Yes | Address, City, State, Country |
| Latitude/Longitude | | Yes | Decimal, DMS |
| Plus Code | | | none |
| Time Zone | | | none |
| Note | | Yes | none |

Tapping a PRO badge shows "For customized file names, Upgrade to PRO" with CANCEL and PRO. PRO opens the paywall.

## 6. Templates

A vertical list of full-width cards with live data and a sample map picture. The active one has an orange title and left edge, plus a yellow pencil button that opens its editor. Native ad fixed at the bottom. There are no categories, and all seven templates are free. Tapping a card selects it at once. The "New" tag on Brand Stamp disappears after it is opened.

| # | Template | Layout |
|---|---|---|
| 1 | Universal Stamp (active) | Map square on the left; rounded dark box with large place name and flag, address, coordinates, date/time/zone, note |
| 2 | Time Stamp | No map. Large time, yellow divider, date and weekday, then place, address, coordinates, note |
| 3 | Brand Stamp ("New" tag) | Logo and brand name header, thin yellow line, then location lines. No map |
| 4 | Scan Location Stamp | Map, text, and a QR code on the right (contents not checked) |
| 5 | Classic Stamp | Like Universal but edge to edge, square corners, map joined to the text |
| 6 | Reporting Stamp | Like Universal with a green "Check In" label above the map |
| 7 | Compass Stamp | Compass dial with heading and "Facing ..." label, text, small map, plus bearing, altitude and magnetic field |

## 7. Template editors

Live stamp preview pinned at the top, scrolling list below, banner ad at the bottom. The arrow at the right opens the options. No save button was seen, so changes probably apply at once (inferred; no value was changed).

### Universal Stamp fields

"On" is this phone's state. Pale ticks look locked on (inferred).

| Field | On | Options |
|---|---|---|
| Map | Yes | Normal, Satellite (selected), Terrain, Hybrid |
| Short Address | Locked | none |
| Country Flag | Yes | none |
| Full Address | Yes | switches: City, State, Country, Pincode (all on) |
| Lat/Long | Locked | Decimal, Dec Degs (selected), Dec Degs Micro, Dec Mins, Deg Mins Secs, Dec Mins Secs, UTM, MGRS/USNG |
| Plus Code | | Accurate (selected), Concise (Recommended) |
| Date & Time | Yes | preset list, or a custom format (below) |
| Time Zone | Yes | `+0530`, `UTC +0530`, `GMT +0530`, `+05:30`, `UTC +05:30`, `GMT +05:30` (selected), zone name |
| Logo | | one image with an add button |
| Note | Yes | Notes screen: "Show note options on capture" switch (off), recent notes, + button, three-dot menu |
| Numbering | | Prefix, Suffix, Sequence Number, +1 / -1, Reset |
| Person Name | | text |
| Contact Number | | 4 phone icons, number, Add |
| Temperature | | °C, °F |
| Compass | | none |
| Magnetic Field | | none (μT) |
| Wind | | km/h, mph, m/s, kt |
| Humidity | | none (%) |
| Pressure | | hPa, mmHg, inHg |
| Altitude | | m, ft |
| Accuracy | | m, ft |
| Sound Level | | none (dB) |

Weather values showed zero or blank on this phone the whole time. The reason was not found.

**Date presets:** weekday with DD/MM/YYYY or MM/DD/YYYY; DD/MM, MM/DD, YYYY/MM/DD, dotted and compact (YYYYMMDD) forms; 2 or 4 digit years; no time, 24-hour, 12-hour, or 12-hour with seconds. The end of the list was not reached.

**Create Date & Time:** 16 slots in a 4 x 4 grid, each a drop-down for a part or separator, with a live preview, reset and "Save Format".

### Stamp Settings

| Setting | Options | Selected |
|---|---|---|
| Font | Sf ui Text, Sarabun, Roboto, Rubik, SF Display, Poppins, Brix Slab, Assistant, Source Serif Pro, Bariol | Sf ui Text |
| Color | background plus one colour per field. Picker: hue, opacity, HEX, 5 swatches, Reset, **Apply (PRO)** | Multiple |
| Size | Large, Medium, Small, Extra Small | Medium |
| Position | Top, Bottom | Bottom |
| Map Position | Left, Right | Left |
| Map Scale | slider with - and + | 78% |

### The other six, compared with Universal

| Template | Differences |
|---|---|
| Time Stamp | Map off. No Plus Code, Time Zone, Numbering, Magnetic Field, Wind, Humidity, Pressure, Accuracy, Sound Level or Map Position. Date & Time locked. Font Rubik |
| Brand Stamp | Fields: Brand Details, Map (off), Short Address, Country Flag, Full Address, Lat/Long, Date & Time, Time Zone, Note. No Map Position. Font Rubik |
| Scan Location | Fields: Map, Short Address, Country Flag, Full Address, Lat/Long, Date & Time, Note, QR Code (locked) |
| Classic | Same fields and settings as Universal |
| Reporting | Universal plus Reporting Tag (locked) |
| Compass | Universal plus Azimuth/Bearing (on), AQI, Orientation Label (on). Compass, Full Address and Date & Time locked. Compass Position replaces Map Position |

**Brand Details:** Brand Logo and Brand Name (locked on), Tagline, Service 1, Service 2, Avatar, Contact Name, Contact Number, Website.

**Reporting Tag:** free text with Add Tag, plus Check In (selected), Check Out, Clock In, Clock Out, Monitoring, Installation, Renovation And Restoration, Heavy Civil Construction, Infrastructure. The list may continue; it was not scrolled.

## 8. Reports

A menu of three cards with an illustration, title, description and arrow. A native ad sits between cards 1 and 2.

### Photo Report

- Page-style preview: date and time top right, yellow title band "Work report", faint map background, yellow frame, app logo at the bottom left.
- "Add photos" in the middle and a yellow + button. The picker takes up to 25 photos and shows a count such as (2/25).
- Photos sit two per row with date, time and an "Open in Google Maps" link, and a cross to remove each.
- Then: Save Photo, Save PDF, Share, WhatsApp.
- Leaving shows "Discard report?" with Keep Editing and Discard.
- Settings (gear): Logo, Company / Organization Name, Title (on, "Work report"), Date & Time (on, locked), Supervisor, Report By, Project Name, Remark. Native ad at the bottom.

### Before / After

- Report name, optional summary, then comparison groups. Each has a name, a Before slot (red tag), an After slot (green tag) and an optional description for each.
- "+ Add Comparison Group" button.
- Settings (gear): Logo, Company / Organization Name, Report Title (on), Prepared by. Native ad at the bottom.

### KMZ Report

- "Select Photos" screen with a "Reports" button at the top right. Shows an "Allow folder access" page until access is given. After that: photos grouped by date, Photos / Albums tabs, and an "Include route line" switch (off) that joins the photos with a line in Google Earth. Banner ad at the bottom.
- History: "No reports exported yet", with an ALLOW button for the `Documents/GPS Map Camera` folder. Native ad at the bottom.

Exporting, sharing and finished reports were not tested.

## 9. Settings

| Group | Item | Options | Found on |
|---|---|---|---|
| (top) | Go Premium card | | |
| General | Language | 19 languages, below | English |
| | App Theme | System Default, Light, Dark | Light |
| Camera | Photo Quality | High, Medium, Low | High |
| | Video Quality | UHD, FHD, HD, SD | HD |
| | Volume Button Action | Photo Capture, Volume, Zoom | Photo Capture |
| | Screen Tap Action | Focus, Photo Capture | Focus |
| | QR Code Detection | switch | Off |
| Stamp | Stamp Orientation ("New") | Automatic, Portrait, Landscape | Automatic |
| | Show App Logo | switch; turning it off is PRO | On |
| | Show Camera Indicator | switch | Off |
| Storage | Auto Save Original Photos | switch; keeps stamped and original | Off |
| Report after capture | Email Photo | Enable Instant Sharing, main recipient, CC, Subject, Content | Off |
| | Photo Report | opens the report | |
| | Share Photo | switch (inferred: shows SHARE PHOTO mode) | On |
| | Reports | switch; shows REPORTS on the camera | On |
| Help & Support | How to Use, FAQ, Video Tutorials | | |
| About | More Apps, Rate App, Share App, Privacy Policy, App Version | | 1.9.53 |

There is no Terms row; the privacy policy page mentions Terms of Service.

- **Languages:** English; Hindi, Kannada, Tamil, Marathi, Gujarati, Bengali (inside an "Indian Languages" group); Indonesian, Spanish, Vietnamese, Thai, Portuguese, Russian, French, Korean, German, Italian, Chinese, Malay. Each row shows the native and English names. No Arabic or Japanese.
- **How to Use:** 6 questions with step-by-step pictures. **FAQ:** search, category chips, about 18 questions. **Video Tutorials:** 8 YouTube links.
- **Rate App:** bottom sheet with a star mascot, 5 stars and "Rate us". **Share App:** Android share sheet.

## 10. Folders, gallery and viewer

- **My Files:** Phone Storage (on, locked) and Google Drive (not connected).
- **Phone Storage:** pick the save folder from Default, Site 1, Site 2. The + button opens "Add New Folder"; creating one is PRO.
- **Gallery:** grid button cycles 4, 5, 3 columns. Videos show their length.
- **Viewer:** black, date and time as title; Share, Delete, More. More: Copy to, Move to, Rename, Set as, Print, Info. Opening it from Preview adds a gallery button and a banner ad.
- **Info:** name, path, date taken, size, resolution, camera, and a photo location card with a small map.

## 11. Edit Address and Image on Map

**Edit Address**

- "Detected address" card (selected) and a "Saved addresses" list, empty on this phone. Top bar: video link, Help, and a menu with Import Locations and Export Locations.
- + opens the form: search, satellite map you drag under a pin, map type, full screen and locate buttons; Address name (not on the stamp); Address; City, State and Country (locked); coordinates with a copy button; Address radius slider from 25 m to 1000 m; Save Address.
- Leaving shows "Unsaved Changes" with Save & Exit, Discard Changes, Keep Editing.
- According to the FAQ, a saved address can only be used while the phone is inside its radius.

**Image on Map**

- Photos as round pins with a count when grouped. Tapping one opens an "Images" grid with the address at the bottom. Map types: Normal, Satellite, Terrain, Hybrid. No ad was seen.

## 12. Paywall and ads

### Paywall

Opened from File Name -> PRO badge -> PRO. No ad appeared on it. A seasonal sale banner ("20% off") is on top, then an Economical / Premium switch with Premium selected, then the feature list, price and "Purchase Now".

| Feature | Economical | Premium |
|---|---|---|
| Folder: create a location-wise folder | Yes | Yes |
| Change Colors: customise stamp | Yes | Yes |
| File Name: change file name | Yes | Yes |
| App Watermark: remove from stamp | Yes | Yes |
| Remove Ads | **No** | Yes |
| Price (crossed out) | ₹1,000 (₹1,200) | ₹1,300 (₹1,560) |
| Text | Pay Once, Lifetime Use. | Pay Once, Lifetime Ad-Free Use. |
| Colour | Blue | Yellow |

This matches the Geomark Lens plan of ₹999 without ad removal and ₹1,299 with it. No "Restore purchase" link was seen on this screen.

### Ad placement log

| Time | Where | Format |
|---|---|---|
| 10:25 | Opening the app, before the camera | Full-screen video. App-open position; the exact ad type is inferred |
| 10:31 | Camera, below the bottom row | Banner |
| 10:31 | File Name, bottom | Banner |
| 10:37 | Reports, between cards 1 and 2 | Native, card size |
| 10:38 | Photo Report settings, bottom | Native, small |
| 10:38:19 | Back from Photo Report settings | Interstitial |
| 10:39 | Before / After settings, bottom | Native, small |
| 10:39:37 | Back from Before / After settings | Interstitial |
| 10:40 | KMZ Select Photos, bottom | Banner |
| 10:40 | KMZ history, bottom | Native, small |
| 10:40:49 | Back from KMZ history | Interstitial |
| 10:41:35 | Back from Reports to the camera | Interstitial |
| 10:42 | Templates, bottom | Native, small |
| 10:44 | Template editor, bottom | Banner |
| 11:05 | How to Use, bottom | Banner |
| 11:05 | FAQ answer, bottom | Native, large with video |
| 11:06:44 | Back from FAQ | Interstitial |
| 11:07 | Video Tutorials, bottom | Native, large |
| 11:08 | Settings, bottom, only after returning from a sub-screen | Banner |
| 11:09:02 | Back from Email Photo | Interstitial |
| 11:10:28, 11:11:36, 11:12:45 | Back from option lists to Settings | Interstitial |
| 11:12 | Option lists, bottom | Banner |
| 11:13 | Language, bottom | Native, large with video |
| 11:14:27 | Back from Language | Interstitial |
| 11:17 | My Files, bottom | Banner |
| 11:18:34 | Returning from the system folder picker | Full-screen (inferred: app-open on resume) |
| 11:22:05 | Back from Phone Storage | Interstitial |
| 11:23 | Viewer opened from Preview, bottom | Banner |
| 11:23 | Edit Address, bottom | Native, small |
| 11:25:56 | Back from Edit Address | Interstitial |
| 11:30:24 | Discarding a Photo Report | Interstitial |
| 11:32:07 | Back from the KMZ picker towards the camera | Interstitial |
| 11:39 | Notes, bottom | Native, small |
| 11:42 | Stamp Color, bottom | Banner |
| 11:50:38, 11:53:10, 11:56:35, 11:59:52 | Back from a template editor | Interstitial |
| 12:03:30 | Back from Templates | Interstitial |
| 12:05:19 | Back from Settings | Interstitial |
| 12:06 | Exit sheet | Native, large |

**Frequency**

- Interstitials came when leaving a screen, never when opening one. Closing bottom sheets did not trigger them.
- In the first session it was exactly every second Back. The second session fits "about every second screen exit", but not every exit was counted.
- No ad came straight after taking a photo, sharing or recording.
- No minimum time gap could be confirmed, and the real skip time was not measured.

## 13. Not covered

- **First launch:** onboarding and first permission prompts. The app was already set up, and clearing its data was not allowed.
- **Purchases:** buying and restoring (deliberately not touched).
- **Sending or saving things:** report exports, email photo, import / export of addresses, saving an address, adding a note, logo or tag, Google Drive.
- **Switches seen but not tried:** QR Code Detection, Show Camera Indicator, Auto Save Original Photos, volume button and screen tap actions, stamp orientation. Their behaviour is taken from their labels.
- **Camera:** pinch zoom, tap to focus, landscape, and placing text on a photo.
- **Before / After photo picker**, and the KMZ Albums tab.
- **Lists not scrolled to the end:** date presets, Reporting Tag, Add Text fonts.
- The app in another language, and links that leave it (More Apps, tutorials).

## 14. State left on the phone

- **Test captures left in `DCIM/GPS Map Camera/Default`:** 3 photos (`20261231_111525AM`, `20261231_111550AM`, `20261231_111602AM`) and 2 videos (`20261231_111653AM`, `20261231_120653PM`), each followed by `ByGPSMapCamera`. All are dark.
- **Permissions added, as Prince approved:** microphone, and the "GPS Map Camera" folder only.
- Settings that were switched for testing were put back: Universal template, Video with Voice, PHOTO mode, Light theme, 4-column gallery.
- The "New" tag on Brand Stamp is gone because the template was opened.
- The temporary folder used by the test script was deleted.
