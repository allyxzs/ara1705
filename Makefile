.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1705 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1705 demo

grafico:
	./bin/ara1705 grafico assets/grafico.svg

serve:
	./bin/ara1705 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1705 grafico /tmp/ara1705-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1705-grafico-check.svg
	./bin/ara1705 demo > /dev/null
	./bin/ara1705 plan exemplo/plano.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
