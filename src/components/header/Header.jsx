import { Link } from "react-router-dom"

import { MdPostAdd, MdMessage } from "react-icons/md"
import styles from "./Header.module.css"

export default function Header({onAddPost}) {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>
        <MdMessage />
        React Poster
      </h1>
      <p>
        <Link className={styles.button} to="new">
          <MdPostAdd size={18} />
          New Post
        </Link>
      </p>
    </header>
  )
}