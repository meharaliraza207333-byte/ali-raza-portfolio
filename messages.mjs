import { existsSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const path = ".portfolio-data/contact.sqlite";
if (!existsSync(path)) {
  console.log("No local messages yet.");
} else {
  const db = new DatabaseSync(path, { readOnly: true });
  try {
    const rows = db.prepare("SELECT created_at, name, email, message FROM portfolio_messages ORDER BY id DESC LIMIT 50").all();
    if (!rows.length) console.log("No local messages yet.");
    for (const row of rows) console.log(JSON.stringify(row, null, 2));
  } finally {
    db.close();
  }
}
