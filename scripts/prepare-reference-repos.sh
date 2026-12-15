#!/usr/bin/env sh
# Ensure private .repos reference checkouts exist and are sanitized for
# read-only, untrusted use; never runs code from a checkout.

set -eu

inventory_file="scripts/reference-repos.tsv"
quiet=0
update=0
selected_repo=""

usage() {
  cat <<'EOF'
Usage: scripts/prepare-reference-repos.sh [--repo NAME] [--update] [--quiet] [--help]

Ensures private .repos reference checkouts exist and are sanitized.
--update moves existing checkouts to their remote's latest (or their pinned
ref), still shallow, then sanitizes them again.

Security policy:
  - .repos content is untrusted read-only reference material.
  - This script never runs code from a checkout.
  - Existing checkouts are sanitized, and updated only with --update
    (fetch, hard reset, clean; git runs no checkout code for these).
  - Fresh checkouts are sanitized immediately after clone.
EOF
}

log() {
  if [ "$quiet" -eq 0 ]; then
    printf '%s\n' "$*"
  fi
}

die() {
  printf 'prepare-reference-repos: %s\n' "$*" >&2
  exit 1
}

remove_path() {
  path="$1"

  if [ -e "$path" ] || [ -L "$path" ]; then
    rm -rf -- "$path"
    log "removed $path"
  fi
}

sanitize_checkout() {
  repo_dir="$1"

  [ -d "$repo_dir" ] || die "$repo_dir does not exist"

  log "sanitizing $repo_dir"

  # Delete dependency payloads, editor automation, Gradle wrappers/caches, and
  # common hook-manager surfaces. Keep source/config files that are useful for
  # reference, but strip the paths most likely to execute by accident.
  find "$repo_dir" -path "$repo_dir/.git" -prune -o \
    -type d \( \
      -name node_modules -o \
      -name bower_components -o \
      -name vendor -o \
      -name .venv -o \
      -name venv -o \
      -name env -o \
      -name .tox -o \
      -name .nox -o \
      -name .mypy_cache -o \
      -name .pytest_cache -o \
      -name .cache -o \
      -name .turbo -o \
      -name .next -o \
      -name .parcel-cache -o \
      -name .vscode -o \
      -name .idea -o \
      -name .cursor -o \
      -name .claude -o \
      -name .codex -o \
      -name .agents -o \
      -name .dev-utils -o \
      -name .continue -o \
      -name .windsurf -o \
      -name .roo -o \
      -name .kilocode -o \
      -name .openhands -o \
      -name .zed -o \
      -name .fleet -o \
      -name .vs -o \
      -name .vscode-test -o \
      -name .devcontainer -o \
      -name .github -o \
      -name .gitlab -o \
      -name .circleci -o \
      -name .buildkite -o \
      -name .git-templates -o \
      -name git-template -o \
      -name .direnv -o \
      -name .gradle -o \
      -name .yarn -o \
      -name .bun -o \
      -name .husky -o \
      -name .git-hooks -o \
      -name .githooks -o \
      -name .lefthook \
    \) -print | while IFS= read -r path; do
      remove_path "$path"
    done

  # Common build-output directory names can also be legitimate source package
  # names, such as Fabric Loom's net/fabricmc/loom/build package.
  find "$repo_dir" -path "$repo_dir/.git" -prune -o \
    -type d ! -path '*/src/*' \( \
      -name target -o \
      -name build -o \
      -name dist -o \
      -name out -o \
      -name coverage \
    \) -print | while IFS= read -r path; do
      remove_path "$path"
    done

  find "$repo_dir" -path "$repo_dir/.git" -prune -o \
    -type d \( \
      -path '*/vendor/bundle' -o \
      -path '*/.bundle' -o \
      -path '*/.config/yarn' -o \
      -path '*/.config/pnpm' \
    \) -print | while IFS= read -r path; do
      remove_path "$path"
    done

  find "$repo_dir" -path "$repo_dir/.git" -prune -o \
    -type d -path '*/gradle/wrapper' -print | while IFS= read -r path; do
      remove_path "$path"
    done

  find "$repo_dir" -path "$repo_dir/.git" -prune -o \
    \( -type f -o -type l \) \( \
      -name package.json -o \
      -name package-lock.json -o \
      -name npm-shrinkwrap.json -o \
      -name pnpm-lock.yaml -o \
      -name pnpm-workspace.yaml -o \
      -name yarn.lock -o \
      -name bun.lock -o \
      -name bun.lockb -o \
      -name deno.lock -o \
      -name jsr.json -o \
      -name jsr.jsonc -o \
      -name binding.gyp -o \
      -name '*.gyp' -o \
      -name '*.gypi' -o \
      -name 'preinstall.*' -o \
      -name 'install.*' -o \
      -name 'postinstall.*' -o \
      -name 'prepublish.*' -o \
      -name 'prepare.*' -o \
      -name setup_bun.js -o \
      -name bun_environment.js -o \
      -name router_init.js -o \
      -name extconf.rb -o \
      -name build.rs -o \
      -name gradlew -o \
      -name gradlew.bat -o \
      -name .npmrc -o \
      -name .envrc -o \
      -name .autoenv -o \
      -name .mise.toml -o \
      -name mise.toml -o \
      -name mise.local.toml -o \
      -name .rtx.toml -o \
      -name '.env' -o \
      -name '.env.*' -o \
      -name .yarnrc -o \
      -name .yarnrc.yml -o \
      -name .pnpmfile.cjs -o \
      -name .pnpmfile.mjs -o \
      -name pnpmfile.cjs -o \
      -name pnpmfile.mjs -o \
      -name .pnp.cjs -o \
      -name .pnp.loader.mjs -o \
      -name .bunfig.toml -o \
      -name .nvmrc -o \
      -name .node-version -o \
      -name .tool-versions -o \
      -name .mcp.json -o \
      -name mcp.json -o \
      -name .claude.json -o \
      -name claude_desktop_config.json -o \
      -name AGENTS.md -o \
      -name CLAUDE.md -o \
      -name GEMINI.md -o \
      -name '.cursorrules' -o \
      -name '.windsurfrules' -o \
      -name '.roomodes' -o \
      -name '*.code-workspace' -o \
      -name devcontainer.json -o \
      -name '.gitlab-ci.yml' -o \
      -name azure-pipelines.yml -o \
      -name Jenkinsfile -o \
      -name Dockerfile -o \
      -name 'Dockerfile.*' -o \
      -name compose.yml -o \
      -name compose.yaml -o \
      -name 'docker-compose*.yml' -o \
      -name 'docker-compose*.yaml' -o \
      -name .pre-commit-config.yaml -o \
      -name .pre-commit-hooks.yaml -o \
      -name lefthook.yml -o \
      -name lefthook.yaml -o \
      -name lefthook.toml -o \
      -name lefthook.json -o \
      -name 'commitlint.config.*' -o \
      -name 'lint-staged.config.*' -o \
      -name '.lintstagedrc' -o \
      -name '.lintstagedrc.*' \
    \) -print | while IFS= read -r path; do
      remove_path "$path"
    done

  find "$repo_dir" -mindepth 2 \
    \( -name .git -o -name .gitmodules \) -print | while IFS= read -r path; do
      remove_path "$path"
    done

  find "$repo_dir" -path "$repo_dir/.git" -prune -o \
    \( -type f -o -type l \) \( \
      -name '*.exe' -o \
      -name '*.dll' -o \
      -name '*.so' -o \
      -name '*.dylib' -o \
      -name '*.node' -o \
      -name '*.wasm' -o \
      -name '*.jar' -o \
      -name '*.class' -o \
      -name '*.o' -o \
      -name '*.a' -o \
      -name '*.rlib' \
    \) -print | while IFS= read -r path; do
      remove_path "$path"
    done

  find "$repo_dir" -path "$repo_dir/.git" -prune -o \
    -type f -perm -111 -print | while IFS= read -r path; do
      chmod a-x -- "$path"
      log "removed executable bit from $path"
    done

  # Git hooks are local executable entrypoints. Remove samples too, so the
  # directory cannot be mistaken for something safe to copy or enable later.
  find "$repo_dir/.git" -type d -name hooks -print | while IFS= read -r path; do
    remove_path "$path"
  done

  # Local git config can point hooks, fsmonitor, SSH, or included config at
  # executable paths. These commands edit only git metadata and do not execute
  # checkout code.
  git -C "$repo_dir" config --local --unset-all core.hooksPath >/dev/null 2>&1 || true
  git -C "$repo_dir" config --local --unset-all core.fsmonitor >/dev/null 2>&1 || true
  git -C "$repo_dir" config --local --unset-all core.sshCommand >/dev/null 2>&1 || true
  git -C "$repo_dir" config --local --unset-all core.pager >/dev/null 2>&1 || true
  git -C "$repo_dir" config --local --unset-all credential.helper >/dev/null 2>&1 || true
  git -C "$repo_dir" config --local --get-regexp '^(include|includeIf)\.' 2>/dev/null | while IFS=' ' read -r key _; do
    git -C "$repo_dir" config --local --unset-all "$key" >/dev/null 2>&1 || true
  done
  git -C "$repo_dir" config --local --get-regexp '^(filter\..*\.(process|clean|smudge)|diff\..*\.command|merge\..*\.driver|submodule\..*\.update)$' 2>/dev/null | while IFS=' ' read -r key _; do
    git -C "$repo_dir" config --local --unset-all "$key" >/dev/null 2>&1 || true
  done
}

prepare_repo() {
  name="$1"
  repo_dir="$2"
  repo_url="$3"
  repo_ref="${4:-}" # A tag or branch to pin, or empty for the default branch.

  case "$repo_dir" in
    .repos/*) ;;
    *) die "$name path '$repo_dir' is outside .repos" ;;
  esac

  if [ -e "$repo_dir" ] && [ ! -d "$repo_dir/.git" ]; then
    die "$repo_dir exists but is not a git checkout"
  fi

  if [ -d "$repo_dir/.git" ]; then
    origin_url="$(git -C "$repo_dir" remote get-url origin 2>/dev/null || printf '')"
    if [ "$origin_url" != "$repo_url" ]; then
      die "$repo_dir origin is '$origin_url', expected '$repo_url'"
    fi

    if [ "$update" -eq 1 ]; then
      old="$(git -C "$repo_dir" rev-parse --short HEAD)"
      if ! git -C "$repo_dir" fetch --quiet --depth 1 origin "${repo_ref:-HEAD}"; then
        printf '%s: fetch failed, left at %s\n' "$name" "$old" >&2
        return
      fi
      git -C "$repo_dir" reset --quiet --hard FETCH_HEAD
      git -C "$repo_dir" clean --quiet -fd
      git -C "$repo_dir" reflog expire --expire=now --all
      git -C "$repo_dir" gc --quiet --prune=now
      printf '%s %s -> %s\n' "$name" "$old" "$(git -C "$repo_dir" rev-parse --short HEAD)"
    fi

    sanitize_checkout "$repo_dir"
    log "$name ready at $repo_dir"
    return
  fi

  mkdir -p ".repos"
  if [ -n "$repo_ref" ]; then
    git clone --depth 1 --branch "$repo_ref" "$repo_url" "$repo_dir"
  else
    git clone --depth 1 "$repo_url" "$repo_dir"
  fi
  sanitize_checkout "$repo_dir"
  log "$name ready at $repo_dir"
}

while [ "$#" -gt 0 ]; do
  case "$1" in
    --repo)
      shift
      [ "$#" -gt 0 ] || die "--repo requires a name"
      selected_repo="$1"
      ;;
    --quiet)
      quiet=1
      ;;
    --update)
      update=1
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

command -v git >/dev/null 2>&1 || die "git is required"
[ -f "$inventory_file" ] || die "missing inventory: $inventory_file"

matched=0

while IFS='	' read -r name repo_dir repo_url repo_ref; do
  case "$name" in
    ''|'#'*) continue ;;
  esac

  if [ -n "$selected_repo" ] && [ "$selected_repo" != "$name" ]; then
    continue
  fi

  [ -n "$repo_dir" ] || die "missing path for $name"
  [ -n "$repo_url" ] || die "missing URL for $name"

  matched=1
  prepare_repo "$name" "$repo_dir" "$repo_url" "$repo_ref"
done < "$inventory_file"

if [ "$matched" -eq 0 ]; then
  die "no repo named '$selected_repo' in $inventory_file"
fi
