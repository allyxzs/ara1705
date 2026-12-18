# ARA 1705 — Marathon Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1705 logo">

> Sixteen weeks of road, mapped mile by mile to race day.

## What it does

Builds a marathon block week by week: base, build, peak and taper phases, gradual mileage growth with cutback weeks, long-run progression and a three-week taper into race day.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, deterministic)

```console
$ ./bin/ara1705 demo
week  1  base   total 40 km  long run 17.1 km
week  2  base   total 43.6 km  long run 18.6 km
week  3  base   total 47.5 km  long run 20 km
week  4  base   total 38 km  long run 16.7 km  (cutback)
week  5  build  total 45.6 km  long run 22.7 km
week  6  build  total 49.7 km  long run 23.9 km
week  7  build  total 54.2 km  long run 25.1 km
week  8  build  total 43.4 km  long run 20.5 km  (cutback)
week  9  build  total 52.1 km  long run 27.5 km
week 10  build  total 56.8 km  long run 28.6 km
week 11  build  total 61.9 km  long run 29.8 km
week 12  peak   total 49.5 km  long run 24.1 km  (cutback)
week 13  peak   total 59.4 km  long run 32 km
week 14  taper  total 44.6 km  long run 19.8 km
week 15  taper  total 32.7 km  long run 14.4 km
week 16  taper  total 20.8 km  long run 8 km
peak week 61.9 km | block total 739.8 km | longest 32 km | race week 20.8 km
```

## Run it

```console
./bin/ara1705 serve        # http://127.0.0.1:17050
./bin/ara1705 plan exemplo/plano.json
./bin/ara1705 grafico assets/grafico.svg
make check
```

Local only: the server binds to `127.0.0.1:17050`. No network calls, no telemetry, no dependencies — standard library only. The web UI is fully trilingual (EN/PT/ES selector, preference saved in your browser, English by default).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1705","porta":17050}` · `GET /api/demo` · `POST /api/plan` with the example JSON.

## Tests

`make check` runs the test suite (including trilingual UI/README coverage), regenerates the chart and diffs it byte-for-byte, and runs the demo plus the main command on the bundled example.

## Privacy

Everything runs on your machine. Your data never leaves `127.0.0.1`; the only stored preference is the UI language in localStorage.

## Honest limits

Deterministic demo data is fictional. Formulas are documented in the code and intentionally simple; treat outputs as planning estimates.

⚠️ A planning aid, not a coach or medical advice. Adapt load to your body and seek professional guidance when in doubt.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
