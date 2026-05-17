default: run

# Start live-reload presentation server
run:
	npx live-server --port=8765

# Build/serve via Nix
nix:
	nix run .#default

# Enter Nix dev shell
shell:
	nix develop

# Clean generated files
clean:
	find . -name .DS_Store -delete
	find . -name '*.swp' -delete
