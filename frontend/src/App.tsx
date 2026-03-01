import { useState } from 'react'
import './App.css'
import axios from 'axios'
import { Buffer } from 'buffer'
import { useNotification } from '@deepnav/react-smooth-notifications'

// Make Buffer available globally
//@ts-ignore
window.Buffer = Buffer

interface Wallet {
  index: number
  publicKey: string
  privateKey: string
}

function App() {
  const [mnemonic, setMnemonic] = useState<string>('')
  const [wallets, setWallets] = useState<Wallet[]>([])
  const { success, error } = useNotification();
  const showNotification = (message: string, options: { type: 'info' | 'success' | 'error', bgColor: string, textColor: string, duration: number }) => {

  const createMnemonic = async () => {
    try {
      const response = await axios.get('http://localhost:3000/generate-mnemonic')
      const newMnemonic = response.data.mnemonic
      setMnemonic(newMnemonic)
      setWallets([])
      showNotification('Processing your request...', {
        type: 'info',
        bgColor: '#3B82F6',
        textColor: '#FFFFFF',
        duration: 5000
      });
    } catch (err) {
      console.error("Error generating mnemonic:", err)
      error('Failed to generate mnemonic. Make sure backend is running.')
    }
  }

  const createWallet = async () => {
    if (!mnemonic) return
    
    try {
      const response = await axios.post('http://localhost:3000/generate-wallet', {
        mnemonic,
        index: wallets.length
      })
      
      const newWallet: Wallet = {
        index: wallets.length,
        publicKey: response.data.publicKey,
        privateKey: response.data.privateKey
      }
      
      setWallets([...wallets, newWallet])
      success(`Wallet #${wallets.length + 1} created successfully!`)
    } catch (err) {
      console.error("Error generating wallet:", err)
      error('Failed to generate wallet')
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-6xl font-bold mb-8 text-center bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
          Wallet
        </h1>

        {/* Create Mnemonic Button */}
        {!mnemonic && (
          <div className="text-center mb-8">
            <button
              onClick={createMnemonic}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105"
            >
              Create Mnemonic
            </button>
          </div>
        )}

        {/* Display Mnemonic */}
        {mnemonic && (
          <div className="mb-8">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h2 className="text-xl font-semibold mb-4">Your Secret Phrase (Mnemonic)</h2>
              <div className="bg-gray-900 p-4 rounded mb-4 border border-yellow-600">
                <p className="text-yellow-400 text-sm mb-2">⚠️ Save this phrase securely. Never share it with anyone!</p>
                <p className="font-mono text-lg break-all">{mnemonic}</p>
              </div>
              
              {/* Create Wallet Button */}
              <button
                onClick={createWallet}
                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-all"
              >
                Create Wallet
              </button>
              
              <button
                onClick={() => {
                  setMnemonic('')
                  setWallets([])
                }}
                className="ml-4 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-all"
              >
                Reset
              </button>
            </div>
          </div>
        )}

        {/* Display Wallets */}
        {wallets.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Your Wallets</h2>
            <div className="space-y-4">
              {wallets.map((wallet) => (
                <div
                  key={wallet.index}
                  className="bg-gray-800 p-6 rounded-lg border border-gray-700"
                >
                  <h3 className="text-lg font-semibold mb-3 text-blue-400">
                    Wallet #{wallet.index + 1}
                  </h3>
                  
                  <div className="mb-3">
                    <p className="text-gray-400 text-sm mb-1">Public Key (Address):</p>
                    <p className="font-mono text-sm bg-gray-900 p-2 rounded break-all border border-gray-700">
                      {wallet.publicKey}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Private Key:</p>
                    <p className="font-mono text-sm bg-gray-900 p-2 rounded break-all border border-red-900 text-red-400">
                      {wallet.privateKey}
                    </p>
                    <p className="text-red-400 text-xs mt-1">⚠️ Never share your private key!</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App