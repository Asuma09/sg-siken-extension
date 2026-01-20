document.addEventListener("DOMContentLoaded", () => {
  const listElement = document.getElementById("history-list");
  const clearBtn = document.getElementById("clear-btn");

  // 1. データを読み込んで表示する関数
  function renderList() {
    chrome.storage.local.get({ logs: [] }, (data) => {
      listElement.innerHTML = ""; // 一旦リセット

      if (data.logs.length === 0) {
        listElement.innerHTML = '<li style="text-align:center; padding:10px;">履歴はありません</li>';
        return;
      }

      // ログを一つずつ取り出して表示
      data.logs.forEach((log) => {
        const li = document.createElement("li");
        li.className = "log-item";

        // HTMLの中身を作成
        li.innerHTML = `
          <div class="date">${log.date}</div>
          <div>
            <span class="result ${log.result}">${log.result}</span>
            <span class="question">${escapeHtml(log.question)}</span>
          </div>
        `;
        listElement.appendChild(li);
      });
    });
  }

  // 初回表示
  renderList();

  // 2. 「履歴を削除する」ボタンが押されたとき
  clearBtn.addEventListener("click", () => {
    if (confirm("本当に履歴をすべて削除しますか？")) {
      chrome.storage.local.remove("logs", () => {
        renderList(); // 画面を更新
      });
    }
  });

  // HTMLタグを無効化する簡単な関数（念のため）
  function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>"']/g, (m) => ({ 
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" 
    })[m]);
  }
});