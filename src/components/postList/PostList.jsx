import { useState, useEffect } from "react"
import NewPost from "../newPost/NewPost.jsx"
import Post from "../post/Post.jsx"
import Modal from "../modal/Modal.jsx"
import styles from "./PostList.module.css"

export default function PostList({isPosting, onStopPosting}) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true)
      const rsp = await fetch("http://localhost:8080/posts")
      if (!rsp.ok) {
        setLoading(false)
        setHasError(true)
        setError(rsp.statusText)
        return
      }
      const data = await rsp.json()
      setPosts(data.posts)
      setLoading(false)
    }
    fetchPosts()
  }, [])


  function addPostHandler(newPost) {
    fetch("http://localhost:8080/posts", {
      method: "POST",
      body: JSON.stringify(newPost),
      headers: {
        "content-type": "application/json"
      }
    })
    setPosts(existing => [newPost, ...existing])
    onStopPosting()
  }

  let modalContent;
  if (isPosting) {
    modalContent = 
      <Modal clickHandler={onStopPosting}>
        <NewPost onAddPost={addPostHandler} onCancel={onStopPosting} />
      </Modal>
  }

  return (
    <>
      {isPosting && modalContent}
      {posts.length > 0 && <ul className={styles.posts}>
        {posts.map((el, idx) => {
          return <Post author={el.author} content={el.content} key={idx} />
        })}
      </ul>}
      {loading && <div style={{textAlign: "center", color: "white"}}><h2>Loading...</h2></div>}
      {hasError && (
        <div style={{textAlign: "center", color: "white"}}>
          <h2>There was a problem</h2>
          <p>Please try again.<br />Error: {error}</p>
        </div>)
      }
      {posts.length === 0 && !loading && !hasError && (
        <div style={{textAlign: "center", color: "white"}}>
          <h2>No Posts Yet</h2>
          <p>Try Adding One</p>
        </div>)}
    </>
  )
}