import PostList from "../components/postList/PostList.jsx"
import { Outlet } from "react-router-dom"

export default function Posts() {
  return (
  <>
    <Outlet />
    <main>
      <PostList />
    </main>
  </>)
}

export async function loader() {
  const rsp = await fetch("http://localhost:8080/posts")
  const data = await rsp.json()
  return data.posts
}
