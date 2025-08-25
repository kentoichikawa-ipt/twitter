const pool = require("../db");

// 投稿一覧を取得
//「このファイルを require() したときに getAllPosts という関数を使える」ようになる。
// req これは リクエストオブジェクト (Request)。 
// フロント（クライアント）から送られてきた情報が全部入ってる。
// res これは レスポンスオブジェクト (Response)。
// サーバーからフロントに返すための機能が入ってる。

exports.getAllPosts = async (req, res) => {
  try {
    console.log("📌 /posts にアクセスがありました");

    // const result = await pool.query("SELECT * FROM posts ORDER BY created_at DESC");
    const result = await pool.query(`
      SELECT 
        t.tweet_id,
        t.content,
        t.created_at,
        t.like_count,
        u.id AS user_id,
        u.name AS user_name
      FROM tweets t
      JOIN users u ON t.user_id = u.id
      WHERE t.is_deleted = FALSE
      ORDER BY t.created_at DESC
    `);
    console.log("✅ Query result:", result.rows);

    res.json(result.rows);
  } catch (err) {
    console.error("❌ DB error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

// 新規投稿を追加
// $1$2はプレースホルダー
exports.createPost = async (req, res) => {
  try {
    const { user_id , content } = req.body;

    const result = await pool.query(
      "INSERT INTO tweets (user_id, content) VALUES ($1, $2) RETURNING *",
      [1, content]
    );
    console.log("✅ Inserted:", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ DB error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

exports.loginPost = async (req, res) => {
  const { email, password } = req.body;

  const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);

  if (result.rows.length === 0) {
    return res.status(401).json({ message: "ユーザーが存在しません" });
  }

  const user = result.rows[0];

  if (password !== user.password_hash) {
    return res.status(401).json({ message: "パスワードが違います" });
  }

  res.json({ message: "ログイン成功", user });
};

