# x-mcp

Claude Code から [X の公式ホスト型 MCP サーバー](https://docs.x.com/tools/mcp) に接続する設定を試す実験フォルダです。

## 何を試したか

X MCP は、Xが2026年6月30日に公開したホスト型 Model Context Protocol サーバーで、自分の X アカウントの権限を使って Claude などの AI ツールが X API と通信できるようにするものです。投稿の検索・トレンド分析・要約などが行えますが、X の Write API とは互換性がないため **X 上への自動投稿はできません**（スパム対策のための仕様）。

リポジトリ直下の `.mcp.json` に、X 公式の MCP サーバーを2つ登録しています（Claude Code はプロジェクト直下の `.mcp.json` を自動で読み込むため、この設定ファイルはリポジトリ直下に置いています）。

- `x` (`https://api.x.com/mcp`): X API 本体への MCP サーバー
- `x-docs` (`https://docs.x.com/mcp`): X の開発者ドキュメント検索用 MCP サーバー

## 使い方

1. このプロジェクトで Claude Code を起動すると、`.mcp.json` に定義された `x` と `x-docs` サーバーが「承認待ち (Pending approval)」として表示されます。
2. 対話モードで `claude` を起動し、プロジェクトを信頼した上でサーバーを承認してください。
3. `/mcp` コマンドを実行し、`x` サーバーを選択して OAuth 2.0 の認証フローを完了します（ブラウザで X アカウントにログインするだけで完了します）。
4. 認証後は `/mcp` パネルにサーバーが接続済みとして表示され、X の検索・分析ツールが利用できるようになります。

## 参考

- [X MCP servers ドキュメント](https://docs.x.com/tools/mcp)
- [Gigazine: 記事](https://gigazine.net/news/20260701-x-mcp/)
