export type BlogPost = {
    id: number;
    title: string;
    date: string;
    summary: string;
    thumbnail: string;
    url?: string;
};

export const blogPosts: BlogPost[] = [
    {
        id: 20261221,
        title: "そのAIで作ったテストコード、十分？分岐を図解して検証する",
        date: "2026-12-21",
        summary: "この記事は「AIが書いたコードのレビュー、どうしてる？工夫・苦労話・あるあるを何でもシェアしよう！」の23日目の記事です。AIでテストコードを爆速で作れるようになった結果、「そのテストに抜け漏れがないか、どうやって確認すればいいのか？」という課題に向き合います。",
        thumbnail: "/profile/img/qiita20261221.jpeg",
        url: "https://qiita.com/ho-rai/items/a3a002c37d948692f15c"
    },
    {
        id: 20261129,
        title: "PostgreSQL19新機能 ON CONFLICT DO SELECT解説",
        date: "2026-11-29",
        summary: "PostgreSQL 19で追加された新機能「ON CONFLICT DO SELECT」を解説。データの存在確認から登録・取得までを1回のクエリで書ける仕組みを紹介します。",
        thumbnail: "/profile/img/qiita20261129.jpeg",
        url: "https://qiita.com/ho-rai/items/5112fcebc889780ad0f6"
    },
    {
        id: 20261011,
        title: "メールアドレス認証をメール以外で行うChrome新仕様EVPをJavaで実装検証してみた",
        date: "2026-10-11",
        summary: "Google Chromeのメール確認新仕様（Email Verification Protocol）をJavaで実装・検証した記事。確認メールを開く手間を減らす新しいブラウザ認証基盤を解説します。",
        thumbnail: "/profile/img/qiita20261011.jpeg",
        url: "https://qiita.com/ho-rai/items/fa0cccd0e75b4ff72f28"
    },
    {
        id: 20260921,
        title: "Jevのような分類の実施をGemini Nanoで自作してみた話",
        date: "2026-09-21",
        summary: "外部APIを叩かず、ブラウザ内のローカルLLM（Gemini Nano）を使って完全無料・高速で選択肢判定やテキスト分類を実装する方法をまとめた記事です。",
        thumbnail: "/profile/img/qiita20260921.jpeg",
        url: "https://qiita.com/ho-rai/items/4faeb79995a4ceb24087"
    },
    {
        id: 20260829,
        title: "開発がもっと便利に！Github経由のClaudeCodeスキル共有術",
        date: "2026-08-29",
        summary: "Claude Code向けに作成したスキルをGitHub CLI経由で配布・共有するための構成と手順をまとめた記事です。",
        thumbnail: "/profile/img/qiita20260829.jpeg",
        url: "https://qiita.com/ho-rai/items/e5093b65319bb042582b"
    },
    {
        id: 20260726,
        title: "完全無料のChrome AI翻訳！Translator API実装法",
        date: "2026-07-26",
        summary: "Chromeに搭載されたBuilt-in AIのTranslator APIを使って、完全無料で動作するAI翻訳ツールを検証・実装した内容のまとめです。",
        thumbnail: "/profile/img/qiita20260726.jpeg",
        url: "https://qiita.com/ho-rai/items/7bf46d3060d65c025c51"
    },
    {
        id: 20260628,
        title: "Lambdaを使ってRDSの起動停止をSlackから行えるようにした話",
        date: "2026-06-28",
        summary: "EventBridgeスケジュールによるRDS起動・停止の自動化に加え、Slackから対話的に操作するサーバーレス構成とSlack/Lambda認証の仕組みを整理した記事です。",
        thumbnail: "/profile/img/qiita20260628.jpeg",
        url: "https://qiita.com/ho-rai/items/3ffae9a26235744ac800"
    },
    {
        id: 20260531,
        title: "MCPの認証をSpringAI MCPの基本機能で実現する！！",
        date: "2026-05-31",
        summary: "SpringAIのMCP（Model Context Protocol）でHTTP経由のMCPサーバーを安全に公開するための認証・セキュリティの仕組みを整理した記事です。",
        thumbnail: "/profile/img/qiita20260531.jpeg",
        url: "https://qiita.com/ho-rai/items/96e743ad82062423b82c"
    },
    {
        id: 20260426,
        title: "Chromeの新機能「Geminiに相談」を検証！既存のGeminiとの違いと注意点",
        date: "2026-04-26",
        summary: "ChromeのサイドパネルからGeminiにチャットできる新機能「Geminiに相談」を検証し、既存のGeminiとの違いと注意点をまとめた記事です。",
        thumbnail: "/profile/img/qiita20260426.jpeg",
        url: "https://qiita.com/ho-rai/items/fda97cc53be03a2d716b"
    },
    {
        id: 20260322,
        title: "GeminiCLIを複数同時実行！Dockerで作るAI並行開発環境",
        date: "2026-03-22",
        summary: "Dockerを活用してGeminiCLIを複数同時に実行し、ローカル環境を競合させずにAI並行開発を行う環境の作り方をまとめた記事です。",
        thumbnail: "/profile/img/qiita20260322.jpeg",
        url: "https://qiita.com/ho-rai/items/a5fd9a111a348526ce6d"
    },
    {
        id: 20260211,
        title: "WebページがAIにさまざまな機能を提供する！？　Chromeが提供するWebMCPの実装調査",
        date: "2026-02-11",
        summary: "Googleが告知したAIエージェント向け「WebMCP」のEarly Previewについて、Webサイト上のツールを直接呼び出せる仕組みを調査・検証した記事です。",
        thumbnail: "/profile/img/qiita20260211.jpeg",
        url: "https://qiita.com/ho-rai/items/443a037674ec028b1524"
    },
    {
        id: 20260118,
        title: "Antigravityのスキルで、実装・レビュー・修正まで一貫してできるようになった話",
        date: "2026-01-18",
        summary: "GoogleのIDE「Antigravity」に追加された「スキル」機能を使い、実装・レビュー・修正の一連の手順を自動化・効率化した実践記事です。",
        thumbnail: "/profile/img/qiita20260118.jpeg",
        url: "https://qiita.com/ho-rai/items/cb76efb490898c778a45"
    },
    {
        id: 20251212,
        title: "【2026年正式リリース予定】Chromeに拡張されるChrome DevTools MCP用の設定を有効にしてAIエージェントから操作してみる",
        date: "2025-12-12",
        summary: "Chrome Canary版で先行公開されたChrome DevTools MCPの拡張機能について、設定方法とAIエージェントからの操作を検証した記事です。",
        thumbnail: "/profile/img/qiita20251212.jpeg",
        url: "https://qiita.com/ho-rai/items/969b562c40dadeec9a56"
    },
    {
        id: 20251124,
        title: "Googleの新IDE「Antigravity」検証：Google Antigravityで直感的なブラウザ操作を試す",
        date: "2025-11-24",
        summary: "2025年11月に公開されたGoogleの新しい開発ツール「Antigravity」のブラウザ自動操作機能について、手順と検証結果をまとめた記事です。",
        thumbnail: "/profile/img/qiita20251124.jpeg",
        url: "https://qiita.com/ho-rai/items/225d0946603d643232e2"
    },
    {
        id: 202501027,
        title: "AWS Knowledge MCPを試す：公式ナレッジベースAI検索の可能性",
        date: "2025-10-27",
        summary: "AWS Knowledge MCPが正式リリースされたので、早速試してみました。本記事では、その概要と、実際に使ってみてわかったこと、特に従来のLLM（大規模言語モデル）検索との比較や、ドキュメント整理の能力についてまとめます。",
        thumbnail: "/profile/img/qiita20251027.jpeg",
        url: "https://qiita.com/ho-rai/items/6b56e65cd6bf44d46cd0"
    },
    {
        id: 202500926,
        title: "【検証】Chrome DevToolsのMCPをGeminiCLIで試す！E2Eテストへの可能性と課題",
        date: "2025-09-26",
        summary: "Chrome DevToolsのMCP（Minimal Chrome Platform）が公開されたので、GeminiCLIを使ってその機能を早速試してみました。このMCPを利用すれば、CLI（コマンドラインインターフェース）からChromeを操作でき、E2E（End-to-End）テストなどへの活用ができそうなので触ってみました。",
        thumbnail: "/profile/img/qiita20250926.jpeg",
        url: "https://qiita.com/ho-rai/items/97b1141f378c63071268"
    },
    {
        id: 20250830,
        title: "サーバーレスAPIを安全に！CloudFrontとLambdaとGitHub Actionsで作るセキュアな仕組み",
        date: "2025-08-30",
        summary: "",
        thumbnail: "/profile/img/283700489d23ca623722.jpeg",
        url: "https://qiita.com/ho-rai/items/283700489d23ca623722"
    },
    {
        id: 20250730,
        title: "【構築メモ】Next.jsをCloudFront+S3でセキュアにホスティング！GitHub ActionsでCI/CDも構築",
        date: "2025-07-30",
        summary: "",
        thumbnail: "/profile/img/fb6fc7aeb2d2cced27f9.jpeg",
        url: "https://qiita.com/ho-rai/items/fb6fc7aeb2d2cced27f9"
    },
    {
        id: 20250629,
        title: "AIコード生成「Cline」実践記：爆速開発の裏にあった課題と解決策",
        date: "2025-06-29",
        summary: "Backlogのタスク管理を便利にするAI関連機能をClineで実装してみた感想と、開発の中で見えた課題・解決策をまとめた記事です。",
        thumbnail: "/profile/img/qiita20250629.jpeg",
        url: "https://qiita.com/ho-rai/items/5be6ce9cdfad3ebf3d55"
    },
    {
        id: 20250602,
        title: "Javaのライブラリ「SpringAI」を使ってMCPサーバー作成を試してみた！",
        date: "2025-06-02",
        summary: "",
        thumbnail: "/profile/img/20250526141305.png",
        url: "https://toranoana-lab.hatenablog.com/entry/2025/06/02/100000"
    },
    {
        id: 20250529,
        title: "【実体験】GitHubの隠れた挙動：プルリクエストのマージで他のプルリクエストも「マージ済み」に！",
        date: "2025-05-29",
        summary: "",
        thumbnail: "/profile/img/20250529_blog.jpeg",
        url: "https://qiita.com/ho-rai/items/c104033ef18a42a0c3ec"
    },
    {
        id: 1,
        title: "Clineの日本語設定どこで設定している？ プロンプト？ Custom Instructions? Advanced Settings?",
        date: "2025-04-27",
        summary: "",
        thumbnail: "/profile/img/20250427.jpeg",
        url: "https://qiita.com/ho-rai/items/499b8d473cd647d80277"
    },
    {
        id: 6,
        title: "Gemini Code Assist for GitHubを使いプルリクをギャル口調でレビューしてもらう!GoogleのAIコードレビュー試してみた!",
        date: "2025-04-24",
        summary: "",
        thumbnail: "/profile/img/20250418174251.jpg",
        url: "https://qiita.com/ho-rai/items/499b8d473cd647d80277"
    },
    {
        id: 7,
        title: "4月までに読める！新年度のスタートに役立つビジネス書3選",
        date: "2025-03-18",
        summary: "4月までに読める！新年度のスタートに役立つビジネス書3選",
        thumbnail: "/profile/img/20250313161505.png",
        url: "https://toranoana-lab.hatenablog.com/entry/2025/03/18/120000"
    },
    {
        id: 2,
        title: "テーブル構造をAIに質問！NotebookLMを活用したDB調査チャットボットの作り方",
        date: "2025-03-10",
        summary: "テーブル構造をAIに質問！NotebookLMを活用したDB調査チャットボットの作り方",
        thumbnail: "/profile/img/20250310.jpeg",
        url: "https://qiita.com/ho-rai/items/71e87fcfccc45ccf43f4"
    },
    {
        id: 3,
        title: "Chrome 134の新機能！Dialog要素がより簡単に閉じられるようになる！",
        date: "2025-02-25",
        summary: "Chrome 134の新機能！Dialog要素がより簡単に閉じられるようになる！",
        thumbnail: "/profile/img/20250225.jpeg",
        url: "https://qiita.com/ho-rai/items/04962e5614d905b52929"
    },
    {
        id: 4,
        title: "たった100円で10万リクエスト！超低コストAPIを作ってみた",
        date: "2025-01-31",
        summary: "たった100円で10万リクエスト！超低コストAPIを作ってみた",
        thumbnail: "/profile/img/202501.jpeg",
        url: "https://qiita.com/ho-rai/items/657b24f536a69a44427e"
    },
    {
        id: 20241202,
        title: "OpenAIのEmbeddingは実際どのように解釈されているのか検証する",
        date: "2024-12-02",
        summary: "ChatGPTアドベントカレンダー13日目の記事。OpenAIが提供するEmbedding APIの仕組みと解釈のされ方を検証したまとめです。",
        thumbnail: "/profile/img/qiita20241202.jpeg",
        url: "https://qiita.com/ho-rai/items/ad2b89adfa5ff67e708b"
    }
];
