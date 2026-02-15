import { useContext } from "react"
import { ThemContent } from './ThemeProvide'

export default function Content() {

    const {color} = useContext(ThemContent)

  return (
    <>
    <div style={{backgroundColor: `${color}` , margin : '20px', height: '200px', width: '200px'}}>
    </div>
    <div style={{backgroundColor: `${color}` , margin : '20px', height: '200px', width: '200px'}}>
    </div>
    </>
  )
}
