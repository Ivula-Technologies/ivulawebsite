#!/usr/bin/env bash
# Commit a built site to the cpanel-deploy branch as site/, with .cpanel.yml
# at the root. Usage: publish.sh <built dir> <cpanel.yml> <remote url> <source sha>
set -euo pipefail
built=$1 cpanel_yml=$2 url=$3 sha=$4
branch=cpanel-deploy
work=$(mktemp -d)

if git ls-remote --exit-code --heads "$url" "$branch" >/dev/null 2>&1; then
  git clone --quiet --depth 1 --branch "$branch" "$url" "$work"
else
  git init --quiet -b "$branch" "$work"
  git -C "$work" remote add origin "$url"
fi

find "$work" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
mkdir "$work/site"
cp -R "$built/." "$work/site/"
cp "$cpanel_yml" "$work/.cpanel.yml"

cd "$work"
git add -A
if git diff --cached --quiet; then
  echo "No change in the built site; nothing to publish."
  exit 0
fi
git -c user.name="Ivula deploy" -c user.email="info@ivulatechnologies.com" \
  commit --quiet -m "Build of ${sha:0:7}"
git push --quiet origin "HEAD:$branch"
echo "Published ${sha:0:7} to $branch."
