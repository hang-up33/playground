#!/bin/sh
# 対象 OSS (Qt の qtbase) を浅い clone で取得するスクリプト。
# clone 先の repo/ はこのリポジトリには含めない (.gitignore 参照)。
set -eu
cd "$(dirname "$0")"

DEPTH="${1:-100}"

if [ -d repo/.git ]; then
    echo "repo/ は既に存在します。最新化するには以下を実行してください:"
    echo "  cd repo && git fetch --depth $DEPTH origin && git reset --hard origin/dev"
    exit 0
fi

git clone --depth "$DEPTH" --no-tags https://github.com/qt/qtbase.git repo
