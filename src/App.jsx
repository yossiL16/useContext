// import { createContext, useState } from 'react'
// import UserProfile from './components/UserProfile'
// import './App.css'
// import UserProvide from './components/user/UserProvide'

// 1

// function App() {

//   const [name, setName] = useState("yossi")

//   return (
//     <UserProfile name={name}/>
//   )
// }

// export default App

// 2


// import UserName from './components/UserName'

// function App() {

//   return (
//   <UserProvide>
//     <UserName />
//   </UserProvide>
//   )
// }

// export default App


// 3

import ThemeProvide from "./components/theme/ThemeProvide"
import Header from "./components/theme/Header"
import Content from "./components/theme/Content"
import Footer from "./components/theme/Footer"

export default function App() {
  return (
    <ThemeProvide>
    <Header />
    <Content />
    <Footer />
    </ThemeProvide>
  )
}
