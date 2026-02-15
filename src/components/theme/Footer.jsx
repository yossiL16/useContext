import { useContext } from "react"
import { ThemContent } from './ThemeProvide'

export default function Footer() {

    const {color} = useContext(ThemContent)
  return (
    <div>
      <h1>the color is: {color}</h1>
    </div>
  )
}
