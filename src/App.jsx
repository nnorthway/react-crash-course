import { useState } from "react"
import PostList from "./components/postList/PostList.jsx"
import Header from "./components/header/Header.jsx"
import "./index.css"

function App() {
  const [modalIsOpen, setModalIsOpen] = useState(false)

  function toggleModal() {
    setModalIsOpen(p => !p)
  }
  return <main>
    <Header onAddPost={toggleModal} />
    <PostList isPosting={modalIsOpen} onStopPosting={toggleModal} />
  </main>
}

export default App
