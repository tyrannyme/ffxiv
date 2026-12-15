#!/usr/bin/env sh
# Mirror the published Dalamud API reference from https://dalamud.dev/api/
# into a local, searchable markdown tree under .repos/dalamud-api-docs.
#
# Official API pages are generated (DocFX → DocFxMarkdownGen → Docusaurus) and
# are not fully checked into goatcorp/dalamud-docs. This snapshots the live site.

set -eu

docs_root=".repos/dalamud-api-docs"
sitemap_url="${SITEMAP_URL:-https://dalamud.dev/sitemap.xml}"
base_url="${BASE_URL:-https://dalamud.dev}"
jobs="${JOBS:-16}"
quiet=0

usage() {
  cat <<'EOF'
Usage: scripts/fetch-dalamud-api-docs.sh [--jobs N] [--quiet] [--help]

Downloads every /api/ URL from the dalamud.dev sitemap and converts each page
to markdown under .repos/dalamud-api-docs/.

Environment:
  JOBS          Parallel fetches (default: 16)
  SITEMAP_URL   Override sitemap (default: https://dalamud.dev/sitemap.xml)
  BASE_URL      Site origin (default: https://dalamud.dev)
EOF
}

log() {
  if [ "$quiet" -eq 0 ]; then
    printf '%s\n' "$*"
  fi
}

die() {
  printf 'fetch-dalamud-api-docs: %s\n' "$*" >&2
  exit 1
}

while [ "$#" -gt 0 ]; do
  case "$1" in
    --jobs)
      shift
      [ "$#" -gt 0 ] || die "--jobs requires a number"
      jobs="$1"
      ;;
    --quiet)
      quiet=1
      ;;
    --help|-h)
      usage
      exit 0
      ;;
    *)
      die "unknown argument: $1"
      ;;
  esac
  shift
done

command -v curl >/dev/null 2>&1 || die "curl is required"
command -v python3 >/dev/null 2>&1 || die "python3 is required"
python3 -c 'import html2text' 2>/dev/null || die "python3 module html2text is required"

tmpdir="$(mktemp -d)"
trap 'rm -rf -- "$tmpdir"' EXIT

log "fetching sitemap: $sitemap_url"
curl -fsSL -A "dalamud-api-docs-mirror/1.0" "$sitemap_url" -o "$tmpdir/sitemap.xml"

python3 - "$tmpdir/sitemap.xml" "$tmpdir/urls.txt" "$base_url" <<'PY'
import re
import sys
from pathlib import Path

sitemap = Path(sys.argv[1]).read_text(encoding="utf-8", errors="replace")
out = Path(sys.argv[2])
base = sys.argv[3].rstrip("/")
urls = sorted(
    {
        u.strip()
        for u in re.findall(r"<loc>\s*([^<]+)\s*</loc>", sitemap)
        if u.strip().startswith(base + "/api")
    }
)
out.write_text("\n".join(urls) + ("\n" if urls else ""), encoding="utf-8")
print(len(urls))
PY

url_count="$(wc -l < "$tmpdir/urls.txt" | tr -d ' ')"
[ "$url_count" -gt 0 ] || die "no /api/ URLs found in sitemap"

log "mirroring $url_count API pages into $docs_root (jobs=$jobs)"
rm -rf -- "$docs_root"
mkdir -p -- "$docs_root"

# Parallel fetch+convert in one Python process pool (more reliable than shell html2text flags).
python3 - "$docs_root" "$tmpdir/urls.txt" "$base_url" "$jobs" "$quiet" <<'PY'
from __future__ import annotations

import concurrent.futures
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import unquote, urlparse

import html2text

docs_root = Path(sys.argv[1])
urls = [u for u in Path(sys.argv[2]).read_text(encoding="utf-8").splitlines() if u.strip()]
base_url = sys.argv[3].rstrip("/")
jobs = max(1, int(sys.argv[4]))
quiet = sys.argv[5] == "1"

UA = "dalamud-api-docs-mirror/1.0"
opener = urllib.request.build_opener()
opener.addheaders = [("User-Agent", UA)]

def make_converter() -> html2text.HTML2Text:
    # html2text is stateful; use one instance per thread/task.
    conv = html2text.HTML2Text()
    conv.body_width = 100
    conv.ignore_images = True
    conv.protect_links = True
    conv.mark_code = True
    conv.ignore_emphasis = False
    conv.single_line_break = False
    return conv


def out_path_for(url: str) -> Path:
    path = unquote(urlparse(url).path)
    # /api or /api/ → index.md
    if path.rstrip("/") == "/api":
        return docs_root / "index.md"
    rel = path[len("/api/") :] if path.startswith("/api/") else path.lstrip("/")
    if not rel or rel.endswith("/"):
        return docs_root / rel / "index.md"
    return docs_root / f"{rel}.md"


def extract_main(html: str) -> str:
    m = re.search(r"<main[^>]*>([\s\S]*?)</main>", html, re.I)
    if not m:
        m = re.search(r"<article[^>]*>([\s\S]*?)</article>", html, re.I)
    chunk = m.group(1) if m else html
    chunk = re.sub(r"<script[\s\S]*?</script>", "", chunk, flags=re.I)
    chunk = re.sub(r"<style[\s\S]*?</style>", "", chunk, flags=re.I)
    return chunk


def crude_text(html_fragment: str) -> str:
    """Fallback when html2text chokes on broken markup."""
    text = re.sub(r"<br\s*/?>", "\n", html_fragment, flags=re.I)
    text = re.sub(r"</p\s*>", "\n\n", text, flags=re.I)
    text = re.sub(r"</(h[1-6]|div|li|tr)\s*>", "\n", text, flags=re.I)
    text = re.sub(r"<[^>]+>", "", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip() + "\n"


def html_to_md(body: str) -> str:
    try:
        return make_converter().handle(body).strip() + "\n"
    except Exception:
        try:
            # Retry after stripping tags that often break the parser.
            cleaned = re.sub(r"</?(?:svg|path|use|symbol)[^>]*>", "", body, flags=re.I)
            return make_converter().handle(cleaned).strip() + "\n"
        except Exception:
            return crude_text(body)


def fetch_one(url: str) -> tuple[str, str | None]:
    try:
        with opener.open(url, timeout=60) as resp:
            html = resp.read().decode("utf-8", errors="replace")
    except Exception as e:  # noqa: BLE001 - collect failures for summary
        return url, f"fetch error: {e}"

    body = extract_main(html)
    md = html_to_md(body)
    text = f"<!-- source: {url} -->\n\n{md}"
    path = out_path_for(url)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    return url, None


failures: list[tuple[str, str]] = []
done = 0
with concurrent.futures.ThreadPoolExecutor(max_workers=jobs) as ex:
    futs = {ex.submit(fetch_one, u): u for u in urls}
    for fut in concurrent.futures.as_completed(futs):
        url, err = fut.result()
        done += 1
        if err:
            failures.append((url, err))
            print(f"FAILED {url}: {err}", file=sys.stderr)
        elif not quiet:
            print(f"wrote {out_path_for(url)}")
        if not quiet and done % 100 == 0:
            print(f"progress {done}/{len(urls)}", file=sys.stderr)

if failures:
    print(f"{len(failures)} failures out of {len(urls)}", file=sys.stderr)
    sys.exit(1)
print(len(urls))
PY

fetched="$(find "$docs_root" -type f -name '*.md' | wc -l | tr -d ' ')"

cat > "$docs_root/README.md" <<EOF
# Dalamud API docs (local mirror)

**Source:** [${base_url}/api/](${base_url}/api/)  
**Fetched:** $(date -u +%Y-%m-%dT%H:%M:%SZ)  
**Pages:** ${fetched} markdown files (from sitemap \`/api/\` URLs)  
**Refresh:** \`./scripts/fetch-dalamud-api-docs.sh\`

## Start here

| Path | Contents |
| ---- | -------- |
| \`index.md\` | API namespace index |
| \`PAGE-MAP.md\` | Full list of mirrored pages |
| \`Dalamud.Plugin.Services/index.md\` | Injected plugin services (most important for plugins) |
| \`Dalamud.Plugin/\` | \`IDalamudPlugin\`, load context, IPC |
| \`Dalamud.Interface.Windowing/\` | Windowing API |
| \`Dalamud.Game/\` | Game-facing types |

## Layout

Paths mirror the site under \`/api/\`:

- \`Dalamud.Plugin.Services/Interfaces/IChatGui.md\` ← individual type pages
- Namespace indexes are \`…/index.md\`

Each file starts with an HTML comment pointing at the canonical URL.

## Related references

- Framework source: \`.repos/Dalamud\`
- Guide sources (Docusaurus): \`.repos/dalamud-docs\`
- Official template: \`.repos/SamplePlugin\`
- Native bindings: \`.repos/FFXIVClientStructs\`
- Workspace research: \`docs/research/dalamud-xivlauncher-research.md\`

## Notes

- Read-only snapshot for offline / agent reference.
- Converted from HTML (\`main\` content via Python \`html2text\`); formatting may differ slightly from the live site.
- Live docs at dalamud.dev remain authoritative when online.
EOF

{
  printf '# API page map\n\n'
  printf 'Generated %s UTC. Paths relative to this directory.\n\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  find "$docs_root" -type f -name '*.md' ! -name 'README.md' ! -name 'PAGE-MAP.md' \
    | sed "s|^$docs_root/||" | sort \
    | while IFS= read -r p; do
        printf -- '- `%s`\n' "$p"
      done
} > "$docs_root/PAGE-MAP.md"

# Quick size sanity: average page should not be near-empty
avg="$(python3 - "$docs_root" <<'PY'
from pathlib import Path
import sys
root = Path(sys.argv[1])
files = [p for p in root.rglob('*.md') if p.name not in ('README.md', 'PAGE-MAP.md')]
sizes = [p.stat().st_size for p in files]
print(int(sum(sizes) / max(len(sizes), 1)))
print(sum(1 for s in sizes if s < 200))
print(len(files))
PY
)"
avg_bytes="$(printf '%s\n' "$avg" | sed -n '1p')"
tiny="$(printf '%s\n' "$avg" | sed -n '2p')"
count="$(printf '%s\n' "$avg" | sed -n '3p')"
log "done: $count pages in $docs_root (avg ${avg_bytes}B, tiny(<200B)=$tiny)"
log "see $docs_root/README.md and $docs_root/PAGE-MAP.md"

if [ "$tiny" -gt 50 ]; then
  die "too many near-empty pages ($tiny); conversion likely failed"
fi
