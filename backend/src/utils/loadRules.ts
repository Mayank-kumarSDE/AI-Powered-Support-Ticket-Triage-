import fs from "fs";
import path from "path";

export function loadRules() {
  const filePath = path.join(__dirname, "../config/rules.json");
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}