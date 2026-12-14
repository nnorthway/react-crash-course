import { useState } from "react"
import NewPost from "../newPost/NewPost.jsx"
import Post from "../post/Post.jsx"
import styles from "./PostList.module.css"

export default function PostList() {
  const [posts,setPosts] = useState([
    {author: "John", content: "React is great"},
    {author: "Martin", content: "I love React"},
    {author: "Mark", content: "I hate react!"}
  ])

  function addPostHandler(newPost) {
    setPosts([...posts, newPost])
  }
  return (
    <>
      <NewPost onAddPost={addPostHandler} />
      <ul className={styles.posts}>
        {posts.map((el, idx) => {
          return <Post author={el.author} content={el.content} key={idx} />
        })}
      </ul>
    </>
  )
}