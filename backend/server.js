//expressの本体を用意　設計書
const express = require("express");
// 実際に動くアプリケーション　本体
const app = express();

// CORS (クロスオリジンリソースシェアリング) を扱うライブラリを読み込む。
// 別ドメイン（例: React のフロント → Node.js の API）から通信できるようにする。
const cors = require("cors");

// CORS (Cross-Origin Resource Sharing) を許可するためのミドルウェア。
// 「フロントからの通信OKにするよ」 と設定している。
app.use(cors());

// API通信のデータ受け渡しは JSON 
app.use(express.json()); // JSONボディを扱えるようにする

// ルート読み込み
const postRoutes = require("./routes/posts");
app.use("/posts", postRoutes);

// サーバーを起動して、ネットワークからのリクエストを待ち受ける ためのメソッドです。
// 引数の 5000 は「ポート番号」。
//　5000に結果を置いておくらしい
app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
