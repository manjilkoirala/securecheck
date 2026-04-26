'use client'

import { useState } from 'react'
import PasswordInput from '@/components/PasswordInput'
import StrengthMeter from '@/components/StrengthMeter'

export default function Home() {
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleCheck = () => {
    console.log('checking password:', password)
  }

  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold text-white mb-2">SecureCheck</h1>
          <p className="text-gray-400 text-sm">Check if your password has been compromised</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <PasswordInput
            password={password}
            onChange={setPassword}
            onCheck={handleCheck}
            isLoading={isLoading}
          />
          <StrengthMeter password={password} />

          <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-xl min-h-24 flex items-center justify-center">
            <p className="text-gray-500 text-sm text-center">Results will appear here...</p>
          </div>
        </div>

      </div>
    </main>
  )
}