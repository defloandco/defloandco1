.PHONY: help local-run build lint clean

local-run:
	npm run dev

build:
	npm run build

lint:
	npm run lint

clean:
	rm -rf .next out
	@echo "Clean complete."
