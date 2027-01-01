# New Zealand Sky Cams

One page with public cameras the length of New Zealand (highway, volcano, ski field, surf, harbour,
scenic), plus current conditions per region and satellite and rain radar loops. Static site, no
build step, no server code, no API keys. It is the New Zealand sibling of `../oahu-cams`.

## Run it

The page has to be served over http (opening `index.html` from Finder won't load everything):

```bash
cd nz-cams && python3 -m http.server 8778
```

Then open http://localhost:8778.

## What's on the page

- **Map**: every camera as a dot, colored by region. Tap a dot to open that camera. Picking a
  region zooms the map to it.
- **Conditions**: temperature, wind and sky for twelve regions. These are Open-Meteo weather-model
  estimates for each region's main town, not station readings (MetService has no free public feed a
  web page can read). Winds use the local names: Nor'wester, Southerly, Sou'wester and so on.
- **Satellite**: Himawari-9 from the Japan Meteorological Agency, true colour by day and infrared
  at night. Tap it for a loop of the last three hours.
- **Rain radar**: RainViewer's composite of the MetService radars. Tap it for a map you can zoom,
  looping the last two hours. No colour means no rain.
- **Cameras**: grouped by region from north to south. Mountain, coast and scenic views come first,
  then highway cams. Only tiles on screen refresh, and nothing refreshes while the tab is hidden.
- **Viewer**: tap a tile for the large image. Use ← / → to step through the cameras.
- **☆ Star** cameras to build your own short list. Stars are saved in this browser only.

## Where the cameras come from

| File | Source | Notes |
|---|---|---|
| `data/traffic.json` | NZTA Waka Kotahi highway cameras | Generated from NZTA's public camera list; images at `trafficnz.info/camera/NNN.jpg`, new image about every minute |
| `data/volcano.json` | GeoNet volcano cameras | Whakaari, Tongariro, Ngāuruhoe, Ruapehu, Taranaki; new image about every 10 min |
| `data/other.json` | Ski field, surf, harbour, council and community cams | Mixed: JPG snapshots, YouTube live streams, and link-only cams |

## Updating the camera list

`data/cams.js` is generated. Edit the JSON files, then rebuild:

```bash
python3 tools/build_cams.py
```

NZTA marks each camera online or offline in its list. Download the list again (picks up new
cameras and current offline flags) and rebuild:

```bash
python3 tools/build_cams.py --refresh
```

## Hosting it

Any static host works (GitHub Pages, Netlify, Cloudflare Pages). Every camera URL is https, so the
page works when served over https.
