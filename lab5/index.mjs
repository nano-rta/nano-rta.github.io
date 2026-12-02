import express from 'express';
import mysql from 'mysql2/promise';

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({extended:true}));

const pool = mysql.createPool({
  host: "qbct6vwi8q648mrn.cbetxkdyhwsb.us-east-1.rds.amazonaws.com",
  user: "ausk43yl9muj1e1s",
  password: "ob002hcvdxr7i3ha",
  database: "yw48jea6tdrgsiuf",
  connectionLimit: 10,
  waitForConnections: true
});

app.get('/', async (req, res) => {
  let sql = `SELECT * FROM q_authors ORDER BY lastName`;
  let [authors] = await pool.query(sql);
  let sql2 = `SELECT DISTINCT category FROM q_quotes ORDER BY category`;
  let [categories] = await pool.query(sql2);
  res.render('index', {authors, categories});
});

app.get("/dbTest", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT CURDATE()");
    res.send(rows);
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).send("Database error");
  }
});

app.get('/searchByKeyword', async (req, res) => {
  let userKeyword = req.query.keyword;
  let sql = `SELECT quote, authorId, firstName, lastName
             FROM q_quotes
             NATURAL JOIN q_authors
             WHERE quote LIKE ?`;
  let [quotes] = await pool.query(sql, [`%${userKeyword}%`]);
  res.render('results', {quotes});
});

app.get('/searchByAuthor', async (req, res) => {
  let authorId = req.query.authorId;
  let sql = `SELECT quote, authorId, firstName, lastName
             FROM q_quotes
             NATURAL JOIN q_authors
             WHERE authorId = ?`;
  let [quotes] = await pool.query(sql, [authorId]);
  res.render('results', {quotes});
});

app.get('/searchByCategory', async (req, res) => {
  let category = req.query.category;
  let sql = `SELECT quote, authorId, firstName, lastName
             FROM q_quotes
             NATURAL JOIN q_authors
             WHERE category = ?`;
  let [quotes] = await pool.query(sql, [category]);
  res.render('results', {quotes});
});

app.get('/searchByLikes', async (req, res) => {
  let minLikes = req.query.minLikes;
  let maxLikes = req.query.maxLikes;
  let sql = `SELECT quote, authorId, firstName, lastName
             FROM q_quotes
             NATURAL JOIN q_authors
             WHERE likes >= ? AND likes <= ?`;
  let [quotes] = await pool.query(sql, [minLikes, maxLikes]);
  res.render('results', {quotes});
});

app.get('/api/author/:id', async (req, res) => {
  let authorId = req.params.id;
  let sql = `SELECT *
             FROM q_authors
             WHERE authorId = ?`;
  let [rows] = await pool.query(sql, [authorId]);
  res.send(rows);
});

app.listen(3000, () => {
  console.log("Express server running")
});
