# Claude Code Skills 実験: superpowers vs mattpocock/skills

元記事: https://zenn.dev/kanagen/articles/claude-code-skills-superpowers-vs-mattpocock

## 記事の要点

Claude Code 用の2大スキルセットは「どちらが優れているか」ではなく「解決する問題が違う」。

| | [obra/superpowers](https://github.com/obra/superpowers) | [mattpocock/skills](https://github.com/mattpocock/skills) |
|---|---|---|
| 発火方式 | SessionStart フックで自動注入、"1%でも可能性があれば呼び出す"規律を強制 | 手動呼び出しのみ（フックなし） |
| 得意分野 | brainstorming → git worktree → writing-plans という並列サブエージェント実行のワークフロー | TDD/DDD などエンジニアリング基礎、CONTEXT.md による知識蓄積、GitHub Issues 連携 |
| 併用 | 両方同時に入れると "1%ルール" が mattpocock 側のスキルにも誤発火し、TDD 方針が衝突するため非推奨 |

## この実験でやったこと

同じ小さなタスク（`slugify` 関数を TDD で実装する）を、2つのスキルセットが実際に配布している
SKILL.md の指示に沿って手動でシミュレートし、進め方の違いを体感した。

- `reference/` : 実際の SKILL.md から要点を書き出したもの（出典リンクあり）
- `trial/via-superpowers/` : superpowers の `brainstorming` → `test-driven-development` スキルの手順をなぞった記録
- `trial/via-mattpocock/` : mattpocock/skills の `tdd`（seam 重視・垂直スライス）スキルの手順をなぞった記録
- `RESULTS.md` : 2つを実際にやってみた所感・記事の主張との照合
