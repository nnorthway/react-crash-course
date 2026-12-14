import { useRef } from "react"
import styles from "./NewPost.module.css"

export default function NewPost({onAddPost, onCancel}) {
  const authorRef = useRef(null)
  const contentRef = useRef(null)

  function submitHandler(e) {
    e.preventDefault()
    const newPost = {
      author: authorRef.current?.value,
      content: contentRef.current?.value
    }
    onAddPost(newPost)
  }

  function cancelHandler(e) {
    e.preventDefault()
    onCancel()
  }
  return (
    <>
      <form onSubmit={submitHandler} className={styles.form}>
        <div className={styles.input_field}>
          <label htmlFor="author">Author</label>
          <input name="author" id="author" type="text" ref={authorRef} />
        </div>
        <div className={styles.input_field}>
          <label htmlFor="content">Content</label>
          <textarea name="content" id="content" type="content" ref={contentRef}></textarea>
        </div>
        <div className={styles.actions}>
          <button type="button" onClick={cancelHandler}>Cancel</button>
          <button type="submit">Submit</button>
        </div>
      </form>
    </>
  )
}