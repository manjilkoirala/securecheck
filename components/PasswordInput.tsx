'use client'


import { useState } from "react"


interface PasswordInputProps {
    password: string
    onChange: (value: string) => void
    onCheck : () => void
    isLoading: boolean
}

const PasswordInput = ({ password, onChange, onCheck, isLoading }: PasswordInputProps) => {
    const [showPassword, setShowPassword] = useState(false)
  return (
    <div>
        <label htmlFor="Password" className="block text-sm text-gray-400 mb-2">Please enter the Password</label>
        <div className="flex items-center gap-3">
            <div className="flex flex-1 items-center border rounded-md px-3 py-2">
            <input
                value={password}
                onChange={(e) => onChange(e.target.value)}
                
             type={showPassword ? "text" : "password"} 
             id="Password" 
                placeholder="Enter your password..."
             className="flex-1 outline-none bg-transparent focus:outline-none [&::-ms-reveal]:hidden [&::-ms-clear]:hidden" />
            <button 
            type="button" 
            onClick={() => setShowPassword(!showPassword)} 
            className="ml-2 text-sm text-gray-500">
                {showPassword ? "Hide" : "Show"}
            </button>
        </div>
        <button 
            type="button" 
            onClick={onCheck} 
            className=" bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none"
            disabled={isLoading || password.length === 0}
        >
            {isLoading ? "Checking..." : "Check Password"}
        </button>
        </div>
    </div>
  )
}

export default PasswordInput