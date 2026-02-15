import { useContext } from "react"
import { ThemContent } from './ThemeProvide'

export default function Header() {
const {color, setColor} = useContext(ThemContent)

    function changeColor(){

        
       
        setColor(color === 'white' ? 'black' : 'white')
    }
  return (
    <div>
      <h1>hello world</h1>

      <button onClick={changeColor}>change</button>
    </div>
  )
}
