import Post from "../post/Post.jsx"
import styles from "./PostList.module.css"

export default function PostList() {
  const posts = [
    {author: "John", content: "React is great"},
    {author: "Martin", content: "I love React"},
    {author: "Mark", content: "I hate react!"}
  ]
  return (
    <ul className={styles.posts}>
      {posts.map((el, idx) => {
        return <Post author={el.author} content={el.content} key={idx} />
      })}
    </ul>
  )
}