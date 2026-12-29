export type Project = {
  id: string;
  name: string;
  description: string;
  language?: string;
  url: string;
  demoUrl?: string;
  updatedAt: string;
};

export const projects: Project[] = [
  {
    id: "ip2cidr",
    name: "ip2cidr",
    description:
      "複数のIPアドレス（IPv4/IPv6）に対して whois を実行し、CIDR・登録組織・国コードなどを集約するJavaライブラリおよびCLIツール。",
    language: "Java",
    url: "https://github.com/pawn-4-git/ip2cidr",
    updatedAt: "2026-12-28",
  },
  {
    id: "claudecode-skills",
    name: "claudecode-skills",
    description:
      "Claude Code などの AI コーディングエージェント向けエージェントスキルを管理・配布するリポジトリ。",
    language: "Python",
    url: "https://github.com/pawn-4-git/claudecode-skills",
    updatedAt: "2026-12-23",
  },
  {
    id: "email-verification-sample",
    name: "email-verification-sample",
    description:
      "Google Chrome のメール確認プロトコル（RFC 9901 SD-JWT+KB）に準拠した、Java Spring Boot によるメールアドレス暗号検証サンプル。",
    language: "Java",
    url: "https://github.com/pawn-4-git/email-verification-sample",
    updatedAt: "2026-12-19",
  },
  {
    id: "Screen-Capture-Blur-Studio",
    name: "Screen-Capture-Blur-Studio",
    description: "画面キャプチャーとぼかしをつけられるChrome拡張機能",
    language: "JavaScript",
    url: "https://github.com/pawn-4-git/Screen-Capture-Blur-Studio",
    updatedAt: "2026-11-22",
  },
  {
    id: "nano-judgement.js",
    name: "nano-judgement.js",
    description:
      "Chrome 組み込み AI（Gemini Nano）の Prompt API を利用し、文脈と選択肢から妥当性をブラウザ内で完全ローカル判定する軽量 JavaScript ライブラリ。",
    language: "HTML",
    url: "https://github.com/pawn-4-git/nano-judgement.js",
    updatedAt: "2026-09-21",
  },
  {
    id: "RakutenWebServiceLibrary",
    name: "RakutenWebServiceLibrary",
    description:
      "楽天ウェブサービス API へのアクセスを Java（Java 8 以降）から行うためのライブラリ。",
    language: "Java",
    url: "https://github.com/pawn-4-git/RakutenWebServiceLibrary",
    updatedAt: "2026-06-13",
  },
  {
    id: "test_springai_mcp_apikey",
    name: "test_springai_mcp_apikey",
    description: "SpringAIでMCPで実装するAPIキーでの認証のサンプルコード",
    language: "Java",
    url: "https://github.com/pawn-4-git/test_springai_mcp_apikey",
    updatedAt: "2026-05-31",
  },
  {
    id: "webmcp_test",
    name: "webmcp_test",
    description:
      "WebMCP API の動作テスト用プロジェクト（商品ページのレビュー情報取得ツール実装サンプル）。",
    language: "HTML",
    url: "https://github.com/pawn-4-git/webmcp_test",
    updatedAt: "2026-03-03",
  },
  {
    id: "ai-mon",
    name: "ai-mon",
    description: "自作問題集用アプリケーション",
    language: "JavaScript",
    url: "https://github.com/pawn-4-git/ai-mon",
    updatedAt: "2026-01-29",
  },
  {
    id: "antigravity_skill_test",
    name: "antigravity_skill_test",
    description: "",
    language: "Java",
    url: "https://github.com/pawn-4-git/antigravity_skill_test",
    updatedAt: "2026-01-18",
  },
  {
    id: "ConnpassMCP",
    name: "ConnpassMCP",
    description: "非公式のConnpassを使用したイベント検索ツール",
    language: "Java",
    url: "https://github.com/pawn-4-git/ConnpassMCP",
    updatedAt: "2026-01-02",
  },
  {
    id: "aws_knowledge_mcp_sample",
    name: "aws_knowledge_mcp_sample",
    description:
      "AWS Knowledge MCP を使用した結果の HTML サンプルを保存しているリポジトリ。",
    language: "HTML",
    url: "https://github.com/pawn-4-git/aws_knowledge_mcp_sample",
    demoUrl: "https://pawn-4-git.github.io/aws_knowledge_mcp_sample/",
    updatedAt: "2025-10-26",
  },
  {
    id: "backlogAgileExtension",
    name: "backlogAgileExtension",
    description:
      "Backlog のボード上に課題名の () / [] 数値から予定と実績を集計・表示するスクラム用 Chrome 拡張機能。",
    language: "JavaScript",
    url: "https://github.com/pawn-4-git/backlogAgileExtension",
    updatedAt: "2025-06-29",
  },
];
