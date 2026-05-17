{
  description = "Reveal.js presentation framework and slide decks";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
      in
      {
        devShell = pkgs.mkShell {
          packages = with pkgs; [
            nodejsPackages_latest.nodejs
            (pkgs.nodejsPackages."live-server")
          ];

          shellHook = ''
            echo "🎬 Presentation server ready"
            echo "   Run: just run"
          '';
        };

        apps.default = flake-utils.lib.mkApp {
          drv = pkgs.writeShellApplication {
            name = "presentation";
            runtimeInputs = with pkgs; [
              nodejsPackages_latest.nodejs
              (pkgs.nodejsPackages."live-server")
            ];
            text = ''
              live-server --port=8765
            '';
          };
        };

        packages.default = pkgs.stdenv.mkDerivation {
          name = "slides";
          src = ./.;
          installPhase = "mkdir -p $out && cp -r . $out/";
        };
      }
    );
}
