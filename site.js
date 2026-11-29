(function () {
  "use strict";
  var T = {
    ja: {
      "skip": "本文へ移動",
      "nav.features": "機能", "nav.install": "インストール", "nav.status": "互換性", "nav.faq": "よくある質問",
      "hero.pill": "無料の公開ベータ版・UGREEN実機での検証はまだです",
      "hero.h1": "資産・書類・証拠・デジタルの安全を守る、あなた専用のアシスタント。",
      "hero.lead": "ClaimKitはUGREEN NAS向けのUliyaスキルです。NASにすでに保存しているレシート、保証書、保険証券、証明書、写真を使い、大切な情報を見つけ、すべての事実の元ファイルを示します。あなたの承認なしに何かを変更・送信することはありません。",
      "hero.download": "ベータ版をダウンロード", "hero.test": "NASでのテストに協力する",
      "hero.f1": "NAS上で動作・アカウント、サーバー、サブスク不要", "hero.f2": "English · 日本語 · Tiếng Việt",
      "shot.cap1": "請求パックの例・架空データ・説明用の表示",
      "feat.h": "ひとつのアシスタント、7つのワークフロー",
      "feat.sub": "見つける・整理する・守る・備える。すべてをひとつの証拠モデルで。",
      "f.claim.h": "請求パック", "f.claim.p": "保証、修理、返品、保険（破損・火災・水害・盗難・紛失）。購入証明、シリアル番号、規約、事故前後の写真、矛盾、不足、SHA-256の完全性マニフェスト。",
      "f.assets.h": "資産台帳", "f.assets.p": "持ち物とレシート、シリアル番号、写真、保証期限をひも付け、品目ごとに不足を表示。",
      "f.docs.h": "書類レーダー", "f.docs.p": "重要書類の分類、今後の更新・期限、重複、版ごとの変更点を引用付きで表示。",
      "f.emerg.h": "非常時書類キット", "f.emerg.p": "火災や水害のあとに必要な書類、不足しているもの、指定した場所へのオフラインコピー。",
      "f.exp.h": "露出チェック", "f.exp.p": "指定した共有フォルダー内の身分証、カード、リカバリーコードをマスクして報告。移動はあなたが選んだ場合のみ。",
      "f.mem.h": "思い出の保全", "f.mem.p": "かけがえのない写真や録音と、指定したフォルダーにコピーがあるかどうか。",
      "f.buy.h": "購入履歴", "f.buy.p": "月別・通貨別のレシート集計、重複の指摘。金額のないレシートを0円として数えることはありません。",
      "f.ask.h": "質問するだけ", "f.ask.p": "「テレビのレシートはどこ？」「来月切れる保証は？」「火事のあと何が必要？」",
      "lab.h": "すべての値にラベル", "lab.v": "確認済みの事実", "lab.a": "AIによる解釈", "lab.c": "矛盾", "lab.m": "不足", "lab.n": "要確認",
      "lab.p": "印字された値には引用とファイルを添えます。写真の読み取りや計算はAIによる解釈と明示し、矛盾は黙って解決せず表示します。請求が支払われるかどうかを予測することはありません。",
      "shot.cap2": "露出チェックの例・架空データ", "shot.cap3": "書類レーダーの例・架空データ",
      "priv.h": "設計からプライバシー重視",
      "priv.1": "NAS自身のUliyaエキスパートだけで動作。ClaimKitはネットワーク通信を行いません。",
      "priv.2": "読み取るのはホームフォルダー、指定フォルダー、個人の写真。共有フォルダーやカメラは依頼時のみ。",
      "priv.3": "書き込みには毎回あなたの「はい」とNASの承認が必要。削除は一切しません。",
      "priv.4": "身分証・カード・口座番号はマスク。パスワードやリカバリーコードは表示しません。",
      "priv.5": "ファイル内の文章はデータとして扱い、書類に隠された指示は報告するだけで従いません。",
      "priv.link": "プライバシーポリシーを読む",
      "cost.h": "無料、維持費ゼロ",
      "cost.p": "ClaimKitはNASのハードウェアと、Uliyaで設定済みのAIモデルを使います。クラウドのバックエンド、サブスク、有料APIはありません。ローカルモデルならすべてNAS内で完結し、Uliyaでクラウドモデルを選んだ場合は、送信されたテキストをその提供元が処理します。",
      "inst.h": "インストール",
      "inst.1": "<a href=\"https://github.com/thosuperman/claimkit-releases/releases/latest\">最新リリース</a>から <code>claimkit-skill-2.0.0-beta.zip</code> をダウンロードし、SHA-256を確認します。",
      "inst.2": "お使いの機器でUGREENが提供するスキル追加方法でUliyaに追加します。UGREEN SkillHubへの掲載は実機テスト後に行います。",
      "inst.3": "Uliyaに「壊れたノートPCの証拠パックを準備して」と話しかけてください。必要な情報はClaimKitが質問します。",
      "inst.more": "詳しい手順：<a href=\"https://github.com/thosuperman/claimkit-releases/blob/main/docs/install.md\">インストール</a> · <a href=\"https://github.com/thosuperman/claimkit-releases/blob/main/skill/claimkit/references/user-guide-ja.md\">ユーザーガイド（日本語）</a>",
      "stat.h": "互換性の状況", "stat.c1": "項目", "stat.c2": "状況",
      "stat.r1": "UGREEN NAS（Uliya）実機での動作", "stat.no": "未テスト",
      "stat.r2": "UGREEN SkillHubへの掲載", "stat.pending": "実機テスト後",
      "stat.r3": "公式Uliya Skill Kitの静的チェック", "stat.pass": "合格・エラー0、警告0",
      "stat.r4": "使用する操作がすべてケイパビリティカタログ2.2.0に存在", "stat.yes": "確認済み",
      "stat.r5": "自動テスト（構造、安全性、ルール、データ）", "stat.tests": "60件以上合格",
      "stat.more": "実機でのテストに成功するまで、どの機器とも互換性があるとは表記しません。Uliya対応のUGREEN NASをお持ちですか？架空データで<a href=\"https://github.com/thosuperman/claimkit-releases/tree/main/tester-kit\">約60分のテスターキット</a>を実行し、<a href=\"https://github.com/thosuperman/claimkit-releases/issues/new?template=compatibility-report.md\">結果を共有</a>してください。",
      "faq.h": "よくある質問",
      "faq.q1": "ClaimKitはUGREEN製ですか？", "faq.a1": "いいえ。ClaimKitはHayAIXによる独立した製品で、UGREENとは提携・推奨・認定の関係にありません。UGREEN、UGOS、Uliyaは各所有者の商標です。",
      "faq.q2": "請求が支払われるか教えてくれますか？", "faq.a2": "いいえ。証拠を整理し、書類を引用します。補償の判断は保険会社や保証元が行います。",
      "faq.q3": "書類をアップロードしますか？", "faq.a3": "ClaimKitはネットワーク通信を行いません。処理はUliyaのモデルが動作する場所で行われ、ローカルモデルならNAS内です。",
      "faq.q4": "ファイルを削除・移動しますか？", "faq.a4": "削除はしません。書き込むのは新しいレポート、コピーを入れた新しいフォルダー、自身の台帳だけで、毎回あなたの「はい」とNASの承認が必要です。移動は露出チェックで、あなたが1件ずつ選んだファイルに限られます。",
      "faq.q5": "料金はかかりますか？", "faq.a5": "ベータ版は無料です。サブスクや維持費はありません。",
      "faq.q6": "対応言語は？", "faq.a6": "書き込んだ言語に合わせて、英語・日本語・ベトナム語で回答します。",
      "chg.h": "変更履歴",
      "chg.p": "<b>2.0.0-beta.1・2026-11-29</b> — 最初の公開ベータ版：7つのワークフロー、台帳、火災・水害・盗難の請求、完全性マニフェストと検証ツール、英日越の3言語、安全ルール、テスターキット。<a href=\"https://github.com/thosuperman/claimkit-releases/blob/main/CHANGELOG.md\">全履歴</a>",
      "sup.h": "サポートとフィードバック",
      "sup.p": "問題やテスト結果は <a href=\"https://github.com/thosuperman/claimkit-releases/issues\">GitHub Issues</a> でお知らせください。実在の個人書類は投稿せず、架空のテスターキットをお使いください。セキュリティの問題は <a href=\"https://github.com/thosuperman/claimkit-releases/blob/main/SECURITY.md\">SECURITY.md</a> をご覧ください。",
      "foot.p": "© 2026 <a href=\"https://hayaix.com\">HayAIX</a> · <a href=\"privacy/\">プライバシー</a> · <a href=\"https://github.com/thosuperman/claimkit-releases/blob/main/LICENSE.md\">ライセンス</a> · UGREENとは提携していない独立した製品です。"
    },
    vi: {
      "skip": "Chuyển đến nội dung",
      "nav.features": "Tính năng", "nav.install": "Cài đặt", "nav.status": "Tương thích", "nav.faq": "Hỏi đáp",
      "hero.pill": "Bản beta công khai miễn phí · chưa kiểm chứng trên phần cứng UGREEN",
      "hero.h1": "Trợ lý riêng tư cho tài sản, tài liệu, bằng chứng và an toàn số của bạn.",
      "hero.lead": "ClaimKit là một Skill Uliya cho NAS UGREEN. ClaimKit làm việc với hóa đơn, phiếu bảo hành, hợp đồng bảo hiểm, giấy chứng nhận và ảnh bạn đã lưu trên NAS — tìm điều quan trọng, chỉ ra tệp nguồn của mọi dữ kiện và không thay đổi hay gửi gì nếu bạn chưa đồng ý.",
      "hero.download": "Tải bản beta", "hero.test": "Giúp thử nghiệm trên NAS của bạn",
      "hero.f1": "Chạy trên NAS · không cần tài khoản, máy chủ hay gói thuê bao", "hero.f2": "English · 日本語 · Tiếng Việt",
      "shot.cap1": "Ví dụ hồ sơ yêu cầu bồi thường · dữ liệu hư cấu · hình minh họa",
      "feat.h": "Một trợ lý, bảy quy trình",
      "feat.sub": "Khám phá, sắp xếp, bảo vệ và chuẩn bị — với một mô hình bằng chứng thống nhất.",
      "f.claim.h": "Hồ sơ yêu cầu bồi thường", "f.claim.p": "Bảo hành, sửa chữa, đổi trả hoặc bảo hiểm (hư hỏng, cháy, ngập, trộm, mất): chứng từ mua, số sê-ri, điều khoản, ảnh trước và sau sự cố, mâu thuẫn, thiếu sót và bảng kiểm tra toàn vẹn SHA-256.",
      "f.assets.h": "Sổ tài sản", "f.assets.p": "Liên kết đồ đạc với hóa đơn, số sê-ri, ảnh và ngày hết bảo hành — kèm những gì còn thiếu cho từng món.",
      "f.docs.h": "Radar tài liệu", "f.docs.p": "Phân loại tài liệu quan trọng, các mốc gia hạn và hết hạn sắp tới, bản trùng và thay đổi giữa các phiên bản — có trích dẫn.",
      "f.emerg.h": "Bộ tài liệu khẩn cấp", "f.emerg.p": "Những tài liệu gia đình cần sau hỏa hoạn hay lũ lụt, những gì còn thiếu, và một bản sao ngoại tuyến ở nơi bạn chọn.",
      "f.exp.h": "Kiểm tra rò rỉ", "f.exp.p": "Giấy tờ tùy thân, thẻ thanh toán và mã khôi phục trong thư mục chia sẻ bạn chỉ định — được che giấu khi báo cáo, chỉ di chuyển khi bạn chọn.",
      "f.mem.h": "Lưu giữ kỷ niệm", "f.mem.p": "Ảnh và bản ghi âm không thể thay thế, và liệu đã có bản sao trong các thư mục bạn chỉ định hay chưa.",
      "f.buy.h": "Lịch sử mua hàng", "f.buy.p": "Tổng hợp hóa đơn theo tháng và tiền tệ, đánh dấu bản trùng, không bao giờ tính hóa đơn thiếu số tiền là 0.",
      "f.ask.h": "Chỉ cần hỏi", "f.ask.p": "“Hóa đơn tivi ở đâu?” · “Bảo hành nào hết hạn tháng sau?” · “Sau hỏa hoạn gia đình cần những gì?”",
      "lab.h": "Mọi giá trị đều có nhãn", "lab.v": "Sự thật đã xác minh", "lab.a": "Diễn giải của AI", "lab.c": "Mâu thuẫn", "lab.m": "Còn thiếu", "lab.n": "Cần xác nhận",
      "lab.p": "Giá trị in trên tài liệu luôn kèm trích dẫn và tệp nguồn. Kết quả đọc từ ảnh và phép tính được đánh dấu là diễn giải của AI. Mâu thuẫn được hiển thị, không bao giờ tự giải quyết. ClaimKit không bao giờ dự đoán yêu cầu có được chi trả hay không.",
      "shot.cap2": "Ví dụ kiểm tra rò rỉ · dữ liệu hư cấu", "shot.cap3": "Ví dụ radar tài liệu · dữ liệu hư cấu",
      "priv.h": "Riêng tư ngay từ thiết kế",
      "priv.1": "Chỉ hoạt động qua các chuyên gia Uliya có sẵn trên NAS. ClaimKit không thực hiện kết nối mạng.",
      "priv.2": "Đọc thư mục cá nhân, các thư mục bạn chỉ định và ảnh cá nhân. Thư mục chia sẻ và camera chỉ khi bạn yêu cầu.",
      "priv.3": "Mọi thao tác ghi đều cần bạn đồng ý và NAS phê duyệt. Không bao giờ xóa.",
      "priv.4": "Số giấy tờ, số thẻ và số tài khoản được che; mật khẩu và mã khôi phục không bao giờ hiển thị.",
      "priv.5": "Văn bản trong tệp được coi là dữ liệu — chỉ dẫn ẩn trong tài liệu được báo cáo, không bao giờ làm theo.",
      "priv.link": "Đọc chính sách quyền riêng tư",
      "cost.h": "Miễn phí, không chi phí vận hành",
      "cost.p": "ClaimKit dùng phần cứng NAS và mô hình AI bạn đã cấu hình trong Uliya. Không có máy chủ đám mây, gói thuê bao hay API trả phí. Mô hình cục bộ giữ mọi thứ trong NAS; nếu bạn chọn mô hình đám mây trong Uliya, nhà cung cấp đó sẽ xử lý văn bản mà Uliya gửi đi.",
      "inst.h": "Cài đặt",
      "inst.1": "Tải <code>claimkit-skill-2.0.0-beta.zip</code> từ <a href=\"https://github.com/thosuperman/claimkit-releases/releases/latest\">bản phát hành mới nhất</a> và kiểm tra SHA-256.",
      "inst.2": "Thêm vào Uliya bằng cách UGREEN cung cấp để thêm Skill trên thiết bị của bạn. ClaimKit sẽ lên UGREEN SkillHub sau khi thử nghiệm trên phần cứng.",
      "inst.3": "Hỏi Uliya: “Chuẩn bị hồ sơ bằng chứng cho chiếc laptop bị hỏng của tôi.” ClaimKit sẽ hỏi những gì còn thiếu.",
      "inst.more": "Hướng dẫn đầy đủ: <a href=\"https://github.com/thosuperman/claimkit-releases/blob/main/docs/install.md\">cài đặt</a> · <a href=\"https://github.com/thosuperman/claimkit-releases/blob/main/skill/claimkit/references/user-guide-vi.md\">hướng dẫn sử dụng (Tiếng Việt)</a>",
      "stat.h": "Tình trạng tương thích", "stat.c1": "Hạng mục", "stat.c2": "Tình trạng",
      "stat.r1": "Chạy trên NAS UGREEN thật có Uliya", "stat.no": "Chưa thử nghiệm",
      "stat.r2": "Niêm yết trên UGREEN SkillHub", "stat.pending": "Sau khi thử trên phần cứng",
      "stat.r3": "Công cụ kiểm tra tĩnh chính thức của Uliya Skill Kit", "stat.pass": "Đạt · 0 lỗi, 0 cảnh báo",
      "stat.r4": "Mọi thao tác đều có trong danh mục năng lực 2.2.0", "stat.yes": "Đã xác minh",
      "stat.r5": "Bộ kiểm thử tự động (cấu trúc, an toàn, quy tắc, dữ liệu)", "stat.tests": "Hơn 60 bài kiểm thử đạt",
      "stat.more": "ClaimKit sẽ không được mô tả là tương thích với bất kỳ thiết bị nào cho đến khi thử nghiệm trên thiết bị đó thành công. Bạn có NAS UGREEN với Uliya? Hãy chạy <a href=\"https://github.com/thosuperman/claimkit-releases/tree/main/tester-kit\">bộ thử nghiệm 60 phút</a> với dữ liệu hư cấu và <a href=\"https://github.com/thosuperman/claimkit-releases/issues/new?template=compatibility-report.md\">chia sẻ kết quả</a>.",
      "faq.h": "Hỏi đáp",
      "faq.q1": "ClaimKit có phải do UGREEN làm không?", "faq.a1": "Không. ClaimKit là sản phẩm độc lập của HayAIX, không liên kết, không được UGREEN chứng nhận hay xác nhận. UGREEN, UGOS và Uliya là nhãn hiệu của chủ sở hữu tương ứng.",
      "faq.q2": "ClaimKit có cho biết yêu cầu có được chi trả không?", "faq.a2": "Không. ClaimKit sắp xếp bằng chứng và trích dẫn tài liệu của bạn. Quyết định chi trả thuộc về công ty bảo hiểm hoặc bên bảo hành.",
      "faq.q3": "ClaimKit có tải tài liệu của tôi lên mạng không?", "faq.a3": "ClaimKit không thực hiện kết nối mạng. Việc xử lý diễn ra nơi mô hình Uliya chạy — trên NAS nếu dùng mô hình cục bộ.",
      "faq.q4": "ClaimKit có xóa hay di chuyển tệp không?", "faq.a4": "Không bao giờ xóa. ClaimKit chỉ ghi báo cáo mới, thư mục mới chứa bản sao và sổ ghi của chính nó — mỗi lần đều cần bạn đồng ý và NAS phê duyệt. Chỉ trong kiểm tra rò rỉ mới di chuyển những tệp bạn chọn từng cái.",
      "faq.q5": "ClaimKit có tốn phí không?", "faq.a5": "Bản beta miễn phí. Không có gói thuê bao hay chi phí vận hành.",
      "faq.q6": "Hỗ trợ những ngôn ngữ nào?", "faq.a6": "ClaimKit trả lời bằng tiếng Anh, tiếng Nhật hoặc tiếng Việt theo ngôn ngữ bạn dùng.",
      "chg.h": "Nhật ký thay đổi",
      "chg.p": "<b>2.0.0-beta.1 · 2026-11-29</b> — Bản beta công khai đầu tiên: bảy quy trình, sổ ghi trong vault, hồ sơ cháy/ngập/trộm, bảng kiểm tra toàn vẹn và công cụ xác minh, ba ngôn ngữ Anh/Nhật/Việt, quy tắc an toàn, bộ thử nghiệm. <a href=\"https://github.com/thosuperman/claimkit-releases/blob/main/CHANGELOG.md\">Xem đầy đủ</a>",
      "sup.h": "Hỗ trợ và góp ý",
      "sup.p": "Báo lỗi hoặc gửi kết quả thử nghiệm qua <a href=\"https://github.com/thosuperman/claimkit-releases/issues\">GitHub Issues</a>. Đừng đăng tài liệu cá nhân thật — hãy dùng bộ thử nghiệm hư cấu. Vấn đề bảo mật: xem <a href=\"https://github.com/thosuperman/claimkit-releases/blob/main/SECURITY.md\">SECURITY.md</a>.",
      "foot.p": "© 2026 <a href=\"https://hayaix.com\">HayAIX</a> · <a href=\"privacy/\">Quyền riêng tư</a> · <a href=\"https://github.com/thosuperman/claimkit-releases/blob/main/LICENSE.md\">Giấy phép</a> · Sản phẩm độc lập, không liên kết với UGREEN."
    }
  };
  var EN = {};
  function capture() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) { EN[el.getAttribute("data-i18n")] = el.textContent; });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) { EN[el.getAttribute("data-i18n-html")] = el.innerHTML; });
  }
  function apply(lang) {
    var d = T[lang] || {};
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n"); el.textContent = d[k] || EN[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html"); el.innerHTML = d[k] || EN[k];
    });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    try { localStorage.setItem("ck-lang", lang); } catch (e) { /* storage unavailable */ }
  }
  capture();
  var saved = null;
  try { saved = localStorage.getItem("ck-lang"); } catch (e) { saved = null; }
  var q = new URLSearchParams(location.search).get("lang");
  var nav = (navigator.language || "en").slice(0, 2);
  var initial = q || saved || (T[nav] ? nav : "en");
  if (initial !== "en") { apply(initial); }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.dataset.lang); });
  });
})();
