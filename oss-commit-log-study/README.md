# oss-commit-log-study

## 何を試すか

Ruby コミッターの近永智之氏が、Ruby のコミットログを毎日読んでブログに書き続けている
というやり方に倣い、C++/Qt の実務 (HMI 開発) に近い OSS のコミットログを継続的に読み、
気づきを `logs/` 以下に日次で書き溜めていく実験。

「良いコードをたくさん読む」ことを目的とし、以下の観点でメモを残す。

- どういう課題に対して、どういう差分で解決しているか
- コミットメッセージの書き方 (背景・原因・トレードオフの説明の仕方)
- レビューでどこが指摘されているか (レビュー文化)
- 自分の本業 (C++/Qt での HMI 開発) に転用できる書き方・パターンはあるか

## 対象 OSS: Qt (qtbase)

対象として [qt/qtbase](https://github.com/qt/qtbase) を選んだ。理由:

- 本業で使っている Qt そのものであり、内部実装を読むことが直接業務知識になる
- コミットが `Change-Id` / `Reviewed-by` / `Pick-to` / `Fixes:` などの規約に沿っており、
  Gerrit によるコードレビュー文化を観察しやすい
- widgets, gui (RHI/描画), corelib など HMI に関係する変更が継続的に入る

## 使い方

```sh
./clone.sh        # ./repo に qtbase を浅い clone (デフォルト depth=100)
cd repo
git log --oneline -30
git show <commit>
```

`repo/` は `.gitignore` 済みで、このリポジトリには含めない (サイズが大きい第三者ソースのため)。
このリポジトリに残すのは `logs/` 以下の読書メモだけ。

新しい日のログを書くときは、`repo` を最新化してから直近のコミットを何本か読み、
`logs/YYYY-MM-DD.md` を追加する。

```sh
cd repo && git fetch --depth 100 origin && git reset --hard origin/dev
```

## 得られた気づき

- 初日 (2026-07-04) の時点では、`constexpr` 化や `style()` 呼び出しのキャッシュなど
  「動くコードを効率化 / モダン化する」小さな変更が多く、
  差分の小ささとコミットメッセージの丁寧さのバランスが参考になった。
  詳細は [logs/2026-07-04.md](./logs/2026-07-04.md) を参照。
