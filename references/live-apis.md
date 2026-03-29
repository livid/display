# Live Data API Reference

When a `/display` query needs real-time data, fetch it before generating HTML.

## General Approach

1. Identify what live data the query needs
2. Use `web_fetch` or `exec` (curl) to hit a free/public API
3. Parse the JSON response
4. Embed the data directly into the HTML template

## Common Free APIs (no key required)

### Tides — NOAA CO-OPS
```
https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?begin_date=YYYYMMDD&end_date=YYYYMMDD&station=STATION_ID&product=predictions&datum=MLLW&units=english&time_zone=lst_ldt&format=json&interval=h
```
- Station lookup: https://tidesandcurrents.noaa.gov/stations.html
- Common stations: 9414290 (San Francisco), 9414131 (Half Moon Bay), 9410660 (LA), 8518750 (NYC/Battery)
- Products: `predictions`, `water_level` (observed), `hi_lo` (high/low only)

### Weather — Open-Meteo
```
https://api.open-meteo.com/v1/forecast?latitude=LAT&longitude=LON&hourly=temperature_2m,precipitation_probability,weathercode&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&temperature_unit=fahrenheit&timezone=auto
```

### Stocks — Yahoo Finance (via query1)
```
https://query1.finance.yahoo.com/v8/finance/chart/TICKER?range=1d&interval=5m
```

### Crypto — CoinGecko
```
https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true
https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=7
```

### Earthquakes — USGS
```
https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson
```

### Exchange Rates — Open Exchange Rates (free tier)
```
https://open.er-api.com/v6/latest/USD
```

### Air Quality — Open-Meteo
```
https://air-quality-api.open-meteo.com/v1/air-quality?latitude=LAT&longitude=LON&hourly=us_aqi,pm10,pm2_5
```

### Astronomy — Sunrise-Sunset.org
```
https://api.sunrise-sunset.org/json?lat=LAT&lng=LNG&formatted=0&date=YYYY-MM-DD
```

## Geocoding (for location queries)

Use Open-Meteo geocoding to resolve city names to coordinates:
```
https://geocoding-api.open-meteo.com/v1/search?name=CITY_NAME&count=1
```

## Tips

- Always include source attribution in the footer (e.g., "Source: NOAA Tides & Currents API")
- Show a badge like "LIVE" or "NOAA LIVE" in the header when using real-time data
- Include the generation timestamp
- If an API fails, note "Data unavailable" gracefully in the chart rather than erroring
- For time-series data, prefer hourly intervals to keep charts readable
