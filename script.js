// ==================================================
// app46-vowel-checker / script.js
// 目的：入力した文字列に母音（a, i, u, e, o）が含まれているかを判定する
// ルール：省略なし・アロー関数のみ・1行1役割・ステップごとにコメント
// 依存：#textInput, #checkBtn, #status, #result
// ==================================================


/*---- DOM参照 ---------------------------*/
const textInputEl = document.getElementById('textInput');
const checkBtnEl = document.getElementById('checkBtn');
const statusEl = document.getElementById('status');
const resultEl = document.getElementById('result');


/*---- 1) 入力取得 ---------------------------*/
// TODO: 入力文字列を取り出して textInputValue に格納する関数を作る（getTextInputFunc）
const getTextInputFunc = () => {
  const textInputValue = textInputEl.value;
  return textInputValue;
};


/*---- 2) 入力チェック ---------------------------*/
// TODO: 空文字かどうかを判定して boolean を返す関数を作る（isEmptyFlag を返す関数）
// - 空なら true、空でなければ false を返すこと
const isEmptyCheckFunk = (textCheckValue) => {
  const isEmptyFlag = (textCheckValue === '');
  return isEmptyFlag;
};


/*---- 3) 処理（判定） ---------------------------*/
// TODO: 母音（a,i,u,e,o）のいずれかが含まれているか boolean を返す関数を作る（hasVowelFlag を返す関数）
const hasVowelFlag = () {
  const hasVowelValue = ["a", "i", "u", "e", "o"];
};


/*
[DOM要素]HTML要素そのもの（document.getElementById で取得）
textInputEl => 入力ボックス
checkBtnEl => 判定ボタン
statusEl => ステータスメッセージ
resultEl => 結果

[処理の途中でだけ使う定数]
textInputValue => 
textCheckValue => チェック後
hasVowelValue => 'a'が入っていると仮定

[判定]
isEmptyFlag => 入力文字列を取り出して textInputValue に格納する関数
hasVowelFlag => 母音（a,i,u,e,o）のいずれかが含まれているか boolean を返す関数

[自分で定義した関数]
getTextInputFunc => 入力文字列を取り出して textInputValue に格納する関数
isEmptyCheckFunk
*/
