#!/usr/bin/env bash
# Enforces site/* -> test -> main.
# Usage: check-flow.sh <base branch> <head branch>, changed files on stdin.
set -euo pipefail
base=$1
head=$2

if [[ $base == main && $head != test ]]; then
  echo "main은 test 브랜치에서만 병합할 수 있습니다. (현재: $head)"
  exit 1
fi

if [[ $base == test && $head == site/* ]]; then
  dir="sites/${head#site/}/"
  outside=""
  while IFS= read -r file; do
    [[ -z $file || $file == "$dir"* ]] || outside+="  $file"$'\n'
  done
  if [[ -n $outside ]]; then
    echo "$head 브랜치는 $dir 안만 수정할 수 있습니다. 공통 변경은 common/* 브랜치를 쓰세요."
    printf '%s' "$outside"
    exit 1
  fi
fi
echo "브랜치 흐름 확인: $head -> $base"
