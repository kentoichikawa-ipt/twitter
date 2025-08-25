// require は 外部ファイルやライブラリを読み込む関数 
const express = require("express");
// express が持っている Router 機能 を取り出して、router 変数に代入。
const router = express.Router();

// require はパスが書かれてると外部ファイル,パスがないときはライブラリ
const postController = require("../controllers/postController");

// 投稿一覧を取得
router.get("/", postController.getAllPosts);
// 投稿を作成
router.post("/", postController.createPost);
//ログイン
router.post("/login", postController.loginPost);

// require("...")で使えるようにするため公開しているってこと
module.exports = router;
