# Location, Map and Weather Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Outline.** Files, interfaces and tests are fixed here. Add the step-by-step detail with superpowers:writing-plans right before starting, after re-checking package versions and rules.

**Goal:** Fill the stamp with real location, address, map, weather and sensor values.

**Architecture:** One `StampDataSource` merges small sources. Network calls go through a Cloudflare Worker that holds the keys. Each source can fail without stopping the others or the capture.

**Tech Stack:** geolocator, sensors_plus, connectivity_plus, http, flutter_map 8.4.0, mgrs_dart, open_location_code, sqflite; Cloudflare Worker in TypeScript; Geoapify; OpenWeather.

**Spec:** `docs/superpowers/specs/2026-12-31-geomark-lens-design.md`, sections 4, 5 and 8. Decision 1 (satellite) and decision 4 (server) must be settled first. Interfaces come from Task 3 of the [screens plan](2026-12-31-02-screens.md).

## Global Constraints

- Everything in the screens plan's Global Constraints, except its ban on permissions and network calls.
- API keys exist only in the Worker's secrets. The app has only the Worker's address.
- Refresh map, address and weather only after moving 50 m or after 30 minutes.
- Credit "© OpenStreetMap contributors · Geoapify" on every map; add "OpenMapTiles" where the style needs it.
- Only coordinates rounded to 5 decimals leave the phone. Coordinates are never written to a log.

## Review Focus

1. A slow or failed network must never delay the shutter (Task 5).
2. An address fetched somewhere else must not be printed after moving (Task 3).
3. Places with no street address, such as sea or farmland, must show coordinates and no blank rows (Task 3).
4. Crossing the 180° line and the poles must format correctly (Task 1).
5. A phone without a compass or pressure sensor must hide those rows (Task 4).

---

### Task 1: Coordinate formats

File: `lib/domain/coordinate_formatter.dart`. Interface: `String formatCoordinates(GeoPoint p, CoordinateFormat f)`, `String plusCode(GeoPoint p, {required bool short})`.

Tests use published reference points for all 8 formats, plus south and west values, 0,0, 180°, rounding from 59.999 seconds, and latitudes where UTM does not apply (falls back to decimal degrees). Digits are Western in Arabic.

### Task 2: Location source

File: `lib/data/location/location_source.dart`. Interface: `Stream<LocationState> watch()` with `searching, fixed, approximate, off, denied`. Tests: each state of spec section 4; mock location is flagged; updates stop when the camera closes.

### Task 3: Worker and clients

Files: `server/src/index.ts`, `server/test/index.test.ts`, `lib/data/remote/{geo_client,weather_client}.dart`, `lib/data/remote/place_cache.dart`.

Endpoints: `GET /v1/reverse`, `/v1/search`, `/v1/map`, `/v1/tiles/{style}/{z}/{x}/{y}`, `/v1/weather`.

```dart
abstract interface class MapProvider { Future<MapImage> stampMap(GeoPoint p, MapStyle s, int size); TileSource tiles(MapStyle s); }
abstract interface class AddressProvider { Future<Address?> reverse(GeoPoint p, String lang); Future<List<PlaceResult>> search(String q, String lang); }
abstract interface class WeatherProvider { Future<Weather?> current(GeoPoint p); }
```

Tests: a key never appears in a response or log; more than 60 calls a minute from one device returns 429; invalid coordinates return 400; provider errors return no data, not an exception; cache is used within 50 m and 30 minutes and not outside.

### Task 4: Sensors

Compass, magnetic field, altitude, accuracy, pressure, sound level. Tests: heading 359 to 1 does not swing through 180; true north correction; missing sensors give null; sound level asks for the microphone only when the field is turned on.

### Task 5: Merge into StampDataSource

Tests: with every remote source hanging, a photo is saved within 1 second using what is known; offline shows the drawing without streets; a saved address is used only inside its radius, and the nearest one wins when several match.

### Task 6: Saved addresses and address editor

Store in sqflite. Import and export as a JSON file through the system file picker. Tests: export then import gives the same list; a damaged file shows an error and changes nothing; importing does not create duplicates.
