import React from 'react'

const StrengthMeter = ({ password }: { password: string }) => {

    const getStrength = (password:string) => {
        let strength = 0
        if (password.length >= 8) strength++
        if (/[A-Z]/.test(password)) strength++
        if (/[a-z]/.test(password)) strength++
        if (/[0-9]/.test(password)) strength++
        if (/[^A-Za-z0-9]/.test(password)) strength++
        return strength
    }
    if (password.length === 0) return null

    const strength = getStrength(password)
    const label = strength <= 2 ? 'Weak' : strength <= 4 ? 'Fair' : 'Strong'
    const color = strength <= 2 ? 'bg-red-500' : strength <= 4 ? 'bg-yellow-500' : 'bg-green-500'
    const textColor = strength <= 2 ? 'text-red-500' : strength <= 4 ? 'text-yellow-500' : 'text-green-500'

  return (
    <div className="mt-3">
            <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-400">Password strength</span>
                <span className={`text-xs font-medium ${textColor}`}>{label}</span>
            </div>
            <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                    <div
                        key={index}
                        className={`h-2 flex-1 rounded-full ${index < strength ? color : 'bg-gray-700'}`}
                    />
                ))}
            </div>
        </div>
  )
}

export default StrengthMeter