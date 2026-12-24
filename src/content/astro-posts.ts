export interface AstroPostMeta {
  slug: string;
  title: string;
  description?: string;
  pubDate: Date;
  updatedDate?: Date;
  tags: string[];
  categories: string[];
  draft?: boolean;
  isAiGenerated?: boolean;
  headings?: { depth: number; slug: string; text: string }[];
}

export const astroPosts: AstroPostMeta[] = [
  {
    slug: 'claude-migration-test',
    title: "運用環境をAntigravityからClaudeへ移行しました",
    description: "開発・運用環境をAntigravity（Gemini）からClaude（Claude Code）へ移行しました。変更した内容と変更していない内容、移行後の運用フローをまとめた、AI生成のテスト記事です。",
    pubDate: new Date("2026-11-04"),
    tags: ["Claude","Antigravity","運用","AI生成"],
    categories: ["PC/IT"],
		draft: true,
    isAiGenerated: true,
    headings: [
      { depth: 2, slug: "intro", text: "はじめに：運用環境をClaudeへ移行しました" },
      { depth: 2, slug: "background", text: "移行の背景" },
      { depth: 2, slug: "what-changed", text: "変更した内容" },
      { depth: 2, slug: "unchanged", text: "変更していないもの" },
      { depth: 2, slug: "workflow", text: "移行後の運用フロー" },
      { depth: 2, slug: "notice", text: "注意事項" },
      { depth: 2, slug: "conclusion", text: "まとめ" }
    ],
  },
  {
    slug: 'nodejs-security-measures',
    title: 'Node.jsの問題と、当サイトにおける脆弱性対策について',
    description:
      'Node.jsで公表されたセキュリティ上の問題（脆弱性）の概要と、当サイトおよび関連サービスで実施した4つの多層防御対策・セキュリティ監査結果について、専門用語を抑えてわかりやすく解説します。',
    pubDate: new Date('2026-10-23T15:00:00+09:00'),
    tags: ['Node.js', 'セキュリティ', 'Web開発', 'Cloudflare', '保守'],
    categories: ['PC/IT'],
    isAiGenerated: true,
    headings: [
      { depth: 2, slug: "intro", text: "はじめに：Webサイトを支える裏方「Node.js」で起きたこと" },
      { depth: 2, slug: "what-is-vulnerability", text: "専門用語なしでわかる！Node.jsの脆弱性とは？" },
      { depth: 3, slug: "why-news", text: "なぜ世界中でニュースになったのか？" },
      { depth: 3, slug: "backdoors-and-packages", text: "「裏口」や「偽の荷物」が持ち込まれる危険性" },
      { depth: 2, slug: "measures", text: "当サイトで実施した具体的な4つの対策" },
      { depth: 3, slug: "measure-1", text: "1. 常に最新の安全基準へ：Node.js 26系へのアップデート" },
      { depth: 3, slug: "measure-2", text: "2. 勝手なプログラム実行を許さない：pnpm v12の厳格な防御設定" },
      { depth: 3, slug: "measure-3", text: "3. クラウド配信環境（Cloudflare）との連動最適化" },
      { depth: 3, slug: "measure-4", text: "4. 運営する全3サイトでの同時セキュリティ監査と「脆弱性ゼロ」確認" },
      { depth: 2, slug: "before-after", text: "セキュリティ対策のBefore / After" },
      { depth: 2, slug: "conclusion", text: "まとめ：安心してサイトをご利用いただくために" }
    ],
  },
  {
    slug: 'win11-kb5083631-preview',
    title:
      '【Windows11 リリースプレビュー】大幅な動作改善・機能強化を含む「KB5083631」リリース。Windowsの品質改善が早くも動き出す？',
    description:
      'Windows Insider Program参加者を対象に、「KB5083631」がリリース。エクスプローラー・設定ウィンドウ・FAT32の容量制限緩和など、幅広い改善と強化が盛り込まれている。',
    pubDate: new Date('2026-04-23'),
    tags: ['Windows', 'Windows11', 'Microsoft', 'Windows Update', 'PC'],
    categories: ['PC/IT'],
    headings: [
      { depth: 2, slug: "windows11-quality-improvement-kb5083631-release", text: "Windows11の品質改善が早くも動き出す？「KB5083631」リリース" },
      { depth: 2, slug: "preview-update-installation-and-notes", text: "プレビュー更新の取得方法と注意事項" },
      { depth: 2, slug: "main-improvements-in-kb5083631", text: "KB5083631の主な改善点" },
      { depth: 3, slug: "file-explorer-behavior-improvements", text: "エクスプローラーの挙動改善" },
      { depth: 3, slug: "settings-window-improvements", text: "設定ウィンドウの機能強化" },
      { depth: 3, slug: "ai-feature-improvements", text: "AI関連の機能強化" },
      { depth: 3, slug: "other-improvements", text: "その他の改善点" },
      { depth: 2, slug: "conclusion", text: "まとめ：機能改善によるMSの「誠意」はユーザーに届くのか？" }
    ],
  },
  {
    slug: 'protools-presentation',
    title:
      '【ProTools布教 第一章】DTMerにはいっぺんでいいから「ProTools」を触ってみてほしい。',
    description: '皆さんのProToolsに対する「イメージ」を私がぶち破ります。',
    pubDate: new Date('2026-03-29T09:03:40+09:00'),
    tags: ['ProTools', '音楽制作', 'DTM', 'DAW'],
    categories: ['音楽'],
    headings: [
      { depth: 2, slug: "protoolsに対するイメージってどんなの", text: "ProToolsに対するイメージってどんなの？" },
      { depth: 2, slug: "protoolsはそんなに特殊ではない", text: "ProToolsはそんなに特殊ではない" },
      { depth: 3, slug: "理由1-他のdawと割と一緒な部分が多い", text: "理由1. 他のDAWと割と一緒な部分が多い" },
      { depth: 3, slug: "理由2-昔と違って気軽に買える使える", text: "理由2. 昔と違って気軽に買える・使える" },
      { depth: 3, slug: "理由3-操作性の融通が利くようになった", text: "理由3. 操作性の融通が利くようになった" },
      { depth: 3, slug: "他の理由あれこれ", text: "他の理由あれこれ" },
      { depth: 2, slug: "知られていないprotoolsのmidi隠れ機能", text: "知られていない？ProToolsのMIDI「隠れ機能」" },
      { depth: 3, slug: "スケールに合わせたノート移動", text: "スケールに合わせたノート移動" },
      { depth: 3, slug: "複製フォーカスビュー", text: "複製＋フォーカスビュー" },
      { depth: 3, slug: "midiノートのトリミング分割", text: "MIDIノートのトリミング・分割" },
      { depth: 2, slug: "個人的にハマった理由レガシーなデザインが一周回って良い", text: "個人的にハマった理由：レガシーなデザインが一周回って良い" },
      { depth: 2, slug: "おすすめのグレードと購入方法", text: "おすすめのグレードと購入方法" },
      { depth: 2, slug: "まとめ", text: "まとめ" }
    ],
  },
  {
    slug: 'backtowin11',
    title:
      'Linuxを多種試し、メインとしてRocky LinuxとDebianを使った結果、Windows11に戻った。',
    description:
      '現在のPCになる前はRyzen(Zen3)で組んでいた。いかんせん流用品が多く、経年劣化の懸念もあった。',
    pubDate: new Date('2026-03-01T04:03:40+09:00'),
    tags: ['Linux', 'Windows', 'PC'],
    categories: ['PC/IT'],
    headings: [
      { depth: 2, slug: "軽快さと自由を求めて行った先は地獄だった", text: "軽快さと自由を求めて行った先は地獄だった" },
      { depth: 3, slug: "linuxに移行しようとしたきっかけ", text: "Linuxに移行しようとしたきっかけ" },
      { depth: 3, slug: "もはやwindowsより悪質なlinuxの困った習慣", text: "もはやWindowsより悪質なLinuxの困った習慣" },
      { depth: 3, slug: "十数年ぶりに味わったフリーズそして使っていくうちに自然に不安定に", text: "十数年ぶりに味わった「フリーズ」、そして使っていくうちに自然に不安定に" },
      { depth: 3, slug: "次の選択それはlinuxに見切りをつけた決定打", text: "次の選択、それはLinuxに見切りをつけた決定打" },
      { depth: 3, slug: "精神を蝕み時間を浪費させたpipewireとflatpak", text: "精神を蝕み、時間を浪費させた「Pipewire」と「Flatpak」" },
      { depth: 3, slug: "自由のために財産を捨てるという馬鹿らしさ", text: "「自由」のために「財産」を捨てるという馬鹿らしさ" },
      { depth: 2, slug: "自由とは何なのか", text: "「自由」とは何なのか" },
      { depth: 3, slug: "人々が商用osやソフトを選ぶ理由", text: "人々が商用OSやソフトを選ぶ理由" },
      { depth: 2, slug: "結びと警鐘", text: "結びと警鐘" },
      { depth: 3, slug: "linuxを使おうと思っている人へ", text: "Linuxを使おうと思っている人へ" },
      { depth: 3, slug: "windowsをこき下ろしlinuxを持ち上げる人々へ", text: "Windowsをこき下ろし、Linuxを持ち上げる人々へ" }
    ],
  },
  {
    slug: 'daw-for-beginner',
    title: '【2025改訂版】初心者向けのDAWなんて存在しない。',
    description:
      '「初心者におすすめのDAWって何？」 という質問に、真っ向から答えます。',
    pubDate: new Date('2025-12-15'),
    tags: ['DAW', '音楽制作', 'DTM', '歌ってみた', 'MIX師', '作曲'],
    categories: ['音楽'],
    headings: [
      { depth: 2, slug: "皆が忘れている創作系ソフトの大前提", text: "皆が忘れている、創作系ソフトの「大前提」" },
      { depth: 3, slug: "価格面", text: "価格面" },
      { depth: 3, slug: "機能面", text: "機能面" },
      { depth: 3, slug: "情報の取得", text: "情報の取得" },
      { depth: 2, slug: "オーディオif付属のdawはただの機能制限版", text: "オーディオIF付属のDAWはただの「機能制限版」" },
      { depth: 2, slug: "情報の多さハードルの高さ", text: "「情報の多さ」＝「ハードルの高さ」" },
      { depth: 3, slug: "調べる方法がわからなければ答えにたどり着けない", text: "調べる方法がわからなければ答えにたどり着けない" },
      { depth: 3, slug: "aiチャットツールに聞けばソフトの種類は関係なくなる", text: "AIチャットツールに聞けばソフトの種類は関係なくなる" },
      { depth: 2, slug: "1-機能名用語の意味を知りたいとき", text: "1. 機能名（用語）の意味を知りたいとき" },
      { depth: 2, slug: "2-やりたいことから逆引きしたいとき", text: "2. やりたいことから逆引きしたいとき" },
      { depth: 2, slug: "3-画面上のボタンや操作で迷ったとき", text: "3. 画面上のボタンや操作で迷ったとき" },
      { depth: 2, slug: "4-設定やトラブルを解決したいとき", text: "4. 設定やトラブルを解決したいとき" },
      { depth: 3, slug: "-より良い回答を得るためのヒント", text: "💡 より良い回答を得るためのヒント" },
      { depth: 2, slug: "でどう選ぶのが正解なの", text: "で、どう選ぶのが正解なの？" },
      { depth: 3, slug: "選ぶ際のポイント", text: "選ぶ際のポイント" },
      { depth: 3, slug: "主要daw仕様表", text: "主要DAW仕様表" },
      { depth: 2, slug: "オーディオインターフェイスを第一優先に", text: "オーディオインターフェイスを第一優先に" },
      { depth: 2, slug: "おまけ主流αのdawの個人的レビュー", text: "おまけ：主流＋αのDAWの個人的レビュー" },
      { depth: 3, slug: "cubase14-pro", text: "Cubase（14 Pro）" },
      { depth: 3, slug: "studio-one5-artistpro-7", text: "Studio One（5 Artist,Pro 7）" },
      { depth: 3, slug: "protools20256-studio202512-artist", text: "ProTools(2025.6 Studio/2025.12 Artist)" },
      { depth: 3, slug: "fl-studio-1", text: "FL Studio" }
    ],
  },
  {
    slug: 'delonghi-mdh-conquer',
    title:
      '【自腹レビュー】デロンギ　マルチダイナミックヒーター「MDHU12」との戦い。新品よりお得な買い方も。',
    description:
      'クリスマス終わりの 2025 年 12 月、以前からすごく気になっていた暖房器具を導入しました。',
    pubDate: new Date('2026-02-01T17:27:00+09:00'),
    tags: ['暖房', '家電', 'レビュー', 'オイルヒーター・オイルレスヒーター'],
    categories: ['レビュー'],
    headings: [
      { depth: 2, slug: "2026-年光熱費との戦いに新兵器新凶器", text: "2026 年、光熱費との戦いに新兵器（新凶器？）" },
      { depth: 3, slug: "prレンタルした製品の-amazon-リンク", text: "【PR】レンタルした製品の Amazon リンク" },
      { depth: 2, slug: "delonghi-デロンギ-マルチダイナミックヒーター-mdhu12-bk-電気ヒーター-ゼロ風暖房-節電-直感操作クリックノブ-リモコン付き-表面温度約-60-節電-8-10-畳-ピュアホワイト--マットブラック-デロンギファミリー登録で-5-年保証", text: "De'Longhi (デロンギ) マルチダイナミックヒーター MDHU12-BK 電気ヒーター ゼロ風暖房 節電 直感操作クリックノブ リモコン付き 表面温度約 60℃ 節電 [8-10 畳] [ピュアホワイト × マットブラック] デロンギファミリー登録で 5 年保証" },
      { depth: 3, slug: "序章出会い", text: "序章：出会い" },
      { depth: 3, slug: "2024-25-シーズンの自室の暖房器具事情", text: "2024-25 シーズンの自室の暖房器具事情" },
      { depth: 3, slug: "第-2-章我が家の冷暖房効率は絶望的で変則的だった", text: "第 2 章：我が家の冷暖房効率は・・・絶望的で、変則的だった" },
      { depth: 3, slug: "ヒーターは窓際に置け置いても無駄な冷気の意外な発生源", text: "「ヒーターは窓際に置け」？置いても無駄な冷気の意外な発生源" },
      { depth: 3, slug: "第-3-章2025-26-シーズンついに-mdh-導入", text: "第 3 章：2025-26 シーズン、ついに MDH 導入" },
      { depth: 2, slug: "闘いの記録そしてレビュー", text: "闘いの記録、そしてレビュー" },
      { depth: 3, slug: "8-10-畳用でも力不足木造や軽量鉄骨はデカめのサイズを選ぶべし", text: "8-10 畳用でも力不足！？木造や軽量鉄骨はデカめのサイズを選ぶべし" },
      { depth: 3, slug: "契約電力に気をつけろ壁コン直は鉄則", text: "契約電力に気をつけろ。壁コン直は鉄則" },
      { depth: 3, slug: "暖かさを求めるな求めるなら補助暖房必須", text: "「暖かさ」を求めるな。求めるなら補助暖房必須" },
      { depth: 3, slug: "最適な用途は寒くない部屋をつくる一番威力を発揮する温度設定と場面", text: "最適な用途は「寒くない部屋」をつくる。一番「威力を発揮する」温度設定と場面" },
      { depth: 2, slug: "1-か月の闘いのまとめかなり癖が強すぎて最近の趣味が-mdh-とのバトルになった", text: "1 か月の闘いのまとめ：かなり癖が強すぎて、最近の趣味が MDH とのバトルになった。" },
      { depth: 2, slug: "革新的に見えるという幻想否進歩は感じる", text: "「革新的に見える」という幻想？否、「進歩」は感じる" },
      { depth: 3, slug: "ちょっと待ってください", text: "ちょっと待ってください。" },
      { depth: 2, slug: "teknos-パネルヒーター壁掛との-2way寒冷地仕様シーズ管-sp-003w", text: "TEKNOS パネルヒーター&壁掛との 2WAY(寒冷地仕様・シーズ管) SP-003W" },
      { depth: 2, slug: "delonghi-デロンギ-コンベクターヒーター-hxj60l12-電気ヒーター-窓際暖房-速暖-乾燥しにくい-燃料補充不要-チャイルドロック-安全設計-8-10-畳-グレー-デロンギファミリー登録で-5-年保証", text: "De'Longhi (デロンギ) コンベクターヒーター HXJ60L12 電気ヒーター 窓際暖房 速暖 乾燥しにくい 燃料補充不要 チャイルドロック 安全設計 [8-10 畳] [グレー] デロンギファミリー登録で 5 年保証" },
      { depth: 3, slug: "デロンギによる車輪の再発明とそこから生まれた進化", text: "デロンギによる「車輪の再発明」と、そこから生まれた「進化」" },
      { depth: 3, slug: "おまけオイルヒーターと比較したときの弱点", text: "おまけ：オイルヒーターと比較したときの「弱点」" },
      { depth: 2, slug: "デロンギ-mdh-は中古価格が異様に安いのでリユース市場は狙い目ただその理由もある", text: "デロンギ MDH は中古価格が異様に安いのでリユース市場は狙い目。ただその理由もある" },
      { depth: 3, slug: "中古相場で狙い目の-mdh2-機種", text: "中古相場で狙い目の MDH2 機種" },
      { depth: 2, slug: "デロンギ-マルチダイナミックヒーターソラーレ-最大-13-畳-ゼロ風暖房-オイルレスヒーター-ピュアホワイト-idh15-wg-デロンギファミリー登録で-5-年保証修理も原則-72-時間以内対応", text: "デロンギ マルチダイナミックヒーターソラーレ 最大 13 畳 ゼロ風暖房 オイルレスヒーター ピュアホワイト IDH15-WG 【デロンギファミリー登録で 5 年保証、修理も原則 72 時間以内対応】" },
      { depth: 3, slug: "wi-fi-モデルは個人的に非推奨", text: "Wi-Fi モデルは個人的に非推奨" },
      { depth: 3, slug: "中古の不安要素デロンギ-mdh-の温度表示画面に時限爆弾があるそして筐体も少しヤワ", text: "中古の不安要素：デロンギ MDH の温度表示画面に「時限爆弾」がある、そして筐体も少しヤワ？" },
      { depth: 2, slug: "本当にまとめ購入使用まで工夫の余地がある冬限定の娯楽品", text: "本当にまとめ：購入～使用まで工夫の余地がある冬限定の娯楽品" }
    ],
  },
  {
    slug: 'protools-introduction',
    title:
      '【ProTools布教 第二章】ProTools初期導入入門 ～ インストールから初期設定まで ～',
    description:
      'ProToolsを布教する者の責任として、初期導入の手順を指南します。',
    pubDate: new Date('2026-03-31T09:03:40+09:00'),
    tags: ['ProTools', '音楽制作', 'DTM', 'DAW'],
    categories: ['音楽'],
    headings: [
      { depth: 2, slug: "protools-install", text: "ProToolsの下準備～インストール" },
      { depth: 3, slug: "letsbuy-audioif", text: "「ASIOドライバ」の準備を推奨。できればオーディオIFを買おう。" },
      { depth: 3, slug: "suggest-from-ai", text: "AIに聞いた厳選3機種" },
      { depth: 3, slug: "ilok-and-avid", text: "iLok・Avidアカウント登録・ダウンロード" },
      { depth: 2, slug: "initset-reco", text: "初回起動～おすすめ設定" },
      { depth: 3, slug: "soundset-caution", text: "注意" },
      { depth: 3, slug: "initstart-andmake", text: "初回起動設定とセッション作成" },
      { depth: 3, slug: "mastermake", text: "マスターがない！！作ろう！そしてテンプレにしよう！" },
      { depth: 3, slug: "prefer-reco", text: "初期設定のおすすめ" },
      { depth: 2, slug: "まとめ他にもtipsなどは色々youtubeの動画やサイト生成aiチャットなども活用を", text: "まとめ：他にもTipsなどは色々。YouTubeの動画やサイト、生成AIチャットなども活用を。" },
      { depth: 3, slug: "personalize-ex", text: "パーソナライズ設定例" }
    ],
  },
  {
    slug: 'x-com-deprecate',
    title: "\"X（旧Twitter）の「コミュニティ機能」5月6日に廃止。後継機能としてチャット機能に「グループチャット」を追加。\"",
    description: "Xのプロダクト責任者が「コミュニティの廃止」と「グループチャットの追加」をポストで発表。実質的な猶予は2週間程度。",
    pubDate: new Date("2026-04-23"),
    tags: ["SNS","X","Twitter"],
    categories: ["PC/IT"],
		draft: true,
    headings: [
      { depth: 2, slug: "intro", text: "Xのプロダクト責任者から発表された衝撃の内容。" },
      { depth: 2, slug: "nikitasaid", text: "2つの「大きな変更」" },
      { depth: 3, slug: "groupchat", text: "グループチャット機能" },
      { depth: 3, slug: "com-deprecation", text: "「コミュニティ」機能の非推奨・廃止" },
      { depth: 2, slug: "impact", text: "影響と今後の展望" },
      { depth: 3, slug: "mycommunity", text: "実は影響をモロに受けています・・・" }
    ],
  },
  {
    slug: 'fl-studio-rto',
    title:
      '【DAW小咄】FL StudioにはRent-to-Ownがよく似合う。早く実装してくれ。',
    description:
      '「一度買えば生涯無料」が魅力のDAW「FL Studio」。しかし初期費用は3万円と高い。さらなる普及の突破口となる「Rent-to-Own」とは！？。',
    pubDate: new Date('2026-05-06'),
    tags: ['DTM', 'DAW', '音楽制作', 'FL Studio', 'サブスク', 'レンタル'],
    categories: ['DTM'],
    headings: [
      { depth: 2, slug: "fl-weakness", text: "FL Studioの「唯一」の弱点" },
      { depth: 3, slug: "fl-grade", text: "FL Studioの各種グレード" },
      { depth: 2, slug: "initial-cost", text: "DAWだけではない。音楽制作を始める費用" },
      { depth: 3, slug: "other-equip", text: "他の機材の購入費用概算" },
      { depth: 2, slug: "split-payment", text: "分割払いという方法もあるが・・・" },
      { depth: 3, slug: "exam", text: "「審査」の壁" },
      { depth: 3, slug: "interest-rates", text: "金利・手数料" },
      { depth: 2, slug: "rent-to-own", text: "Rent-to-Own(レンタル購入)の導入を推す理由" },
      { depth: 3, slug: "vs-subscription", text: "サブスクとの違い、そしてFL Studioとの親和性" },
      { depth: 2, slug: "conclusion", text: "RTOはFL Studioとの親和性大。本格導入が待ち望まれる" }
    ],
  },
	{
		slug: "xbox-cloud-fh6",
		title: "Xbox Cloud Gamingで低スペックでもForza Horizon 6を快適プレイ。この体験から思う今後のPCのあり方。",
		description: "GPUが内蔵グラフィックしかないPCで「Xbox Cloud Gaming」を使用し、Forza Horizon 6をプレイしてみたところ、ほぼ違和感なくプレイが可能でした。そこから思う今後のPCの「形」を自分なりに占ってみます。",
		pubDate: new Date("2026-06-07"),
		tags: ["Xbox", "クラウド", "PRリンク有り"],
		categories: ["PC/IT", "ゲーム"],
		headings: [
		  { depth: 2, slug: "intro", text: "高スペックPCでなくても最新タイトルが遊べる、「Xbox Cloud Gaming」から見るPCの未来" },
		  { depth: 2, slug: "xboxcloudgaming", text: "Xbox Cloud Gamingとは？" },
		  { depth: 2, slug: "experience", text: "サービスを利用するまでの流れ" },
		  { depth: 3, slug: "setup", text: "サービス登録～プレイまで" },
		  { depth: 2, slug: "performance", text: "感想：遅延や画質の乱れなく快適プレイできて驚愕" },
		  { depth: 3, slug: "network", text: "ネットワーク環境について" },
		  { depth: 2, slug: "review", text: "短期間で相当やり込んで、思ったこと。" },
		  { depth: 3, slug: "cloudfuture", text: "「ゲームのクラウド化」は、それ以外にも波及する可能性" },
		  { depth: 2, slug: "conclusion", text: "まとめ" }
		],
	},
	{
		slug: "perplexity-to-google-ai-pro",
		title: "冬に迫るPerplexityの更新。これを機会に「Google AI Pro」を使ってみる。",
		description: "AIチャットツールとして長いこと使ってきた「Perplexity」。無料キャンペーンで手にしたアカウントがもうすぐ更新期限を迎えるので、この際ツールを１つに絞ろうと思い、「コスパの高さ」で白羽の矢が立ったのは「Google AI Pro」プラン。その中身の紹介と、色々触ったレビュー。",
		pubDate: new Date("2026-08-04"),
		tags: ["Gemini", "Google", "Antigravity", "YouTube"],
		categories: ["PC/IT", "レビュー", "生成AI", "AIツール"],
		headings: [
		  { depth: 2, slug: "intro", text: "高機能LLMとの別れが近づく。" },
		  { depth: 2, slug: "service", text: "あくまで「AIサービス単体」であるということ" },
		  { depth: 2, slug: "service", text: "コスパ厨の最適解、「Google AI」プラン" },
		  { depth: 2, slug: "first-imp", text: "初日レビュー：これは「アリ」だ。Googleのエコシステム恐るべし。" },
		  { depth: 3, slug: "chat-memory", text: "チャット品質は「カスタム指示」や「メモリーのインポート」でガチガチに固める。" },
		  { depth: 3, slug: "fineplay-angr", text: "早速素晴らしい働きをしてくれたのは「Antigravity IDE」" },
		  { depth: 3, slug: "ytplite", text: "YouTube Premium Liteがついてくるのが地味に助かる。" },
		  { depth: 2, slug: "summary", text: "まとめ：ただ、本番はここからです。" }
		],
	},
	{
		slug: "windows-uninstall-and-settings-with-ai",
		title: "Windowsの余計なアプリをアンインストールするのに「Antigravity」などのAIエージェントはどれだけ効くのか？",
		description: "Windows 11で余計なアプリをいちいち削除したり、テレメトリ設定やら固定キーやら変えるの面倒って方が多いと思います。そんなときに「Codex」や「Antigravity」などのエージェントは味方になってくれるのか検証！",
		pubDate: new Date("2026-09-13"),
		tags: ["Windows掃除","Windows11","設定","Antigravity","Codex","AIエージェント"],
		categories: ["PC/IT","検証","AI活用"],
		headings: [
		  { depth: 2, slug: "intro", text: "Windowsのいろんなアプリやら設定やら、めんどくさいよね。" }
		],
	},
	{
		slug: "forza-horizon-6-ban",
		title: "【雑記】だから僕はForza Horizon 6をやめた。 ～ 痛車BAN騒動と改善しない不具合",
		description: "2026年9月、大人気AAAタイトルのレーシングゲーム「Forza Horizon 6」にて、痛車リバリーを作成しているユーザーを中心に大量にBANされる自体が発生した。その光景を見て、自分は見切りをつけることにした。放置されている不具合、Xboxクラウドの規制、それに伴う負担増…そして今後の危険性。「FH6から撤退する」という選択を取った理由を解説していく。",
		pubDate: new Date("2026-09-24"),
		tags: ["Forza Horizon 6", "Xbox Cloud Gaming", "痛車"],
		categories: ["PC/IT", "ゲーム"],
		headings: [
		  { depth: 2, slug: "intro", text: "人気タイトルで大騒動。そのきっかけ" },
		  { depth: 2, slug: "summary", text: "まずは騒動の詳細を簡潔に要約" },
		  { depth: 3, slug: "device-ban", text: "痛車のデザインをしていたユーザーが「デバイスBAN」に。" },
		  { depth: 3, slug: "photo-mode-ban", text: "痛車デザイナーのみならず、「フォトモードで痛車が写っているユーザー」まで対象に？" },
		  { depth: 3, slug: "unshared-livery-censorship", text: "運営側によって「未公開・未完成」のリバリーまで”検閲”された報告も" },
		  { depth: 3, slug: "steam-review-drop", text: "Steamレビューに異変。「非常に好評」から「賛否両論」へ２段階落ち。" },
		  { depth: 2, slug: "cloud-gaming-experience", text: "クラウドゲーミングで「身近に遊べるAAAタイトル」だったFH6" },
		  { depth: 2, slug: "unfixed-bugs", text: "改善されない不具合、作られる疎外感" },
		  { depth: 3, slug: "unit-bug", text: "設定で触っても反映されない「単位バグ」" },
		  { depth: 3, slug: "convoy-invite-issue", text: "コンボイで招待を貰っても入れない、公開にしてもらうと弊害も" },
		  { depth: 2, slug: "15-hours-limit", text: "衝撃の「月１５時間制限」というクラウドユーザーを失望させた発表" },
		  { depth: 3, slug: "reason-for-limit", text: "月１５時間の理由を個人的に推測してみる" },
		  { depth: 2, slug: "neglect-of-users", text: "最後の一押し：４ヵ月にわたって繰り広げられた「ユーザー軽視」の集大成" },
		  { depth: 2, slug: "conclusion", text: "まとめ：発売初期から今回までの所感" }
		],
	},
	{
		slug: "cloudflare-worker",
		title: "Cloudflare Worker移行テスト記事＋格闘の記録。",
		description: "これまでローカルでやっていた記事執筆を出先でもできるようリモートで設定しようとしたら色々地獄を見た、というテスト記事兼奮闘記。動作検証の記録です。",
		pubDate: new Date("2026-10-08"),
		tags: ["Cloudflare Worker"],
		categories: ["サイト運営","雑記"],
		draft: true,
		headings: [
		  { depth: 2, slug: "intro", text: "Cloudflare Workerへ移行しました。" },
		  { depth: 2, slug: "ai任せでも大変だった移行作業", text: "AI任せでも大変だった移行作業" },
		  { depth: 3, slug: "cloudflare-workerでの設定方法がまだ広まっていない", text: "Cloudflare Workerでの設定方法がまだ広まっていない？" }
		],
	},
	{
		slug: "pc-vs-ps5",
		title: "【不毛な戦い】ゲーミングPC vs PS5の戦い、そもそも「比較対象」が違う。",
		description: "またもバトルクエストSNSことXで開戦した「ゲーミングPC vs PS5」の戦い。もうええて。",
		pubDate: new Date("2026-10-20"),
		tags: ["PS5", "ゲーミングPC", "自作PC", "BTO"],
		categories: ["PC/IT", "ゲーム"],
		headings: [
		  { depth: 2, slug: "intro", text: "不毛な戦いは観測する限り5日は続いている。" },
		  { depth: 2, slug: "大前提-ゲーム機は-ゲームをするための機器-として特化している", text: "大前提、ゲーム機は「ゲームをするための機器」として特化している" },
		  { depth: 3, slug: "ps5-xboxはゲームだけじゃなくそれ以外の部分もvramで動作させている", text: "PS5/Xboxはゲームだけじゃなくそれ以外の部分もVRAMで動作させている" },
		  { depth: 2, slug: "独占タイトル-の存在-クロスプラットフォームの対応-の両輪", text: "「独占タイトル」の存在、「クロスプラットフォームの対応」の両輪" },
		  { depth: 3, slug: "音ゲー自分語り", text: "音ゲー自分語り" },
		  { depth: 3, slug: "クロスプラットフォームの波に例外はない", text: "クロスプラットフォームの波に例外はない" },
		  { depth: 2, slug: "pcの利便性も勿論忘れてはいけない", text: "PCの利便性も勿論忘れてはいけない。" },
		  { depth: 3, slug: "psやxboxだとaiで遊べない", text: "PSやXboxだとAIで遊べない" },
		  { depth: 3, slug: "いくらクロスプラットフォームが進んだとしても-できないタイトルも勿論ある", text: "いくらクロスプラットフォームが進んだとしても、できないタイトルも勿論ある。" },
		  { depth: 2, slug: "しかし-使う人による-ことも忘れてはいけない", text: "しかし、「使う人による」ことも忘れてはいけない。" },
		  { depth: 3, slug: "最後にひとくち自分語り", text: "最後にひとくち自分語り" }
		],
	},
	{
		slug: "chordlaunchpad-rebuild",
		title: "【お知らせ】現在、ChordLaunchpadの後継アプリを作成中です。",
		description: "現在、GitHub及びMicrosoftストアにて公開中の音楽制作支援ツール「ChordLaunchpad」について、不具合や使いにくさ、実行の遅さなどが出ていました。そのため、C#/WinUI3からC++をベースに作り直すことにしました。",
		pubDate: new Date("2026-11-04"),
		tags: ["ChordLaunchpad","ChordLaunch"],
		categories: ["自作ツール","ChordLaunch"],
		headings: [],
	},
	{
		slug: "holojang-initial-impression",
		title: "【1ヶ月レビュー】「ホロじゃん」は初心者にも経験者にも良い。課題はあるけどね。",
		description: "「ホロじゃん」こと「ホロライブ麻雀」の初日レビュー。雀魂や麻雀一番街、ほか麻雀ゲームから様々な利点を取り、更に動きや機能を洗練させた麻雀ゲームという印象。",
		pubDate: new Date("2026-11-25"),
		updatedDate: new Date("2026-12-25"),
		tags: ["ホロじゃん","雀魂","麻雀一番街","天鳳","MJ"],
		categories: ["ゲーム","レビュー","麻雀"],
		headings: [
		  { depth: 2, slug: "intro", text: "前から期待していた「ホロじゃん」、自身の誕生日についにリリース。" },
		  { depth: 2, slug: "self-ip", text: "他社ゲームとのコラボを経て、自社IPでリリースする凄さ。" },
		  { depth: 2, slug: "game-tempo", text: "全てのゲームのいいとこ取りにプラスアルファな対局テンポとアシスト" },
		  { depth: 3, slug: "assist", text: "アシスト機能の代表例" },
		  { depth: 3, slug: "setting", text: "設定項目" },
		  { depth: 2, slug: "new-title", text: "新規タイトルゆえまだ課題は残る" },
		  { depth: 3, slug: "voice", text: "ホロメンのボイスの頻度調整・ボイス追加" },
		  { depth: 3, slug: "osusume", text: "オススメ表示・役候補アシストの「甘さ」" },
		  { depth: 3, slug: "point", text: "点数移動時の何らかの表示が欲しい" },
		  { depth: 2, slug: "matome", text: "まとめ：多分初期から盛り上がった史上初の麻雀ゲーム。これからに期待。" },
		  { depth: 3, slug: "sug-for-beginner", text: "初心者の方におすすめの遊び方" }
		],
	},
	{
		slug: "mahjong-is-selfish",
		title: "麻雀は、もっと自分勝手に打っていい",
		description: "麻雀である程度のランクまで行ったけど、そこから伸びない・・・その原因は、「他人を気にしすぎる」ことかもしれません。もっと自分勝手に打っていいと個人的には思います。",
		pubDate: new Date("2026-12-04"),
		tags: [],
		categories: ["麻雀","コラム"],
		headings: [
		  { depth: 2, slug: "intro", text: "杞憂民になってない？" },
		  { depth: 2, slug: "selfish", text: "元々麻雀は「自分本位」で考えるゲームである" },
		  { depth: 3, slug: "myself", text: "自分が先制の場合" },
		  { depth: 3, slug: "other", text: "自分が後手を踏んだ場合" },
		  { depth: 3, slug: "question", text: "ここでクエスチョン" },
		  { depth: 3, slug: "点数状況-も自分のためのもの", text: "「点数状況」も自分のためのもの" },
		  { depth: 2, slug: "case2", text: "他人の動きを見るケース" },
		  { depth: 3, slug: "reach", text: "リーチ・染め手・「321の鳴き」" },
		  { depth: 3, slug: "tobi", text: "自分が3位で、飛びそうな人がいるとき" },
		  { depth: 2, slug: "matome", text: "まとめ：麻雀は、もっと自分勝手に打っていい" },
		  { depth: 3, slug: "muse-pr", text: "最後に宣伝" }
		],
	},
	{
		slug: "post-20261210-emit",
		title: "【体験談】愚痴るだけじゃダメ。ちゃんと声を届けないと伝わらない。",
		description: "製品の不具合、ソフトのバグから食料品の違和感・・・それらをいくらSNSで愚痴ったところで、ちゃんと声は届きませんよというお話を実体験を交えてお送りします。",
		pubDate: new Date("2026-12-10"),
		tags: ["CIO","ホロじゃん"],
		categories: ["体験談","雑記"],
		headings: [
		  { depth: 2, slug: "intro", text: "今回遭遇した事案で改めてわかった、「ユーザーの声を届ける」大事さ" },
		  { depth: 2, slug: "section2", text: "ホロじゃんの事例 ～ 小さな不具合から、大きな願望まで。" },
		  { depth: 3, slug: "section2-1", text: "不具合修正" },
		  { depth: 3, slug: "section2-2", text: "牌譜のファイル出力の公式対応の要望" },
		  { depth: 3, slug: "section2-3", text: "ゲーム性に関する要望" },
		  { depth: 3, slug: "section2-4", text: "自動スタンプ機能・場代の重さの是正" },
		  { depth: 3, slug: "section2-5", text: "これらの要望に対してまさかの返答" },
		  { depth: 2, slug: "section3", text: "CIOモバイルバッテリーの事例 ～ Amazonでの返品よりも選んで良かった対応" },
		  { depth: 3, slug: "section3-1", text: "先代モバイルバッテリーの充電不良に悩まされ続けた" },
		  { depth: 3, slug: "section3-2", text: "半個体バッテリーを購入して開封、そしてある問題を発見" },
		  { depth: 2, slug: "section4", text: "まとめ：大事なことはきちんと伝えよう" }
		],
	},
	{
		slug: "mahjong-is-luck",
		title: "【コラム】麻雀は結局運ゲーですよって話",
		description: "麻雀における「運」と「実力」の比率は、自分は7割くらいが運だと思っています。なぜ世界最強が「あっち向いてホイよりクソゲー」と言うのか、点棒の奪い合いというゲーム性とメンタル面から真面目に考えます。",
		pubDate: new Date("2026-12-19"),
		tags: ["麻雀","Mリーグ","雀魂","天鳳","麻雀一番街"],
		categories: ["麻雀","コラム"],
		headings: [
		  { depth: 2, slug: "four-players", text: "「４人で点棒を奪い合う」というゲーム性。奪うか、奪われるか" },
		  { depth: 2, slug: "skill-and-tiles", text: "腕と配牌・ツモは比例しない" },
		  { depth: 2, slug: "mental", text: "少しメンタル面のお話を" },
		  { depth: 3, slug: "tilt", text: "「舐め打ち」によるティルト" },
		  { depth: 3, slug: "unlucky-belief", text: "「不運であるという思い込み」のエピソード" },
		  { depth: 3, slug: "negativity-bias", text: "「トップの嬉しさよりラスの悲しさ悔しさのほうがデカいやつ」の名前" },
		  { depth: 3, slug: "nagare", text: "「流れ論」にも同じようなものがある" },
		  { depth: 2, slug: "take-a-break", text: "不運が続いたら一旦休もう" },
		  { depth: 2, slug: "section5", text: "まとめ：麻雀って特殊なゲームなんです。" }
		],
	}
];

export function getAstroPost(slug: string) {
  return astroPosts.find((post) => post.slug === slug);
}
