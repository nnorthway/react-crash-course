import { Link, Form, redirect } from "react-router-dom"
import styles from "./NewPost.module.css"
import Modal from "../modal/Modal"

export default function NewPost() {

  return (
    <Modal open>
      <Form method="post" className={styles.form}>
        <div className={styles.input_field}>
          <label htmlFor="author">Author</label>
          <input name="author" id="author" type="text" />
        </div>
        <div className={styles.input_field}>
          <label htmlFor="content">Content</label>
          <textarea name="content" id="content" type="content"></textarea>
        </div>
        <div className={styles.actions}>
          <Link to="/">Cancel</Link>
          <button type="submit">Submit</button>
        </div>
      </Form>
    </Modal>
  )
}

export async function action({request}) {
  const formData = await request.formData()
  const newPost = Object.fromEntries(formData)
  await fetch("http://localhost:8080/posts", {
    method: "POST",
    body: JSON.stringify(newPost),
    headers: {
      "content-type": "application/json"
    }
  })
  return redirect('/')
}