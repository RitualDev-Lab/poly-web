import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");

const SITE_URL = "https://poly.ritualdev.in";
const HUB_URL = "https://ritualdev.in";
const REPO_URL = "https://github.com/RitualDev-Lab/poly";
const VERSION = "0.7.2";
const TODAY = new Date().toISOString().slice(0, 10);

const ECOSYSTEMS = [
  // Language & Application Runtimes
  {
    id: "npm",
    name: "npm",
    category: "Language & Application Runtimes",
    purl: "pkg:npm/<name>@<version>",
    registry: "https://registry.npmjs.org",
    command: "poly add npm:zod",
    summary: "JavaScript and TypeScript packages from the npm registry.",
  },
  {
    id: "jsr",
    name: "JSR",
    category: "Language & Application Runtimes",
    purl: "pkg:jsr/@<scope>/<name>@<version>",
    registry: "https://jsr.io",
    command: "poly add jsr:@std/path",
    summary: "TypeScript-first JavaScript registry packages.",
  },
  {
    id: "pypi",
    name: "PyPI",
    category: "Language & Application Runtimes",
    purl: "pkg:pypi/<name>@<version>",
    registry: "https://pypi.org",
    command: "poly add pypi:fastapi",
    summary: "Python wheels and source distributions via PyPI.",
  },
  {
    id: "conda",
    name: "Conda",
    category: "Language & Application Runtimes",
    purl: "pkg:conda/<name>@<version>",
    registry: "https://anaconda.org",
    command: "poly add conda:numpy",
    summary: "Cross-platform data science and Python/C++ packages via Conda.",
  },
  {
    id: "cargo",
    name: "Cargo (crates.io)",
    category: "Language & Application Runtimes",
    purl: "pkg:cargo/<name>@<version>",
    registry: "https://crates.io",
    command: "poly add cargo:serde",
    summary: "Rust crates with Cargo.toml and Cargo.lock sync.",
  },
  {
    id: "go",
    name: "Go Modules",
    category: "Language & Application Runtimes",
    purl: "pkg:golang/<module>@<version>",
    registry: "https://proxy.golang.org",
    command: "poly add go:github.com/gin-gonic/gin",
    summary: "Go modules resolved through proxy.golang.org and go.mod.",
  },
  {
    id: "nuget",
    name: "NuGet",
    category: "Language & Application Runtimes",
    purl: "pkg:nuget/<name>@<version>",
    registry: "https://api.nuget.org",
    command: "poly add nuget:Newtonsoft.Json",
    summary: ".NET and C# assemblies from NuGet.",
  },
  {
    id: "composer",
    name: "Composer (Packagist)",
    category: "Language & Application Runtimes",
    purl: "pkg:composer/<vendor>/<name>@<version>",
    registry: "https://packagist.org",
    command: "poly add composer:laravel/framework",
    summary: "PHP packages managed via Composer and Packagist.",
  },
  {
    id: "gem",
    name: "RubyGems",
    category: "Language & Application Runtimes",
    purl: "pkg:gem/<name>@<version>",
    registry: "https://rubygems.org",
    command: "poly add gem:rails",
    summary: "Ruby gems from RubyGems.org.",
  },
  {
    id: "pub",
    name: "Pub (Dart / Flutter)",
    category: "Language & Application Runtimes",
    purl: "pkg:pub/<name>@<version>",
    registry: "https://pub.dev",
    command: "poly add pub:riverpod",
    summary: "Dart and Flutter packages hosted on pub.dev.",
  },
  {
    id: "maven",
    name: "Maven Central",
    category: "Language & Application Runtimes",
    purl: "pkg:maven/<group>/<artifact>@<version>",
    registry: "https://repo1.maven.org/maven2",
    command: "poly add maven:com.google.guava:guava",
    summary: "JVM libraries from Maven Central.",
  },
  {
    id: "gradle",
    name: "Gradle Plugins & JVM",
    category: "Language & Application Runtimes",
    purl: "pkg:maven/<group>/<artifact>@<version>",
    registry: "https://plugins.gradle.org",
    command: "poly add gradle:org.springframework.boot:spring-boot-starter-web",
    summary: "Gradle dependencies and JVM build modules.",
  },
  {
    id: "sbt",
    name: "sbt (Scala)",
    category: "Language & Application Runtimes",
    purl: "pkg:maven/<group>/<artifact>@<version>",
    registry: "https://repo1.maven.org/maven2",
    command: "poly add sbt:org.typelevel:cats-core_3",
    summary: "Scala artifacts managed with sbt.",
  },
  {
    id: "hex",
    name: "Hex (Elixir / Erlang)",
    category: "Language & Application Runtimes",
    purl: "pkg:hex/<name>@<version>",
    registry: "https://hex.pm",
    command: "poly add hex:phoenix",
    summary: "Elixir and Erlang/OTP packages from Hex.pm.",
  },
  {
    id: "rebar3",
    name: "Rebar3 (Erlang)",
    category: "Language & Application Runtimes",
    purl: "pkg:hex/<name>@<version>",
    registry: "https://hex.pm",
    command: "poly add rebar3:cowboy",
    summary: "Erlang OTP dependencies via Rebar3.",
  },
  {
    id: "swift",
    name: "Swift Package Manager",
    category: "Language & Application Runtimes",
    purl: "pkg:swift/<owner>/<repo>@<version>",
    registry: "https://swiftpackageindex.com",
    command: "poly add swift:apple/swift-argument-parser",
    summary: "Swift packages for macOS, iOS, and Linux servers.",
  },
  {
    id: "cocoapods",
    name: "CocoaPods",
    category: "Language & Application Runtimes",
    purl: "pkg:cocoapods/<name>@<version>",
    registry: "https://cdn.cocoapods.org",
    command: "poly add cocoapods:Alamofire",
    summary: "Apple platform pods for iOS and macOS.",
  },
  {
    id: "carthage",
    name: "Carthage",
    category: "Language & Application Runtimes",
    purl: "pkg:github/<owner>/<repo>@<version>",
    registry: "https://github.com",
    command: "poly add carthage:SnapKit/SnapKit",
    summary: "Decentralized Cocoa framework dependencies.",
  },
  {
    id: "expo",
    name: "Expo (React Native)",
    category: "Language & Application Runtimes",
    purl: "pkg:npm/<name>@<version>",
    registry: "https://registry.npmjs.org",
    command: "poly add expo:expo-router",
    summary: "Expo SDK and React Native mobile modules.",
  },

  // Systems, Scientific & Specialized Languages
  {
    id: "conan",
    name: "Conan",
    category: "Systems & Scientific Languages",
    purl: "pkg:conan/<name>@<version>",
    registry: "https://center.conan.io",
    command: "poly add conan:fmt",
    summary: "C and C++ binary packages from ConanCenter.",
  },
  {
    id: "vcpkg",
    name: "vcpkg",
    category: "Systems & Scientific Languages",
    purl: "pkg:generic/<name>@<version>",
    registry: "https://vcpkg.io",
    command: "poly add vcpkg:nlohmann-json",
    summary: "Cross-platform C/C++ ports managed via vcpkg.",
  },
  {
    id: "meson",
    name: "Meson WrapDB",
    category: "Systems & Scientific Languages",
    purl: "pkg:generic/<name>@<version>",
    registry: "https://wrapdb.mesonbuild.com",
    command: "poly add meson:zlib",
    summary: "Meson subproject wrap dependencies for C/C++ builds.",
  },
  {
    id: "julia",
    name: "Julia General Registry",
    category: "Systems & Scientific Languages",
    purl: "pkg:julia/<name>@<version>",
    registry: "https://juliahub.com",
    command: "poly add julia:DataFrames",
    summary: "Julia scientific computing packages.",
  },
  {
    id: "hackage",
    name: "Hackage",
    category: "Systems & Scientific Languages",
    purl: "pkg:hackage/<name>@<version>",
    registry: "https://hackage.haskell.org",
    command: "poly add hackage:aeson",
    summary: "Haskell libraries from Hackage.",
  },
  {
    id: "stackage",
    name: "Stackage",
    category: "Systems & Scientific Languages",
    purl: "pkg:hackage/<name>@<version>",
    registry: "https://www.stackage.org",
    command: "poly add stackage:servant",
    summary: "Curated Haskell snapshot package sets.",
  },
  {
    id: "cran",
    name: "CRAN",
    category: "Systems & Scientific Languages",
    purl: "pkg:cran/<name>@<version>",
    registry: "https://cran.r-project.org",
    command: "poly add cran:ggplot2",
    summary: "R statistical and visualization packages from CRAN.",
  },
  {
    id: "bioconductor",
    name: "Bioconductor",
    category: "Systems & Scientific Languages",
    purl: "pkg:bioconductor/<name>@<version>",
    registry: "https://bioconductor.org",
    command: "poly add bioconductor:GenomicRanges",
    summary: "Bioinformatics R packages from Bioconductor.",
  },
  {
    id: "cpan",
    name: "CPAN / MetaCPAN",
    category: "Systems & Scientific Languages",
    purl: "pkg:cpan/<name>@<version>",
    registry: "https://fastapi.metacpan.org",
    command: "poly add cpan:Mojolicious",
    summary: "Perl modules and distributions from CPAN.",
  },
  {
    id: "luarocks",
    name: "LuaRocks",
    category: "Systems & Scientific Languages",
    purl: "pkg:luarocks/<name>@<version>",
    registry: "https://luarocks.org",
    command: "poly add luarocks:lpeg",
    summary: "Lua modules and native rocks.",
  },
  {
    id: "nimble",
    name: "Nimble",
    category: "Systems & Scientific Languages",
    purl: "pkg:nimble/<name>@<version>",
    registry: "https://nimble.directory",
    command: "poly add nimble:jester",
    summary: "Nim language packages via Nimble.",
  },
  {
    id: "opam",
    name: "opam (OCaml)",
    category: "Systems & Scientific Languages",
    purl: "pkg:opam/<name>@<version>",
    registry: "https://opam.ocaml.org",
    command: "poly add opam:core",
    summary: "OCaml packages from opam repository.",
  },
  {
    id: "dub",
    name: "DUB (D Language)",
    category: "Systems & Scientific Languages",
    purl: "pkg:dub/<name>@<version>",
    registry: "https://code.dlang.org",
    command: "poly add dub:vibe-d",
    summary: "D programming language libraries on code.dlang.org.",
  },
  {
    id: "shards",
    name: "Shards (Crystal)",
    category: "Systems & Scientific Languages",
    purl: "pkg:github/<owner>/<repo>@<version>",
    registry: "https://crystalshards.org",
    command: "poly add shards:kemalcr/kemal",
    summary: "Crystal libraries and shards.",
  },
  {
    id: "haxelib",
    name: "Haxelib",
    category: "Systems & Scientific Languages",
    purl: "pkg:generic/<name>@<version>",
    registry: "https://lib.haxe.org",
    command: "poly add haxelib:openfl",
    summary: "Cross-target Haxe libraries.",
  },
  {
    id: "fpm",
    name: "Fortran Package Manager (fpm)",
    category: "Systems & Scientific Languages",
    purl: "pkg:generic/<name>@<version>",
    registry: "https://fpm.fortran-lang.org",
    command: "poly add fpm:stdlib",
    summary: "Modern Fortran packages via fpm.",
  },
  {
    id: "zig",
    name: "Zig Packages",
    category: "Systems & Scientific Languages",
    purl: "pkg:generic/<name>@<version>",
    registry: "https://ziglang.org",
    command: "poly add zig:zap",
    summary: "Zig build.zig.zon dependencies.",
  },
  {
    id: "clojars",
    name: "Clojars",
    category: "Systems & Scientific Languages",
    purl: "pkg:clojars/<group>/<artifact>@<version>",
    registry: "https://clojars.org",
    command: "poly add clojars:ring/ring-core",
    summary: "Clojure and ClojureScript libraries on Clojars.",
  },
  {
    id: "elm",
    name: "Elm Packages",
    category: "Systems & Scientific Languages",
    purl: "pkg:elm/<author>/<package>@<version>",
    registry: "https://package.elm-lang.org",
    command: "poly add elm:elm/json",
    summary: "Elm frontend packages.",
  },
  {
    id: "pursuit",
    name: "Pursuit (PureScript)",
    category: "Systems & Scientific Languages",
    purl: "pkg:generic/<name>@<version>",
    registry: "https://pursuit.purescript.org",
    command: "poly add pursuit:purescript-aff",
    summary: "PureScript packages documented on Pursuit.",
  },

  // AI, Editors, Containers & Game Engines
  {
    id: "mcp",
    name: "MCP Registry",
    category: "AI, Editors, Cloud & Containers",
    purl: "pkg:mcp/<name>@<version>",
    registry: "https://registry.modelcontextprotocol.io",
    command: "poly add mcp:filesystem",
    summary: "Model Context Protocol servers and AI tool integrations.",
  },
  {
    id: "vscode",
    name: "VS Code Marketplace",
    category: "AI, Editors, Cloud & Containers",
    purl: "pkg:vscode/<publisher>/<extension>@<version>",
    registry: "https://marketplace.visualstudio.com",
    command: "poly add vscode:dbaeumer.vscode-eslint",
    summary: "Visual Studio Code editor extensions.",
  },
  {
    id: "openvsx",
    name: "Open VSX Registry",
    category: "AI, Editors, Cloud & Containers",
    purl: "pkg:openvsx/<publisher>/<extension>@<version>",
    registry: "https://open-vsx.org",
    command: "poly add openvsx:esbenp.prettier-vscode",
    summary: "Vendor-neutral open VS Code compatible extensions.",
  },
  {
    id: "docker",
    name: "Docker Hub / OCI",
    category: "AI, Editors, Cloud & Containers",
    purl: "pkg:docker/<name>@<tag>",
    registry: "https://hub.docker.com",
    command: "poly add docker:postgres:16-alpine",
    summary: "OCI container images resolved by digest or tag.",
  },
  {
    id: "terraform",
    name: "Terraform Registry",
    category: "AI, Editors, Cloud & Containers",
    purl: "pkg:terraform/<namespace>/<name>/<provider>@<version>",
    registry: "https://registry.terraform.io",
    command: "poly add terraform:hashicorp/aws",
    summary: "Infrastructure-as-code providers and modules.",
  },
  {
    id: "helm",
    name: "Helm / Artifact Hub",
    category: "AI, Editors, Cloud & Containers",
    purl: "pkg:helm/<repo>/<chart>@<version>",
    registry: "https://artifacthub.io",
    command: "poly add helm:bitnami/nginx",
    summary: "Kubernetes Helm charts indexed on Artifact Hub.",
  },
  {
    id: "ansible",
    name: "Ansible Galaxy",
    category: "AI, Editors, Cloud & Containers",
    purl: "pkg:ansible/<namespace>/<collection>@<version>",
    registry: "https://galaxy.ansible.com",
    command: "poly add ansible:community.general",
    summary: "Ansible collections and roles from Ansible Galaxy.",
  },
  {
    id: "openupm",
    name: "OpenUPM (Unity)",
    category: "AI, Editors, Cloud & Containers",
    purl: "pkg:npm/<name>@<version>",
    registry: "https://package.openupm.com",
    command: "poly add openupm:com.cysharp.unitask",
    summary: "Open-source Unity game engine UPM packages.",
  },
  {
    id: "godot",
    name: "Godot Asset Library",
    category: "AI, Editors, Cloud & Containers",
    purl: "pkg:generic/<name>@<version>",
    registry: "https://godotengine.org/asset-library",
    command: "poly add godot:gdunit4",
    summary: "Godot Engine plugins and game assets.",
  },
  {
    id: "bcr",
    name: "Bazel Central Registry",
    category: "AI, Editors, Cloud & Containers",
    purl: "pkg:bazel/<name>@<version>",
    registry: "https://bcr.bazel.build",
    command: "poly add bcr:rules_go",
    summary: "Bazel Bzlmod build modules.",
  },

  // OS, Reproducible & System Package Managers
  {
    id: "nix",
    name: "Nix / Nixpkgs",
    category: "OS & System Package Managers",
    purl: "pkg:nix/<name>@<version>",
    registry: "https://search.nixos.org",
    command: "poly add nix:ripgrep",
    summary: "Reproducible declarative packages from Nixpkgs.",
  },
  {
    id: "guix",
    name: "GNU Guix",
    category: "OS & System Package Managers",
    purl: "pkg:guix/<name>@<version>",
    registry: "https://packages.guix.gnu.org",
    command: "poly add guix:hello",
    summary: "Transactional GNU Guix functional packages.",
  },
  {
    id: "homebrew",
    name: "Homebrew",
    category: "OS & System Package Managers",
    purl: "pkg:brew/<name>@<version>",
    registry: "https://formulae.brew.sh",
    command: "poly add homebrew:jq",
    summary: "macOS and Linux formulae and casks via Homebrew.",
  },
  {
    id: "macports",
    name: "MacPorts",
    category: "OS & System Package Managers",
    purl: "pkg:macports/<name>@<version>",
    registry: "https://ports.macports.org",
    command: "poly add macports:git",
    summary: "macOS software ports from MacPorts.",
  },
  {
    id: "scoop",
    name: "Scoop",
    category: "OS & System Package Managers",
    purl: "pkg:scoop/<name>@<version>",
    registry: "https://scoop.sh",
    command: "poly add scoop:fd",
    summary: "Windows developer CLI tools via Scoop buckets.",
  },
  {
    id: "winget",
    name: "WinGet",
    category: "OS & System Package Managers",
    purl: "pkg:winget/<id>@<version>",
    registry: "https://winstall.app",
    command: "poly add winget:Git.Git",
    summary: "Windows Package Manager applications and SDKs.",
  },
  {
    id: "chocolatey",
    name: "Chocolatey",
    category: "OS & System Package Managers",
    purl: "pkg:chocolatey/<name>@<version>",
    registry: "https://community.chocolatey.org",
    command: "poly add chocolatey:7zip",
    summary: "Windows software packages from Chocolatey.",
  },
  {
    id: "apt",
    name: "APT (Debian / Ubuntu)",
    category: "OS & System Package Managers",
    purl: "pkg:deb/debian/<name>@<version>",
    registry: "https://packages.debian.org",
    command: "poly add apt:curl",
    summary: "Debian and Ubuntu native APT system packages.",
  },
  {
    id: "dnf",
    name: "DNF (Fedora / RHEL)",
    category: "OS & System Package Managers",
    purl: "pkg:rpm/fedora/<name>@<version>",
    registry: "https://packages.fedoraproject.org",
    command: "poly add dnf:htop",
    summary: "Fedora and Enterprise Linux RPM packages.",
  },
  {
    id: "pacman",
    name: "Pacman (Arch Linux)",
    category: "OS & System Package Managers",
    purl: "pkg:alpm/arch/<name>@<version>",
    registry: "https://archlinux.org/packages",
    command: "poly add pacman:neovim",
    summary: "Arch Linux official repository packages.",
  },
  {
    id: "apk",
    name: "APK (Alpine Linux)",
    category: "OS & System Package Managers",
    purl: "pkg:apk/alpine/<name>@<version>",
    registry: "https://pkgs.alpinelinux.org",
    command: "poly add apk:ca-certificates",
    summary: "Minimal Alpine Linux container and system packages.",
  },
];

const FAQS = [
  {
    q: "What is Poly (@ritualdev-lab/poly)?",
    a: `Poly v${VERSION} is an MIT-licensed universal package manager CLI, MCP server (55 tools), and Python SDK (poly-build) built by RitualDev. It unifies search, installation, unified lockfiles (poly.lock), security auditing (OSV.dev and deps.dev), SBOM generation (CycloneDX 1.5 and SPDX 2.3), and registry publishing across 60 package ecosystems through one PURL syntax.`,
  },
  {
    q: "How do I install Poly?",
    a: "Install globally with npm (`npm install -g @ritualdev-lab/poly`), zero-install with `npx @ritualdev-lab/poly`, or install the Python CLI/SDK with `pip install poly-build`. macOS, Linux, and Windows standalone installers are also served at `https://poly.ritualdev.in/install.sh` and `https://poly.ritualdev.in/install.ps1`.",
  },
  {
    q: "Which package ecosystems does Poly support?",
    a: `Poly v${VERSION} ships native adapters for 60 built-in ecosystems spanning npm, JSR, PyPI, Conda, Cargo, Go, NuGet, Composer, RubyGems, Pub, Maven, Gradle, sbt, Hex, Rebar3, Swift, CocoaPods, Carthage, Expo, Conan, vcpkg, Meson, Julia, Hackage, Stackage, CRAN, Bioconductor, CPAN, LuaRocks, Nimble, opam, DUB, Shards, Haxelib, fpm, Zig, Clojars, Elm, Pursuit, MCP, VS Code, Open VSX, Docker, Terraform, Helm, Ansible, OpenUPM, Godot, BCR, Nix, Guix, Homebrew, MacPorts, Scoop, WinGet, Chocolatey, APT, DNF, Pacman, and APK.`,
  },
  {
    q: "How does Poly work with Claude Desktop, Cursor, and AI coding agents?",
    a: "Run `poly mcp-server` (or configure `npx -y @ritualdev-lab/poly mcp-server`) to expose 55 structured Model Context Protocol tools so AI coding assistants can search registries, inspect dependency trees, check OSV CVEs, edit manifests, and export SBOMs safely inside an isolated sandbox.",
  },
  {
    q: "How does Poly verify package security and supply-chain integrity?",
    a: "`poly audit` and `poly doctor` cross-reference every locked dependency against OSV.dev advisories and OpenSSF Scorecard / deps.dev metadata, validate lockfile integrity hashes, scan for typosquatting and malicious install scripts, and optionally seal credentials via an OS-backed keychain.",
  },
  {
    q: "Does Poly replace npm, pip, or cargo, or work alongside them?",
    a: "Poly works directly alongside native manifests and lockfiles while giving monorepos a single control plane (`poly.toml` and `poly.lock`), native wrapper delegation (`poly exec`), unified SBOM exports (`poly sbom`), and parallel CI caching.",
  },
  {
    q: "Is Poly free and open source?",
    a: "Yes. The core Poly CLI, 60-ecosystem adapters, 55-tool MCP server, and `poly-build` Python SDK are free and MIT-licensed on GitHub at RitualDev-Lab/poly. Paid plans (`Poly Team` and `Poly Enterprise`) cover shared remote team caches, SAML SSO, signed SLSA attestations, and private mirror appliances.",
  },
];

function writeFileLf(relPath, content) {
  const fullPath = path.join(publicDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  const normalized = content.replace(/\r\n/g, "\n");
  fs.writeFileSync(fullPath, normalized, "utf8");
  return fullPath;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderShell({ title, description, canonicalPath, keywords, jsonLd, bodyHtml }) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const ogImage = `${SITE_URL}/og-image.png`;
  return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="keywords" content="${escapeHtml(keywords)}" />
  <meta name="author" content="RitualDev" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="theme-color" content="#030712" />
  <meta name="ai-content-declaration" content="human-authored-technical-documentation" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="en" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
  <link rel="alternate" type="text/plain" title="LLMs.txt Summary" href="/llms.txt" />
  <link rel="alternate" type="text/plain" title="LLMs Full Documentation" href="/llms-full.txt" />
  <link rel="alternate" type="application/json" title="OpenAPI 3.1 Spec" href="/api/v1/openapi.json" />
  <link rel="alternate" type="application/json" title="60 Ecosystems Index" href="/api/v1/ecosystems.json" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Poly — RitualDev" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@RitualdevAi" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${ogImage}" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <style>
    :root {
      color-scheme: dark;
      --bg: #030712;
      --surface: #0b1120;
      --surface-2: #111827;
      --border: #1e293b;
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --accent-2: #818cf8;
      --emerald: #34d399;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: radial-gradient(circle at top, #0f172a 0%, var(--bg) 48%);
      color: var(--text);
      line-height: 1.65;
    }
    a { color: var(--accent); text-decoration: none; }
    a:hover { text-decoration: underline; }
    code, pre {
      font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.9em;
    }
    .wrap { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
    header {
      position: sticky;
      top: 0;
      z-index: 20;
      backdrop-filter: blur(12px);
      background: rgba(3, 7, 18, 0.85);
      border-bottom: 1px solid var(--border);
    }
    .nav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 14px 20px;
      max-width: 1120px;
      margin: 0 auto;
    }
    .brand {
      font-weight: 800;
      font-size: 1.05rem;
      color: #fff;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .badge {
      font-size: 0.72rem;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px solid rgba(56, 189, 248, 0.35);
      background: rgba(56, 189, 248, 0.12);
      color: var(--accent);
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      font-size: 0.9rem;
    }
    .links a { color: var(--muted); font-weight: 500; }
    .links a[aria-current="page"], .links a:hover { color: #fff; text-decoration: none; }
    main { padding: 40px 20px 72px; max-width: 1120px; margin: 0 auto; }
    .breadcrumb { font-size: 0.85rem; color: var(--muted); margin-bottom: 16px; }
    h1 { font-size: clamp(1.9rem, 4vw, 2.85rem); line-height: 1.15; margin: 0 0 14px; letter-spacing: -0.02em; }
    h2 { font-size: 1.45rem; margin: 36px 0 14px; border-bottom: 1px solid var(--border); padding-bottom: 8px; }
    h3 { font-size: 1.05rem; margin: 0 0 6px; color: #fff; }
    p { color: #cbd5e1; margin: 0 0 14px; }
    .aeo-box {
      margin: 22px 0 30px;
      padding: 18px 20px;
      border-radius: 14px;
      border: 1px solid rgba(52, 211, 153, 0.3);
      background: rgba(16, 185, 129, 0.08);
    }
    .aeo-label {
      display: inline-block;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--emerald);
      margin-bottom: 6px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 14px;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px;
    }
    .card p { font-size: 0.9rem; color: var(--muted); margin-bottom: 10px; }
    pre {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px 16px;
      overflow-x: auto;
      color: #e2e8f0;
    }
    code.inline {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 2px 6px;
      color: #7dd3fc;
    }
    footer {
      border-top: 1px solid var(--border);
      padding: 28px 20px;
      color: var(--muted);
      font-size: 0.88rem;
    }
    .foot-inner {
      max-width: 1120px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      gap: 14px 24px;
      justify-content: space-between;
      align-items: center;
    }
    .foot-links { display: flex; flex-wrap: wrap; gap: 14px; }
    .foot-links a { color: var(--muted); }
  </style>
</head>
<body>
  <header>
    <nav class="nav" aria-label="Primary Navigation">
      <a class="brand" href="/">
        <span>Poly CLI &amp; MCP</span>
        <span class="badge">v${VERSION}</span>
      </a>
      <div class="links">
        <a href="/">Overview</a>
        <a href="/ecosystems/"${canonicalPath === "/ecosystems/" ? ' aria-current="page"' : ""}>60 Ecosystems</a>
        <a href="/docs/"${canonicalPath === "/docs/" ? ' aria-current="page"' : ""}>Docs &amp; CLI</a>
        <a href="/recipes/"${canonicalPath === "/recipes/" ? ' aria-current="page"' : ""}>Recipes &amp; Q&amp;A</a>
        <a href="/faq/"${canonicalPath === "/faq/" ? ' aria-current="page"' : ""}>FAQ</a>
        <a href="${HUB_URL}">RitualDev</a>
        <a href="${REPO_URL}">GitHub</a>
      </div>
    </nav>
  </header>
  <main>
    ${bodyHtml}
  </main>
  <footer>
    <div class="foot-inner">
      <span>Poly v${VERSION} — MIT Open Source by <a href="${HUB_URL}">RitualDev</a></span>
      <div class="foot-links">
        <a href="/ecosystems/">Ecosystems</a>
        <a href="/docs/">Documentation</a>
        <a href="/recipes/">Recipes</a>
        <a href="/faq/">FAQ</a>
        <a href="/api/v1/ecosystems.json">Ecosystems JSON</a>
        <a href="/api/v1/openapi.json">OpenAPI 3.1</a>
        <a href="/.well-known/ai-plugin.json">AI Plugin</a>
        <a href="/llms-full.txt">llms-full.txt</a>
        <a href="/sitemap.xml">Sitemap</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

// 1. Write public/manifest.webmanifest
const manifest = {
  name: `Poly CLI & MCP v${VERSION} — Universal Package Manager`,
  short_name: "Poly",
  description:
    "Universal package manager, 55-tool MCP server, and poly-build Python SDK for 60 ecosystems.",
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: "#030712",
  theme_color: "#030712",
  icons: [
    {
      src: "/favicon.svg",
      sizes: "any",
      type: "image/svg+xml",
    },
    {
      src: "/og-image.png",
      sizes: "1200x630",
      type: "image/png",
    },
  ],
};
writeFileLf("manifest.webmanifest", `${JSON.stringify(manifest, null, 2)}\n`);

// 2. Write public/api/v1/ecosystems.json
const categories = [...new Set(ECOSYSTEMS.map((e) => e.category))];
const ecosystemsPayload = {
  schemaVersion: "1.0.0",
  package: "@ritualdev-lab/poly",
  pypiPackage: "poly-build",
  version: VERSION,
  totalEcosystems: ECOSYSTEMS.length,
  generatedAt: TODAY,
  repository: REPO_URL,
  categories: categories.map((cat) => ({
    name: cat,
    count: ECOSYSTEMS.filter((e) => e.category === cat).length,
  })),
  ecosystems: ECOSYSTEMS,
};
writeFileLf("api/v1/ecosystems.json", `${JSON.stringify(ecosystemsPayload, null, 2)}\n`);

// 3. Write public/api/v1/openapi.json
const openApiSpec = {
  openapi: "3.1.0",
  info: {
    title: "Poly Static Discovery & Ecosystem Metadata API",
    version: VERSION,
    description:
      "Machine-readable catalog of the 60 package ecosystems supported by @ritualdev-lab/poly and poly-build, plus AI discovery manifests.",
    contact: {
      name: "RitualDev",
      url: HUB_URL,
      email: "hello@ritualdev.in",
    },
    license: {
      name: "MIT",
      url: `${REPO_URL}/blob/main/LICENSE`,
    },
  },
  servers: [
    {
      url: SITE_URL,
      description: "Poly Official Website & Static Discovery Origin",
    },
  ],
  paths: {
    "/api/v1/ecosystems.json": {
      get: {
        operationId: "listSupportedEcosystems",
        summary: "List all 60 supported package ecosystems",
        description: `Returns the full list of 60 ecosystems supported by Poly v${VERSION}, including PURL patterns, upstream registries, and CLI install examples.`,
        responses: {
          200: {
            description: "JSON array of all 60 package ecosystems",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    version: { type: "string", example: VERSION },
                    totalEcosystems: { type: "integer", example: 60 },
                    ecosystems: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: { type: "string" },
                          name: { type: "string" },
                          category: { type: "string" },
                          purl: { type: "string" },
                          registry: { type: "string", format: "uri" },
                          command: { type: "string" },
                          summary: { type: "string" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/llms.txt": {
      get: {
        operationId: "getLlmsSummary",
        summary: "Retrieve concise LLM orientation guide",
        responses: {
          200: {
            description: "Markdown-formatted llms.txt summary",
            content: { "text/plain": { schema: { type: "string" } } },
          },
        },
      },
    },
    "/llms-full.txt": {
      get: {
        operationId: "getLlmsFullDocs",
        summary: "Retrieve complete CLI, MCP, and Python SDK documentation",
        responses: {
          200: {
            description: "Comprehensive technical specification in plain text",
            content: { "text/plain": { schema: { type: "string" } } },
          },
        },
      },
    },
  },
};
writeFileLf("api/v1/openapi.json", `${JSON.stringify(openApiSpec, null, 2)}\n`);

// 4. Write public/ecosystems/index.html
const groupedSections = categories
  .map((cat) => {
    const items = ECOSYSTEMS.filter((e) => e.category === cat);
    const cards = items
      .map(
        (item) => `        <article class="card" id="eco-${escapeHtml(item.id)}">
          <h3>${escapeHtml(item.name)} <span class="badge">${escapeHtml(item.id)}</span></h3>
          <p>${escapeHtml(item.summary)}</p>
          <p><strong>PURL:</strong> <code class="inline">${escapeHtml(item.purl)}</code></p>
          <p><strong>Example:</strong> <code class="inline">${escapeHtml(item.command)}</code></p>
        </article>`,
      )
      .join("\n");
    return `      <section>
        <h2>${escapeHtml(cat)} (${items.length})</h2>
        <div class="grid">
${cards}
        </div>
      </section>`;
  })
  .join("\n");

const ecosystemsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/ecosystems/#webpage`,
      url: `${SITE_URL}/ecosystems/`,
      name: `All 60 Supported Package Ecosystems — Poly v${VERSION}`,
      description:
        "Complete PURL-addressed directory of all 60 package registries supported by Poly CLI, MCP server, and poly-build Python SDK.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "60 Ecosystems",
          item: `${SITE_URL}/ecosystems/`,
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "Poly v0.7.1 Supported Package Ecosystems",
      numberOfItems: ECOSYSTEMS.length,
      itemListElement: ECOSYSTEMS.map((eco, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${eco.name} (${eco.id})`,
        url: `${SITE_URL}/ecosystems/#eco-${eco.id}`,
      })),
    },
  ],
};

writeFileLf(
  "ecosystems/index.html",
  renderShell({
    title: `60 Supported Package Ecosystems — Poly v${VERSION} | RitualDev`,
    description:
      "Browse all 60 package managers unified under Poly CLI & MCP: npm, PyPI, Cargo, Go, Maven, NuGet, Docker, Nix, Homebrew, APT, MCP Registry, and 49 more.",
    canonicalPath: "/ecosystems/",
    keywords:
      "Poly package ecosystems, PURL package manager, npm PyPI Cargo Go MCP Nix Homebrew APT, universal package manager list",
    jsonLd: ecosystemsJsonLd,
    bodyHtml: `
    <div class="breadcrumb"><a href="/">Home</a> / 60 Ecosystems</div>
    <h1>60 Package Ecosystems. One <code class="inline">poly</code> Interface.</h1>
    <p>Poly v${VERSION} normalizes search, version resolution, security auditing, lockfiles, and SBOM exports across language runtimes, C/C++ build systems, cloud/container registries, and OS package managers.</p>
    <div class="aeo-box" data-aeo="direct-answer">
      <div class="aeo-label">Direct Answer (Machine &amp; AI Friendly)</div>
      <p style="margin:0;">Every supported registry uses the syntax <code class="inline">poly &lt;command&gt; &lt;ecosystem&gt;:&lt;package&gt;</code> or standard <code class="inline">pkg:&lt;type&gt;/&lt;name&gt;@&lt;version&gt;</code> PURL identifiers. Download the full structured dataset at <a href="/api/v1/ecosystems.json">/api/v1/ecosystems.json</a>.</p>
    </div>
${groupedSections}`,
  }),
);

// 5. Write public/docs/index.html
const docsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": `${SITE_URL}/docs/#article`,
      headline: `Poly CLI, MCP Server & Python SDK Documentation (v${VERSION})`,
      description:
        "Installation guide, CLI command reference, 55-tool Model Context Protocol (MCP) setup, SBOM generation, OSV auditing, and poly-build Python SDK examples.",
      url: `${SITE_URL}/docs/`,
      author: { "@type": "Organization", name: "RitualDev", url: HUB_URL },
      version: VERSION,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Documentation", item: `${SITE_URL}/docs/` },
      ],
    },
    {
      "@type": "HowTo",
      name: "Install Poly CLI and connect its 55-tool MCP server",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Install Poly CLI globally",
          text: "Run `npm install -g @ritualdev-lab/poly` or `pip install poly-build`.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Initialize or inspect a polyglot workspace",
          text: "Run `poly doctor` to detect all manifests across npm, Python, Rust, Go, and container files.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Start the MCP server for Claude, Cursor, or Windsurf",
          text: "Configure `npx -y @ritualdev-lab/poly mcp-server` in your MCP client config.",
        },
      ],
    },
  ],
};

writeFileLf(
  "docs/index.html",
  renderShell({
    title: `Poly Documentation — CLI, 55-Tool MCP Server & Python SDK v${VERSION}`,
    description:
      "Install @ritualdev-lab/poly or poly-build, search 60 ecosystems, audit OSV vulnerabilities, export CycloneDX/SPDX SBOMs, and run the 55-tool MCP server.",
    canonicalPath: "/docs/",
    keywords:
      "poly cli documentation, @ritualdev-lab/poly, poly-build pypi, poly mcp-server, poly audit, poly sbom",
    jsonLd: docsJsonLd,
    bodyHtml: `
    <div class="breadcrumb"><a href="/">Home</a> / Documentation</div>
    <h1>Poly v${VERSION} CLI, MCP &amp; SDK Documentation</h1>
    <p>One command-line interface and Python SDK for polyglot dependencies, lockfiles, vulnerability auditing, and AI agent tooling.</p>
    <div class="aeo-box" data-aeo="direct-answer">
      <div class="aeo-label">Quick Reference</div>
      <p style="margin:0;">Install via npm (<code class="inline">npm i -g @ritualdev-lab/poly</code>) or PyPI (<code class="inline">pip install poly-build</code>). Full plaintext LLM manual available at <a href="/llms-full.txt">/llms-full.txt</a>.</p>
    </div>

    <section>
      <h2>1. Installation</h2>
      <pre><code># Global CLI + 55-tool MCP server (Node.js &gt;= 20)
npm install -g @ritualdev-lab/poly

# Zero-install execution
npx @ritualdev-lab/poly doctor

# Python CLI &amp; programmatic SDK
pip install poly-build

# Shell installers
curl -fsSL https://poly.ritualdev.in/install.sh | sh
irm https://poly.ritualdev.in/install.ps1 | iex</code></pre>
    </section>

    <section>
      <h2>2. Core CLI Workflow</h2>
      <div class="grid">
        <div class="card">
          <h3>Cross-Ecosystem Search</h3>
          <p><code class="inline">poly search mcp filesystem</code><br /><code class="inline">poly search pypi fastapi</code></p>
        </div>
        <div class="card">
          <h3>Unified Add &amp; Install</h3>
          <p><code class="inline">poly add npm:zod pypi:pydantic cargo:serde</code></p>
        </div>
        <div class="card">
          <h3>Security Audit &amp; Doctor</h3>
          <p><code class="inline">poly audit --osv --scorecard</code><br /><code class="inline">poly doctor --fix</code></p>
        </div>
        <div class="card">
          <h3>SBOM &amp; Lockfile Sync</h3>
          <p><code class="inline">poly sbom --format cyclonedx</code><br /><code class="inline">poly lock --verify</code></p>
        </div>
      </div>
    </section>

    <section>
      <h2>3. Model Context Protocol (MCP) Server Setup</h2>
      <p>Expose all 55 structured package, audit, manifest, and SBOM tools to Claude Desktop, Cursor, Antigravity, or custom AI agents:</p>
      <pre><code>{
  "mcpServers": {
    "poly": {
      "command": "npx",
      "args": ["-y", "@ritualdev-lab/poly", "mcp-server"]
    }
  }
}</code></pre>
    </section>

    <section>
      <h2>4. Python SDK (<code class="inline">poly-build</code>)</h2>
      <pre><code>from poly_build import PolyClient

client = PolyClient()
results = client.search("fastapi", ecosystem="pypi")
audit_report = client.audit(".")</code></pre>
    </section>`,
  }),
);

// 6. Write public/faq/index.html
const faqJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/faq/#faq`,
      url: `${SITE_URL}/faq/`,
      name: `Poly CLI & MCP Frequently Asked Questions (v${VERSION})`,
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq/` },
      ],
    },
  ],
};

const faqCards = FAQS.map(
  (item) => `      <article class="card" style="margin-bottom: 14px;" data-aeo="direct-answer">
        <h3>${escapeHtml(item.q)}</h3>
        <p style="margin-bottom:0; color:#cbd5e1;">${escapeHtml(item.a)}</p>
      </article>`,
).join("\n");

writeFileLf(
  "faq/index.html",
  renderShell({
    title: `Poly FAQ — Universal Package Manager & MCP Server Questions (v${VERSION})`,
    description:
      "Answers to common questions about @ritualdev-lab/poly, poly-build, supported package ecosystems, MCP agent tooling, OSV security auditing, and MIT licensing.",
    canonicalPath: "/faq/",
    keywords: "Poly FAQ, universal package manager questions, poly-build, @ritualdev-lab/poly MCP",
    jsonLd: faqJsonLd,
    bodyHtml: `
    <div class="breadcrumb"><a href="/">Home</a> / FAQ</div>
    <h1>Poly v${VERSION} Frequently Asked Questions</h1>
    <p>Direct answers on Poly installation, the 60 supported registries, MCP server security, and licensing.</p>
${faqCards}`,
  }),
);

// 6b. Write public/recipes/index.html (Canonical AEO/GEO Q&A & Versioned Runnable Recipes)
const RECIPES = [
  {
    id: "audit-mixed-node-python-repo",
    question: "How to audit a mixed Node/Python repo?",
    summary:
      "Run Poly's unified OSV + lockfile drift audit across package.json, pyproject.toml, and requirements.txt without separate per-language scanners.",
    code: `# Zero-install CLI (Node.js >= 20, @ritualdev-lab/poly@${VERSION})
npx -y @ritualdev-lab/poly@${VERSION} audit --osv --scorecard --json

# Or via Python CLI/SDK (Python >= 3.9, poly-build==${VERSION})
uvx --from poly-build==${VERSION} poly audit --osv`,
    expected: `{"ecosystems":["npm","pypi"],"auditedPackages":48,"vulnerabilities":0,"lockParity":"verified"}`,
    config: `# poly.toml (minimal multi-ecosystem manifest)
ecosystems = ["npm", "pypi"]
[security]
quarantine_hours = 24
fail_on = "high"`,
    methodologyLabel: "Reproducible Audit & Quarantine Methodology (GitHub README)",
    methodologyUrl: `${REPO_URL}#readme`,
  },
  {
    id: "guard-agent-dependency-installs",
    question: "How to block malicious npm or PyPI releases installed by AI coding agents?",
    summary:
      "Route Cursor, Claude Code, and Windsurf dependency installs through Poly's 24-hour release quarantine firewall, --ignore-scripts sandbox, and compact 3-line agent JSON.",
    code: `# Enforce 24h publish cooldown & block unsafe lifecycle scripts (@ritualdev-lab/poly@${VERSION})
npx -y @ritualdev-lab/poly@${VERSION} agent add npm:zod
npx -y @ritualdev-lab/poly@${VERSION} firewall check pypi:fastapi --agent`,
    expected: `{"status":"ok","package":"pkg:npm/zod","quarantine":"passed","scriptsBlocked":true}`,
    config: `# .cursor/mcp.json (55-tool Poly MCP server)
{ "mcpServers": { "poly": { "command": "npx", "args": ["-y", "@ritualdev-lab/poly@${VERSION}", "mcp-server"] } } }`,
    methodologyLabel: "Poly Firewall & Benchmark Notes (GitHub README)",
    methodologyUrl: `${REPO_URL}#readme`,
  },
  {
    id: "block-destructive-sql-from-agents",
    question: "How to block destructive SQL from AI agents alongside package guardrails?",
    summary:
      "Pair Poly for dependency/build safety with DBShield (@ritualdev-lab/dbshield@0.2.3) as the PostgreSQL, MySQL, and SQLite MCP/wire guardrail.",
    code: `# Start DBShield MCP SQL firewall without global install (@ritualdev-lab/dbshield@0.2.3)
npx -y @ritualdev-lab/dbshield@0.2.3 --db ./app.db --safety-tier STRICT`,
    expected:
      "[BLOCKED] DROP TABLE / unconstrained DELETE rejected before execution (HMAC audit logged)",
    config: `{ "mcpServers": { "dbshield": { "command": "npx", "args": ["-y", "@ritualdev-lab/dbshield@0.2.3", "--db", "./app.db"] } } }`,
    methodologyLabel:
      "DBShield Proxy Benchmark Methodology (benchmarks/proxy_overhead_benchmark.py)",
    methodologyUrl: "https://github.com/RitualDev-Lab/DBShield/blob/main/THREAT_MODEL.md",
  },
];

const recipesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/recipes/#faq`,
      url: `${SITE_URL}/recipes/`,
      name: `Poly v${VERSION} Developer Q&A Recipes`,
      mainEntity: RECIPES.map((r) => ({
        "@type": "Question",
        name: r.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${r.summary} Example command: ${r.code.split("\n").find((l) => l && !l.startsWith("#")) || ""}`,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Recipes & Q&A", item: `${SITE_URL}/recipes/` },
      ],
    },
  ],
};

const recipesCards = RECIPES.map(
  (
    r,
  ) => `      <article class="card" id="${escapeHtml(r.id)}" style="margin-bottom: 18px;" data-aeo="direct-answer">
        <h2>${escapeHtml(r.question)}</h2>
        <p>${escapeHtml(r.summary)}</p>
        <h3>Versioned Runnable Commands</h3>
        <pre><code>${escapeHtml(r.code)}</code></pre>
        <h3>Expected Output</h3>
        <pre><code>${escapeHtml(r.expected)}</code></pre>
        <h3>Minimal Configuration</h3>
        <pre><code>${escapeHtml(r.config)}</code></pre>
        <p style="margin-top:10px; margin-bottom:0;"><a href="${escapeHtml(r.methodologyUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.methodologyLabel)} →</a></p>
      </article>`,
).join("\n");

writeFileLf(
  "recipes/index.html",
  renderShell({
    title: `Poly Recipes & Q&A — Audit Mixed Node/Python Repos & Agent Guardrails (v${VERSION})`,
    description:
      "Runnable, versioned answers for auditing mixed Node/Python repositories, sandboxing AI agent installs, blocking destructive SQL, and reproducing benchmarks.",
    canonicalPath: "/recipes/",
    keywords:
      "audit mixed Node Python repo, poly recipes, OSV monorepo audit, AI agent SQL guardrail, poly.toml",
    jsonLd: recipesJsonLd,
    bodyHtml: `
    <div class="breadcrumb"><a href="/">Home</a> / Recipes &amp; Q&amp;A</div>
    <h1>Poly v${VERSION} Developer Recipes &amp; Q&amp;A</h1>
    <p>Version-pinned runnable guides for polyglot security audits, AI agent package sandboxing, and reproducible benchmark verification.</p>
${recipesCards}`,
  }),
);

// 7. Write public/sitemap.xml
const sitemapUrls = [
  { loc: `${SITE_URL}/`, changefreq: "weekly", priority: "1.0" },
  { loc: `${SITE_URL}/ecosystems/`, changefreq: "weekly", priority: "0.9" },
  { loc: `${SITE_URL}/docs/`, changefreq: "weekly", priority: "0.9" },
  { loc: `${SITE_URL}/recipes/`, changefreq: "weekly", priority: "0.9" },
  { loc: `${SITE_URL}/faq/`, changefreq: "monthly", priority: "0.8" },
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapUrls
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
    <image:image>
      <image:loc>${SITE_URL}/og-image.png</image:loc>
      <image:title>Poly v${VERSION} — Universal Package Manager &amp; MCP Server</image:title>
    </image:image>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
writeFileLf("sitemap.xml", sitemapXml);

console.log(
  `Generated SEO/AEO/AIO assets (${ECOSYSTEMS.length} ecosystems, ${sitemapUrls.length} sitemap URLs, version ${VERSION}, lastmod ${TODAY}).`,
);
