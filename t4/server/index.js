import { createServer } from "http";
import { Pool } from 'pg'

const pool = new Pool({
  user: "dbuser",
  password: "1234",
  host: "postgres",
  port: 5432,
  database: "postgres",
})

const server = createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  
  switch (req.url) {
    case "/message": {
      const dbRes = await pool.query('SELECT $1::text as message', ['Hello from POSTGRES!'])
      res.writeHead(200, { "Content-Type": "application/json" });

      res.end(JSON.stringify({ message: dbRes.rows[0].message }));

      break;
    }
    default: {
      res.end();

      break;
    }
  }
});

server.listen(3000);
