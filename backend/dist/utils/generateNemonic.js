import { randomBytes } from "crypto";
import * as bip39 from "bip39";
export default function generateMnemonic() {
    const entropy = randomBytes(16);
    // generate mnemonic
    const mnemonic = bip39.entropyToMnemonic(entropy.toString("hex"));
    return mnemonic;
}
//# sourceMappingURL=generateNemonic.js.map