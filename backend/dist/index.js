import * as bip39 from "bip39";
import generateMnemonic from "./utils/generateNemonic.js";
import generateWallet from "./utils/generateWallet.js";
import express from "express";
import cors from "cors";
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());
// Generate mnemonic
app.get("/generate-mnemonic", (req, res) => {
    const mnemonic = generateMnemonic();
    res.json({ mnemonic });
});
// Generate wallet from mnemonic
app.post("/generate-wallet", (req, res) => {
    const { mnemonic, index } = req.body;
    if (!mnemonic) {
        return res.status(400).json({ error: "Mnemonic is required" });
    }
    const seed = bip39.mnemonicToSeedSync(mnemonic);
    const wallet = generateWallet(seed);
    res.json({
        publicKey: wallet.address,
        privateKey: wallet.privateKey
    });
});
app.listen(port, () => {
    console.log(`Backend server running on http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map