## Builder Track Weekly Report — Week 6

**Name:** Ving  
**Week Ending:** 12-01-2026

### Courses Completed

- Worked through the handbook's **Advanced** section:
  - SSRI ([intro](https://talk.nervos.org/t/en-cn-script-sourced-rich-information-script/8256/2), [Pausable UDT](https://github.com/Alive24/pausable-udt), [ssri-server](https://github.com/ckb-devrel/ssri-server))
  - RGB++ ([docs](https://docs.nervos.org/docs/assets-token-standards/rgbpp), [script standard](https://github.com/utxostack/RGBPlusPlus-design/blob/main/docs/lockscript-design-prd-en.md))
  - xUDT
  - [iCKB](https://www.nervos.org/knowledge-base/Unlocking_CKB_Liquidity_iCKB)

### Key Learnings

- **SSRI** lets a script expose methods, like a Rust trait, that run off-chain in CKB-VM. A method is called by its path: the first 8 bytes of `ckbhash("UDT.name")`
- **RGB++**: a CKB cell's lock args name the Bitcoin UTXO that owns it, as `out_index | btc_txid`. The Bitcoin transaction commits to the CKB transaction with one `OP_RETURN`
- **iCKB** turns locked Nervos DAO deposits into a liquid token that keeps earning DAO compensation

### Practical Progress

- **Called an SSRI contract**: built `ssri-server` and ran the testnet **Pausable UDT** (163 KB) through it with CCC's `ssri.ExecutorJsonRpc`
  - It reported SSRI version 0 and 13 methods, including `UDTPausable.pause` / `is_paused`
  - `UDT.name` / `symbol` / `decimals` returned "Pausable UDT without external data", **PUDT**, **6**
- **Inspected live RGB++ cells** on CKB testnet:
  - Decoded their lock args into the owning Bitcoin UTXO, e.g. `9d99dd6e…e06382:254`
  - Confirmed that Bitcoin testnet transaction exists, with an `OP_RETURN` commitment and 257 outputs (one per bound asset cell)
  - Read the xUDT amount stored in each cell
- **Nervos DAO**: the withdrawal from Week 5 is waiting for epoch 14,316 (around Dec 6) before step 2 (claim)

### Environment

- `ssri-server` built in WSL (Rust), pointed at the public testnet RPC
- CCC scripts (`ssri-call.mjs`, `rgbpp-inspect.mjs`) against testnet; Bitcoin data read from mempool.space
