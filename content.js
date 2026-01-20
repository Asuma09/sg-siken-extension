// content.js （ID判定モード）

console.log("★拡張機能: ID判定モード起動");

// 1. 重複保存防止用
let lastSavedHash = "";

// 2. クリックを監視（Captureモード）
window.addEventListener("click", (e) => {
  // クリックされた要素の中から「回答ボタン(.selectBtn)」を探す
  const clickedBtn = e.target.closest(".selectBtn");

  if (clickedBtn) {
    console.log("◎ 回答ボタンクリック:", clickedBtn);

    // サイト側の処理（正誤判定でIDが付与されるなど）を待つため、少しだけ遅らせてチェック
    setTimeout(() => {
      checkButtonId(clickedBtn);
    }, 200); 
  }
}, true);


// 3. IDを見て正解・不正解を決める関数
function checkButtonId(btn) {
  // ★ここが新しい判定ロジックです
  // ボタンのIDが "t" なら正解、それ以外なら不正解
  const isCorrect = (btn.id === "t");
  const result = isCorrect ? "正解" : "不正解";

  console.log(`◎ 判定結果: [${result}] (ID=${btn.id || "なし"})`);

  // --- 問題文の取得 ---
  const qHeader = document.querySelector("h3.qno");
  let questionText = "問題文不明";

  if (qHeader && qHeader.nextElementSibling) {
    questionText = qHeader.nextElementSibling.innerText.replace(/\s+/g, ' ').trim();
  }

  // --- 保存実行 ---
  saveData(questionText, result);
}


// 4. 保存用関数
function saveData(q, r) {
  // 直前と同じ問題なら保存しない
  if (q === lastSavedHash) return;

  chrome.storage.local.get({ logs: [] }, (data) => {
    const newLogs = data.logs;
    const now = new Date();
    // 日付フォーマット: YYYY/M/D HH:mm
    const dateStr = `${now.getFullYear()}/${now.getMonth()+1}/${now.getDate()} ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;

    newLogs.unshift({ question: q, result: r, date: dateStr });
    
    // 最大100件
    if (newLogs.length > 100) newLogs.pop();

    chrome.storage.local.set({ logs: newLogs }, () => {
      console.log(`★履歴保存完了！ [${r}]`);
      lastSavedHash = q;
    });
  });
}