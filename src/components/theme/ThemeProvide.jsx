import { createContext, useState } from "react"

export const ThemContent = createContext()

export default function ThemeProvide({children}) {

    const [color, setColor] = useState('white')
    
  return (
    <ThemContent value={{color, setColor}}>
        {children}
    </ThemContent>
  )
}
