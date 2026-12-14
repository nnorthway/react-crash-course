import styles from "./Modal.module.css"
export default function Modal({children, clickHandler}) {
  return (
    <>
      <div className={styles.backdrop} onClick={clickHandler} />
      <dialog open className={styles.modal}>
        {children}
      </dialog>
    </>
  )
}