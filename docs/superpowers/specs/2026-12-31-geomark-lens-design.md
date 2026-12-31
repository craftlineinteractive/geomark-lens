# Geomark Lens: design spec

Date: 31 Dec 2026. Status: approved by Prince on 31 Dec 2026, with the recommended choices in section 11.

Sources, in order of priority: Prince's request of 31 Dec 2026, then `docs/analysis/gps-map-camera-analysis.md` (the "reference app"). The reference is used for feature scope only. No name, icon, text, artwork or layout is taken from it.

## 1. Product

A Flutter camera app that stamps photos and videos with place, coordinates, time, weather and other details, using a choice of templates. It opens straight to the camera. There is no home page.

- App name: Geomark Lens. Application ID: `com.geomarklens.camera` (Android and iOS).
- Android first, Android 10 and up (minSdk 29), targetSdk 36. minSdk 29 means the app never needs a storage permission. The reference app's minimum is 32.
- Free with ads. Two one-time lifetime purchases, plus an upgrade from one to the other.

### Purchases

| | Free | Economical | Premium |
|---|---|---|---|
| Price set in Play Console | - | ₹999 | ₹1299 |
| Product ID | - | `economical_lifetime` | `premium_lifetime` |
| Premium features | No | Yes | Yes |
| Ads | Yes | **Yes** | **No** |

Upgrade: Economical owners, and only they, can buy `premium_upgrade` (₹300, one-time). Economical plus the upgrade equals Premium. The upgrade without Economical unlocks nothing.

Premium features: remove the app logo from stamps, custom stamp colours, custom file-name parts (three custom names, address, coordinates, note), new folders. All templates, fields and languages are free. The app always shows the price that the store returns.

Google refunds a purchase automatically if the app does not acknowledge it within three days, so acknowledgement is retried at every launch.

## 2. Look

Original design direction: a surveyor's field notebook. Calm neutral surfaces, one green for actions, one coral for recording and warnings.

| Token | Light | Dark |
|---|---|---|
| background | `#F6F7F4` | `#0E1412` |
| surface | `#FFFFFF` | `#18211E` |
| surfaceAlt | `#E9EDE8` | `#22302B` |
| textPrimary | `#14211C` | `#EEF3F0` |
| textSecondary | `#55645D` | `#A3B3AB` |
| primary | `#0B6E57` | `#4FC7A4` |
| onPrimary | `#FFFFFF` | `#06251C` |
| danger | `#C8402A` | `#FF8A73` |
| outline | `#C9D2CC` | `#36463F` |

- The camera screen is black in both themes, with primary `#4FC7A4`.
- Font: Manrope (Open Font License), bundled in the app. Scripts it lacks fall back to the phone's own fonts.
- Corners: 16 for cards and sheets, 12 for fields, full for chips and buttons. Spacing in steps of 4. Touch targets at least 48 x 48.
- Icons: Material Symbols, plus an original app icon: a map pin whose head is a camera aperture.
- Premium items carry a small "Pro" chip in primary colour.
- Text contrast at least 4.5:1. Every icon button has a spoken label.

## 3. Screens

40 screens. Each has light and dark versions. "States" are the named variations each mockup must show, after `default`.

| # | Folder / route name | Purpose | States |
|---|---|---|---|
| 01 | `splash` | Brand mark while ads and settings load, 3 s at most | |
| 02 | `onboarding` | 3 pages: stamp photos, choose a template, own your data | page2, page3 |
| 03 | `permission_setup` | Explains camera, then location, before the system prompts | location, camera_denied, location_denied, blocked |
| 04 | `camera` | Main screen | video_idle, recording, paused, share_photo, front, no_gps, offline, approximate_location, camera_denied, qr_found, grid_level, with_banner |
| 05 | `camera_quick_settings` | Ratio, grid, timer, focus, mirror, sound, white balance, level, text, video voice | video_mode |
| 06 | `white_balance` | Preset strip | |
| 07 | `add_text` | Text on the photo: colour, background, font, style, alignment | editing, placed |
| 08 | `color_picker` | Square, hue, opacity, HEX, swatches | locked |
| 09 | `file_name` | Ordered name parts with a live preview | expanded, locked |
| 10 | `templates` | Template list | with_ad |
| 11 | `template_editor` | Live preview, the fields of the chosen template, style | style_section, business, bearing |
| 12 | `stamp_options` | One sheet component for every field and style option | address_parts, coordinates, plus_code, date_time, time_zone, units, numbering, person, contact, logo, font, size, position, map_scale, tag |
| 13 | `date_format_builder` | Build a custom date and time format | |
| 14 | `notes` | Saved notes and "ask before capture" switch, edit and delete | empty, add, row_menu |
| 15 | `stamp_colors` | One colour per field plus background | locked |
| 16 | `brand_details` | Logo, name, tagline, services, contact, website | |
| 17 | `saved_addresses` | Detected and saved addresses, edit, delete, import, export | empty, menu, row_menu |
| 18 | `address_editor` | Map pin, search, address, radius 25 to 1000 m | offline, unsaved |
| 19 | `photo_map` | Photos as clustered pins | empty, offline, map_style |
| 20 | `cluster_photos` | Photos at one pin | |
| 21 | `folders` | Choose the save folder | new_folder, locked |
| 22 | `gallery` | Grid of one folder, 3 to 5 columns | empty, selecting |
| 23 | `media_viewer` | View, share, delete, more | video, more_menu, info, delete_confirm, rename |
| 24 | `reports_home` | Photo, Before / After and KMZ reports | with_ad |
| 25 | `photo_report` | Up to 25 photos; save as image or PDF, share | empty, discard |
| 26 | `report_details` | Logo, company, title, supervisor, author, project, remark | |
| 27 | `before_after` | Named comparison groups | filled |
| 28 | `kmz_report` | Choose photos, route line | selected |
| 29 | `report_history` | Finished reports | empty |
| 30 | `photo_select` | Shared picker over the app's own photos | selected |
| 31 | `settings` | All settings | premium_owner |
| 32 | `language` | 21 languages | rtl |
| 33 | `setting_options` | One component for theme, photo quality, video quality, volume button, screen tap, orientation | theme, video_quality, volume_button, screen_tap, orientation |
| 34 | `email_photo` | Recipient, CC, subject, content, on/off | enabled |
| 35 | `how_to_use` | Guide list | |
| 36 | `guide_article` | One guide with steps | |
| 37 | `faq` | Search and categories | no_results |
| 38 | `faq_answer` | One answer | with_ad |
| 39 | `legal` | Privacy Policy or Terms of Use | terms, offline |
| 40 | `paywall` | Economical and Premium | economical, owned_economical, economical_upgrade, owned_premium, pending, store_error |

Rate App and Share App open the system's own screens. Google's review rules forbid asking for an opinion first, so there is no star sheet.

## 4. Camera

- Top bar: quick settings, flash (off, on, auto, torch), file name, photo map, switch camera, settings.
- Modes: SHARE, PHOTO (default), VIDEO, REPORTS. Bottom row: last photo, address, shutter, folder, template.
- Zoom by chips and pinch. Tap follows the Screen Tap Action setting.
- PHOTO saves and stays on the camera. SHARE saves and opens the share sheet. VIDEO has pause, resume, stop and a still photo while recording.
- Quick settings: ratio 4:3 (default) or 16:9; grid Off, 3x3, Phi, 4x4; timer Off, 3 s, 5 s; focus Auto (default) or Manual; mirror, sound, level On or Off; video With voice or Without voice; white balance Auto, Incandescent, Fluorescent, Daylight, Cloudy, Shade, Twilight.
- File name parts, in user order: date and time (always on), sequence number, three custom names, address, coordinates, plus code, time zone, note. Default: date and time, then `GeomarkLens`.
- The stamp in the preview, the saved photo and the video come from the same drawing code, so they match.
- Photos keep GPS, date and orientation in their EXIF data.
- Files are saved to `DCIM/Geomark Lens/<folder>/`. If the app is closed while saving, no half-written file is left visible.
- Quality: photo High (full size, JPEG 95), Medium (longest side 3000, 88), Low (longest side 2000, 80). Video UHD, FHD, HD, SD; the default is FHD, and sizes the phone lacks are hidden.

### Permissions

| Permission | Asked when | If refused |
|---|---|---|
| Camera | First launch, after an explanation | Camera area shows the reason and Try again or Open settings. Gallery, reports and settings still work |
| Location while in use | First launch, after an explanation | Capture works. The stamp uses a saved address, or shows date and notes only |
| Microphone | Only on starting a video **with** voice, or turning on the Sound Level field | "Record without voice" is offered at once |

No storage, photos, contacts or notification permission. After a reinstall Android no longer lets the app list its older files, so the gallery explains this and offers the system photo picker.

### Connection and location states

| State | Behaviour |
|---|---|
| Offline | Capture works. Coordinates, time and sensors are stamped. Address and weather are left out, or reused if fetched within 50 m and 30 minutes. A map drawing without streets replaces the map image |
| No GPS yet | "Finding location" on the stamp. Capture is allowed and the stamp says "Location unavailable" |
| Location switched off | Banner with a button to turn it on |
| Approximate only | Stamp shows accuracy; one tap asks for precise |
| Mock location | The stamp shows "Simulated location" |

## 5. Templates

Seven original layouts, drawn by one painter.

| ID | Name | Layout | Special fields |
|---|---|---|---|
| `surveyCard` | Survey Card | Floating card; text left, round-cornered map right, thin green rule under the place name | |
| `clock` | Clock | Time as the largest text on its own row; date as a chip; place below; no map by default | |
| `business` | Business | Logo and name in a coloured footer strip, location lines above it | Brand details |
| `scan` | Scan | QR code left that opens the location in a maps app, text right, no map | QR |
| `strip` | Strip | Full-width bar, two columns split by a vertical rule, map as a circle at the start | |
| `checkpoint` | Checkpoint | Tab-shaped tag on top of the card with the tag text and capture number | Reporting tag |
| `bearing` | Bearing | Half-circle compass arc across the top, heading in the middle, text below | Bearing, orientation label, AQI |

- Fields: map, short address, country flag, full address (city, state, country, postcode), coordinates, plus code, date and time, time zone, logo, note, numbering, person name, contact number, temperature, compass, magnetic field, wind, humidity, pressure, altitude, accuracy, sound level, bearing, orientation label, air quality, QR, reporting tag.
- Always on: short address and coordinates, except when location is unavailable.
- Coordinates: decimal, decimal degrees, decimal with N/S/E/W, degrees and decimal minutes, degrees minutes seconds, compact DMS, UTM, MGRS.
- Plus code: full or short. Units: °C/°F; km/h, mph, m/s, kt; hPa, mmHg, inHg; m/ft.
- Date and time: 24 presets plus the builder. Time zone: 7 forms.
- Style: font (10 open-licence fonts), colour per field, size (4), position top/bottom, map side, map scale 50 to 150%.
- A missing value hides its row. It never shows 0 or a dash.
- Reporting tags: Arrived, Leaving, Shift start, Shift end, Inspection, Installation, Repair, Delivery, plus the user's own.
- Defaults: Survey Card, map on (right, 100%), full address, date and time, time zone `GMT +HH:MM`, coordinates in decimal degrees, medium size, bottom.
- Coordinates use Western digits in every language.

## 6. Settings

| Group | Items |
|---|---|
| Top | Go Premium, or the owned plan |
| General | Language, App Theme (System, Light, Dark) |
| Camera | Photo Quality, Video Quality, Volume Button Action (Capture, Volume, Zoom), Screen Tap Action (Focus, Capture), QR Code Detection |
| Stamp | Stamp Orientation (Automatic, Portrait, Landscape), Show App Logo (off needs either plan), Show Camera Indicator |
| Storage | Auto Save Original Photos |
| After capture | Email Photo, Photo Report, Show Share mode, Show Reports mode |
| Help | How to Use, FAQs |
| About | Rate App, Share App, Privacy Policy, Terms of Use, Ad privacy choices (only where required), Restore purchases, App version |

Show Camera Indicator is off by default. When on, a small dot and label at the top of the preview show that the camera is live, and turn coral while recording. This meaning is assumed: the reference app's switch was seen but not tried. See decision 7.

Prince's two themes are Light and Dark. "System" is a third choice that follows the phone.

Languages (21): English, Hindi, Kannada, Tamil, Marathi, Gujarati, Bengali, Indonesian, Spanish, Vietnamese, Thai, Portuguese, Russian, French, Korean, German, Italian, Chinese (Simplified), Malay, Arabic, Japanese. Arabic is right-to-left. Machine-drafted translations need a speaker's review before release.

## 7. Ads

Checked on 31 Dec 2026 against AdMob's interstitial, app-open, banner and native guidance.

| Format | Where |
|---|---|
| App open | On the splash screen at cold start, and on return after at least 30 s away. At most once per 10 minutes |
| Interstitial | Between screens, after leaving a screen |
| Banner | Camera, file name, template editor, colours, folders, option lists, photo select, how to use, settings, media viewer |
| Native | Templates, reports home, report details, report history, saved addresses, notes, language, FAQ answer |

All timing sits in one file, `AdPolicy`: `actionsPerInterstitial = 3`, `minInterstitialGapSeconds = 45`, `appOpenMinAwaySeconds = 30`, `appOpenGapMinutes = 10`. An "action" is a completed step: leaving a screen, a saved photo or a finished report.

### Differences from the reference, and why

| Reference app | Geomark Lens | Reason |
|---|---|---|
| Interstitial about every second Back | Every third action, 45 s apart | AdMob's limit is one per two actions. Starting at 3 leaves room for error; it is one number to change to 2 |
| Full-screen ad at launch | App-open ad over the splash only | AdMob does not allow interstitials on launch and wants app-open ads shown before the user can interact |
| Banner touching the camera buttons | Banner in a fixed slot, 24 dp below the buttons | AdMob warns against banners next to buttons |
| Native ad in the exit sheet | No exit sheet and no ad | Interstitials on exit are not allowed. An ad beside an Exit button also invites accidental taps |
| | No ads on splash (other than app-open), onboarding, permissions, paywall, legal, while recording, or before a share sheet | Avoids surprise ads |

- Consent: Google's UMP form runs at every launch, and no ad is requested until `canRequestAds()` is true.
- Google's test IDs are used until Prince supplies real ones. A release build without real IDs fails.
- Coming back from a system screen the app opened itself (share sheet, permission prompt, photo picker, mail, purchase) never shows an app-open ad.
- An interstitial that is not already loaded is skipped, never waited for.
- Premium owners never load an ad or the ad SDK's requests.

## 8. Maps, addresses and weather

A stamp stores a map picture and an address inside a photo for good, so the provider must allow that.

| Provider | Cost (31 Dec 2026) | Storing in photos | Satellite |
|---|---|---|---|
| **Geoapify** | Free 3,000 credits a day, commercial use allowed; then $59 a month for 10,000 a day | Allowed, with credit to OpenStreetMap and Geoapify | No |
| Google Maps Platform | Static map $2 per 1,000 after 10,000 free a month; for India-billed accounts $0.60 after 70,000. Geocoding $5 per 1,000 after 10,000 | Addresses with photos: yes. Map pictures: general terms forbid caching and storing, and no exception was found | Yes |
| Stadia Maps | $20 a month and up. A storable map costs 2,000 credits, about $0.04 to $0.06 each | Allowed, up to 5,000 copies per image | On the $80 plan |
| Mapbox | Static map free to 50,000 a month, then $1 per 1,000 | No permission found | Yes |
| MapTiler | Paid plan needed for commercial use | Terms prohibit storing static images | Yes |

**Recommendation: Geoapify** for the stamp map, address lookup, search and the in-app maps. One stamp refresh costs about 5 credits (map about 4, address 1), so the free plan covers about 600 a day before in-app map viewing. The app refreshes only after moving 50 m or 30 minutes.

- Google's address service must not be used beside a non-Google map, so the address and map come from the same provider.
- Map styles: Street, Light, Dark, Classic (`osm-bright`, `positron`, `dark-matter`, `osm-carto`). There is **no satellite view** in this option. See decision 1.
- Credit line drawn on the stamp's map: "© OpenStreetMap contributors · Geoapify", plus "OpenMapTiles" for styles that need it.
- **Weather: OpenWeather.** The free plan allows 60 calls a minute and 1,000,000 a month, permits commercial use, needs credit, and includes air quality. The next plan is $40 a month. Open-Meteo's free plan is non-commercial, and it counts apps with ads as commercial.
- Providers sit behind interfaces, so changing one does not touch the screens.
- API keys do not ship in the app. A small Cloudflare Worker (`server/`) holds them, limits each device and caches nothing personal.

## 9. Privacy

- No account, no analytics, no location history. Photos never leave the phone unless the user shares them.
- Location is sent, rounded to 5 decimals, only to fetch the map, address and weather.
- A privacy policy, terms and the Play data-safety form must name AdMob, Geoapify, OpenWeather and Cloudflare.

## 10. Not in version 1

Google Drive sync, video tutorials, More Apps, landscape-specific layouts beyond rotating the stamp, tablets-first design. The reference has the first three, but Prince's list does not. iOS work is listed below.

**What iOS would add:** a Swift camera module, Photos add-only permission, App Tracking Transparency prompt, App Store products, a Mac with Xcode, and an Apple developer account. Volume-button capture is limited by Apple's rules.

## 11. Decisions for Prince

Prince approved the recommendations on 31 Dec 2026. The look (5) is judged on the first four mockups. The meaning of the camera indicator (7) can still be corrected.

| # | Question | Recommendation |
|---|---|---|
| 1 | Satellite map in stamps? | Start without it on Geoapify. Google has it, but ask Google in writing first whether stamped photos are allowed |
| 2 | How often should full-screen ads show? | Every 3 actions to start, then 2 if the AdMob account stays healthy |
| 3 | Economical owners who later want Premium: pay ₹1299 again, or a ₹300 upgrade? | **Approved:** a ₹300 one-time upgrade, `premium_upgrade` |
| 4 | Use a small server to hide API keys? | Yes. Cloudflare's free plan is likely enough at the start; check its current limits when signing up |
| 5 | Is the field-notebook look right? | Decide on the first four mockups before the rest are drawn |
| 6 | Include Google Drive sync? | Leave out of version 1 |
| 7 | What should Show Camera Indicator do? | A small "camera is live" dot on the preview, as in section 6 |

## 12. What Prince must set up

1. Permission to run `git init`, with `docs/analysis/screenshots/` ignored.
2. Accept the Android SDK licences: `flutter doctor --android-licenses`.
3. Optional: upgrade Flutter to 3.47 or newer. The plan works with the installed 3.44.9 by using package versions that support it.
4. Google Play Console account. A personal account made after 13 Nov 2023 must run a closed test with 12 testers for 14 days in a row.
5. In Play Console: a payments profile and the three products with the IDs above.
6. AdMob account, app ID, one ad unit per format, a consent message, and `app-ads.txt` on a website.
7. Geoapify, OpenWeather and Cloudflare accounts and keys.
8. An upload signing key, kept safe outside the project.
9. A web address for the privacy policy and terms, a support email, and a legal check of both texts.
10. A speaker to check each translation.

## Sources

[AdMob interstitials](https://support.google.com/admob/answer/6201362?hl=en) · [AdMob app open](https://support.google.com/admob/answer/9341964?hl=en) · [AdMob banners](https://support.google.com/admob/answer/6275345?hl=en) · [AdMob native](https://support.google.com/admob/answer/6329638?hl=en) · [AdMob test ads](https://developers.google.com/admob/android/test-ads) · [UMP consent](https://developers.google.com/admob/flutter/privacy) · [Better Ads](https://support.google.com/googleplay/android-developer/answer/12271244?hl=en) · [Target SDK](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en) · [Billing deprecation](https://developer.android.com/google/play/billing/deprecation-faq) · [Photo permissions](https://support.google.com/googleplay/android-developer/answer/14115180) · [Closed testing](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) · [In-app review](https://developer.android.com/guide/playcore/in-app-review) · [Google Maps prices](https://developers.google.com/maps/billing-and-pricing/pricing) · [India prices](https://developers.google.com/maps/billing-and-pricing/pricing-india) · [Google Maps terms](https://cloud.google.com/maps-platform/terms) · [Service terms](https://cloud.google.com/maps-platform/terms/maps-service-terms) · [Geoapify static maps](https://www.geoapify.com/static-maps-api/) · [Geoapify prices](https://www.geoapify.com/pricing/) · [Geoapify addresses](https://www.geoapify.com/reverse-geocoding-api/) · [Stadia terms](https://stadiamaps.com/terms-of-service/) · [Stadia prices](https://stadiamaps.com/pricing/) · [Mapbox prices](https://www.mapbox.com/pricing) · [MapTiler terms](https://www.maptiler.com/terms/cloud/) · [OpenWeather prices](https://openweathermap.org/price) · [OpenWeather licence](https://openweathermap.org/guide) · [Open-Meteo terms](https://open-meteo.com/en/terms) · [CameraX releases](https://developer.android.com/jetpack/androidx/releases/camera)
