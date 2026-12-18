# ARA 1705 — Marathon Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1705 logo">

> Dieciséis semanas de carretera, mapeadas milla a milla hasta el día de la carrera.

## Qué hace

Arma el bloque de maratón semana a semana: fases de base, construcción, pico y taper, crecimiento gradual de volumen con semanas de descarga, progresión de la tirada larga y tres semanas de taper hasta la carrera.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (sin conexión, determinista)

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

## Cómo ejecutarlo

```console
./bin/ara1705 serve        # http://127.0.0.1:17050
./bin/ara1705 plan exemplo/plano.json
./bin/ara1705 grafico assets/grafico.svg
make check
```

Solo local: el servidor escucha en `127.0.0.1:17050`. Sin red externa, sin telemetría, sin dependencias — solo biblioteca estándar. La interfaz web es trilingüe completa (selector EN/PT/ES, preferencia guardada en el navegador, inglés por defecto).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1705","porta":17050}` · `GET /api/demo` · `POST /api/plan` con el JSON de ejemplo.

## Pruebas

`make check` ejecuta la suite de pruebas (incluida la cobertura trilingüe de UI/READMEs), regenera el gráfico y lo compara byte a byte, y corre la demo y el comando principal con el ejemplo incluido.

## Privacidad

Todo corre en tu máquina. Tus datos nunca salen de `127.0.0.1`; la única preferencia guardada es el idioma de la interfaz en localStorage.

## Límites honestos

Los datos de la demo son ficticios y deterministas. Las fórmulas están documentadas en el código y son intencionalmente simples; trata las salidas como estimaciones de planificación.

⚠️ Ayuda de planificación, no sustituye entrenador ni evaluación médica. Adapta la carga a tu cuerpo y busca orientación profesional ante dudas.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
