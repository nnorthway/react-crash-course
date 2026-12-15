import { useState, useEffect } from "react"
import NewPost from "../newPost/NewPost.jsx"
import Post from "../post/Post.jsx"
import Modal from "../modal/Modal.jsx"
import styles from "./PostList.module.css"

export default function PostList({isPosting, onStopPosting}) {
  const [posts,setPosts] = useState([])
  const [loading,setLoading] = useState(false)

  useEffect(() => {
    async function fetchPosts() {
      const rsp = await fetch("http://localhost:8080/posts")
      const data = await rsp.json()
      setPosts(data.posts)
    }
    setLoading(true)
    fetchPosts()
    setLoading(false)
  }, [posts])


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
      {posts.length === 0 && !loading && (
        <div style={{textAlign: "center", color: "white"}}>
          <h2>No Posts Yet</h2>
          <p>Try Adding One</p>
        </div>)}
      {loading && <div style={{textAlign: "center", color: "white"}}><h2>Loading...</h2></div>}
    </>
  )
}