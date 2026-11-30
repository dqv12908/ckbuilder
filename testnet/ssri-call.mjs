// Week 6: call methods on an SSRI-compliant contract (Pausable UDT on testnet) through a local
// ssri-server, which runs the script off-chain in CKB-VM.
// Usage: node ssri-call.mjs [typeIdArgs] [executorUrl]
import { ccc, client } from "./lib.mjs";

const typeIdArgs = process.argv[2] ?? "0x8fd55df879dc6176c95f3c420631f990ada2d4ece978c9512c39616dead2ed56";
const executor = new ccc.ssri.ExecutorJsonRpc(process.argv[3] ?? "http://127.0.0.1:9090");

// The contract code lives in the single live cell with this Type ID.
const typeIdScript = await ccc.Script.fromKnownScript(client, ccc.KnownScript.TypeId, typeIdArgs);
const codeCell = await client.findSingletonCellByType(typeIdScript, true);
if (!codeCell) throw new Error("code cell not found");
console.log(`code cell ${codeCell.outPoint.txHash}:${Number(codeCell.outPoint.index)} (${ccc.bytesFrom(codeCell.outputData).length} bytes)`);
console.log(`method path of "UDT.name" = ${ccc.ssri.getMethodPath("UDT.name")}`);

const trait = new ccc.ssri.Trait(codeCell.outPoint, executor);
console.log(`SSRI.version = ${(await trait.version()).res}`);
const { res: methods } = await trait.getMethods();
console.log(`exposes ${methods.length} methods`);
const names = ["UDT.name", "UDT.symbol", "UDT.decimals", "UDT.transfer", "UDTPausable.pause", "UDTPausable.is_paused", "UDTPausable.enumerate_paused"];
const { res: has } = await trait.hasMethods(names);
names.forEach((m, i) => console.log(`  ${has[i] ? "yes" : "no "} ${m}`));

const type = ccc.Script.from({ codeHash: typeIdScript.hash(), hashType: "type", args: "0x" });
const udt = new ccc.udt.Udt(codeCell.outPoint, type, { executor });
console.log(`name=${(await udt.name()).res} symbol=${(await udt.symbol()).res} decimals=${(await udt.decimals()).res}`);
process.exit(0);
