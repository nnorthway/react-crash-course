import { useLoaderData, Link } from "react-router-dom"

import Modal from "../../components/modal/Modal.jsx"
import styles from "./PostDetails.module.css"

export default function PostDetails() {
  const postData = useLoaderData()

  if (!postData) {
    return (
      <Modal>
        <main className={styles.details}>
          <h1>Could not find post</h1>
          <p>Unfortunately, that post could not be found.</p>
          <Link to="/" className={styles.btn}>Okay</Link>
        </main>
      </Modal>
    )
  }
  return (
    <Modal>
      <main className={styles.details}>
        <p className={styles.author}>{postData.author}</p>
        <p className={styles.text}>{postData.content}</p>
      </main>
    </Modal>
  )
}

export async function loader({params}) {
  const rsp = await fetch('http://localhost:8080/posts/' + params.id)
  const data = await rsp.json()
  return data.post
}