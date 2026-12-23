It says "fuck off" to screenshot notifications triggered by screenshots made using GNOME screenshot utility.

## Nix / Flake

```nix
inputs.fuck-screenshot.url = "github:MasterZack69/fuck-screenshot";

# environment.systemPackages or home.packages
inputs.fuck-screenshot.packages.${pkgs.stdenv.hostPlatform.system}.default
```

Binary cache (leave `inputs.nixpkgs.follows` unset for cache hits):

```nix
nix.settings = {
  extra-substituters = [ "https://masterzack69.cachix.org" ];
  extra-trusted-public-keys = [
    "masterzack69.cachix.org-1:bY93ObKV50q1i4YAv3ZevSFIa5+t5qjnX8k4KpJMCac="
  ];
};
```

Or install into `~/.local/share/gnome-shell/extensions` with `nix run github:MasterZack69/fuck-screenshot`.
