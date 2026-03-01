import { HDNodeWallet } from "ethers";
import { ethDerivationPath } from "./derivationPath.js";

export default function generateWallet(seed: Buffer) {
    // geneatet mutliple wallet from the same seed using different derivation path
    const root = HDNodeWallet.fromSeed(seed);
    const wallet = root.derivePath(ethDerivationPath);
    return wallet;    
}