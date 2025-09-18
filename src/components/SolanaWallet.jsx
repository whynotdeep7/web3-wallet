import { useState, useEffect } from "react"
import { mnemonicToSeedSync } from "bip39"
import { derivePath } from "ed25519-hd-key"
import { Keypair } from "@solana/web3.js"
import nacl from "tweetnacl"

export function SolanaWallet({ mnemonic }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [publicKeys, setPublicKeys] = useState([])
    const[copiedIndex,setCopiedIndex]=useState(null)
  // Reset wallets when mnemonic changes
  useEffect(() => {
    setCurrentIndex(0)
    setPublicKeys([])
  }, [mnemonic])

  const addWallet = () => {
    const seed = mnemonicToSeedSync(mnemonic)
    const path = `m/44'/501'/${currentIndex}'/0'`
    const derivedSeed = derivePath(path, seed.toString("hex")).key
    const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey
    const keypair = Keypair.fromSecretKey(secret)

    setPublicKeys([...publicKeys, keypair.publicKey])//keeps all previously generated ones (...publicKeys).
    setCurrentIndex(currentIndex + 1)//nxt index
  }

  const handleCopy=async(address,index)=>{
    await navigator.clipboard.writeText(address)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 1500)
  }

  return (
    <div className="bg-gray-800 p-4 rounded-lg w-72">
      <h2 className="font-semibold mb-2">Solana Wallets</h2>
      <button
        onClick={addWallet}
        className="px-3 py-1 bg-purple-600 rounded hover:bg-purple-500"
      >
        Add SOL Wallet
      </button>

      <div className="mt-3 space-y-2 text-sm">
        {publicKeys.map((p, i) => {
          const address = p.toBase58()
          return (
            <div
              key={i}
              className="flex items-center justify-between p-2 bg-gray-700 rounded"
            >
              <div className="truncate max-w-[160px]">{address}</div>
              <button
                onClick={() => handleCopy(address, i)}
                className="ml-2 px-2 py-1 text-xs bg-gray-600 rounded hover:bg-gray-500"
              >
                {copiedIndex === i ? "Copied!" : "Copy"}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
