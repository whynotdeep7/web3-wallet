import { useState, useEffect } from "react"
import { mnemonicToSeed } from "bip39"
import { Wallet, HDNodeWallet } from "ethers"

export const EthWallet = ({ mnemonic }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [addresses, setAddresses] = useState([])
    const [copiedIndex,setCopiedIndex]=useState(null);
    
  // Reset wallets when mnemonic changes
  useEffect(() => {
    setCurrentIndex(0)
    setAddresses([])
  }, [mnemonic])

  const addWallet = async () => {
    const seed = await mnemonicToSeed(mnemonic)
    const derivationPath = `m/44'/60'/${currentIndex}'/0'`
    const hdNode = HDNodeWallet.fromSeed(seed)
    const child = hdNode.derivePath(derivationPath)
    const privateKey = child.privateKey
    const wallet = new Wallet(privateKey)

    setAddresses([...addresses, wallet.address])
    setCurrentIndex(currentIndex + 1)
  }

    const handleCopy=async(address,index)=>{
    await navigator.clipboard.writeText(address)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 1500)
  }

  return (
    <div className="bg-gray-800 p-4 rounded-lg w-72">
      <h2 className="font-semibold mb-2">Ethereum Wallets</h2>
      <button
        onClick={addWallet}
        className="px-3 py-1 bg-blue-600 rounded hover:bg-blue-500"
      >
        Add ETH Wallet
      </button>
      <div className="mt-3 space-y-2 text-sm">
        {addresses.map((address, i) => (
          <div key={i} className="flex items-center justify-between p-2 bg-gray-700 rounded">
            <div className="truncate max-w-[160px]">{address}</div>
            <button
                onClick={() => handleCopy(address, i)}
                className="ml-2 px-2 py-1 text-xs bg-gray-600 rounded hover:bg-gray-500"
              >
                {copiedIndex === i ? "Copied!" : "Copy"}
              </button>
          </div>
        ))}
      </div>
    </div>
  )
}
