const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",        // いまはpostgresユーザーでOK
  host: "localhost",
  database: "twitter_app", // 作ったDB名
  password: "63CTOF4J5y",
  port: 5432,
});

pool.connect()
  .then(() => console.log("✅ DB connected"))
  .catch(err => console.error("❌ DB connection error:", err));

module.exports = pool;
