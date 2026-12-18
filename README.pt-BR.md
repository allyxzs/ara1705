# ARA 1705 — Marathon Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1705 logo">

> Dezesseis semanas de estrada, mapeadas milha a milha até o dia da prova.

## O que faz

Monta o bloco de maratona semana a semana: fases de base, construção, pico e polimento, crescimento gradual de volume com semanas de alívio, progressão do longão e três semanas de taper até a prova.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, determinística)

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

## Como rodar

```console
./bin/ara1705 serve        # http://127.0.0.1:17050
./bin/ara1705 plan exemplo/plano.json
./bin/ara1705 grafico assets/grafico.svg
make check
```

Só local: o servidor escuta em `127.0.0.1:17050`. Sem rede externa, sem telemetria, sem dependências — só biblioteca padrão. A interface web é trilíngue completa (seletor EN/PT/ES, preferência salva no navegador, inglês por padrão).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1705","porta":17050}` · `GET /api/demo` · `POST /api/plan` com o JSON de exemplo.

## Testes

`make check` roda a suíte de testes (incluindo cobertura trilíngue de UI/READMEs), regenera o gráfico e confere byte a byte, e executa a demo e o comando principal no exemplo incluído.

## Privacidade

Tudo roda na sua máquina. Seus dados nunca saem de `127.0.0.1`; a única preferência guardada é o idioma da interface no localStorage.

## Limites honestos

Os dados da demo são fictícios e determinísticos. As fórmulas estão documentadas no código e são intencionalmente simples; trate as saídas como estimativas de planejamento.

⚠️ Auxílio de planejamento, não substitui treinador nem avaliação médica. Adapte a carga ao seu corpo e busque orientação profissional em caso de dúvida.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
