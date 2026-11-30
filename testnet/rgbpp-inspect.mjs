// Week 6: inspect live RGB++ cells on CKB testnet (read-only). Each cell's lock args name the
// Bitcoin UTXO that owns it: out_index (u32 LE) | btc txid (32 bytes, little-endian).
// Usage: node rgbpp-inspect.mjs [count]
import { ccc, client } from "./lib.mjs";

const RGBPP_LOCK = { codeHash: "0x61ca7a4796a4eb19ca4f0d065cb9b10ddcf002f10f7cbb810c706cb6bb5c3248", hashType: "type", args: "0x" };
const count = Number(process.argv[2] ?? 3);
const reverse = (b) => ccc.hexFrom(ccc.bytesFrom(b).reverse());

let n = 0;
for await (const cell of client.findCells(
  { script: RGBPP_LOCK, scriptType: "lock", scriptSearchMode: "prefix", withData: true },
  "desc",
)) {
  const args = ccc.bytesFrom(cell.cellOutput.lock.args);
  const outIndex = Number(ccc.numLeFromBytes(args.slice(0, 4)));
  const btcTxid = reverse(args.slice(4, 36)).slice(2);
  const type = cell.cellOutput.type;
  const amount = type && cell.outputData.length >= 34 ? ccc.numLeFromBytes(ccc.bytesFrom(cell.outputData).slice(0, 16)) : undefined;
  console.log(`cell ${cell.outPoint.txHash}:${Number(cell.outPoint.index)}`);
  console.log(`  owned by BTC UTXO ${btcTxid}:${outIndex}`);
  console.log(`  type ${type ? type.codeHash.slice(0, 18) + "… args " + type.args.slice(0, 18) + "…" : "none"}${amount !== undefined ? `, amount ${amount}` : ""}`);
  if (++n >= count) break;
}
process.exit(0);
