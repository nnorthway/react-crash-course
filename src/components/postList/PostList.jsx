import { useLoaderData } from "react-router-dom"
import Post from "../../components/post/Post.jsx"
import styles from "./PostList.module.css"

export default function PostList() {
  const posts = useLoaderData()

  return (
    <>
      {posts.length > 0 && <ul className={styles.posts}>
        {posts.map((el, idx) => {
          return <Post author={el.author} content={el.content} key={idx} id={el.id} />
        })}
      </ul>}
      {posts.length === 0 && (
        <div style={{textAlign: "center", color: "white"}}>
          <h2>No Posts Yet</h2>
          <p>Try Adding One</p>
        </div>)}
    </>
  )
}