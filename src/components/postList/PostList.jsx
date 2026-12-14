import { useState } from "react"
import NewPost from "../newPost/NewPost.jsx"
import Post from "../post/Post.jsx"
import Modal from "../modal/Modal.jsx"
import styles from "./PostList.module.css"

export default function PostList({isPosting, onStopPosting}) {
  const [posts,setPosts] = useState([
    {author: "John", content: "React is great"},
    {author: "Martin", content: "I love React"},
    {author: "Mark", content: "I hate react!"}
  ])

  function addPostHandler(newPost) {
    setPosts([...posts, newPost])
    onStopPosting()
  }

  let modalContent;
  if (isPosting) {
    modalContent = 
      <Modal clickHandler={onStopPosting}>
        <NewPost onAddPost={addPostHandler} />
      </Modal>
  }

  return (
    <>
      {isPosting && modalContent}
      <ul className={styles.posts}>
        {posts.map((el, idx) => {
          return <Post author={el.author} content={el.content} key={idx} />
        })}
      </ul>
    </>
  )
}