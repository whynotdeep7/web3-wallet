import { useState } from "react"
import "./App.css"
import { generateMnemonic } from "bip39"
import { SolanaWallet } from "./components/SolanaWallet"
import { EthWallet } from "./components/EthWallet"

function App() {
  const [mnemonic, setMnemonic] = useState("")

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-4"> Web-based Wallet</h1>

      <button
        onClick={ () => {
          const mn = generateMnemonic()
          setMnemonic(mn)
        }}
        className="px-4 py-2 bg-indigo-600 rounded-lg shadow hover:bg-indigo-500 transition"
      >
        Create Seed Phrase
      </button>

      <input
        type="text"
        value={mnemonic}
        readOnly
        className="mt-4 w-full max-w-lg px-3 py-2 rounded bg-gray-800 text-sm border border-gray-700"
      />

      {mnemonic && (
        <div className="mt-6 flex gap-20">
          <SolanaWallet mnemonic={mnemonic} />
          <EthWallet mnemonic={mnemonic} />
        </div>
      )}
    </div>
  )
}

export default App
