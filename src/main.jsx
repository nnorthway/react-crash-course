import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from "react-router-dom"
import Posts, { loader as postsLoader} from './routes/Posts.jsx'
import NewPost, { action as newPostAction } from "./components/newPost/NewPost.jsx"
import RootLayout from "./routes/RootLayout.jsx"

import "./index.css"
import PostDetails, {loader as postLoader} from './routes/postDetails/PostDetails.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Posts />,
        loader: postsLoader,
        children: [
          {
            path: "/new",
            element: <NewPost />,
            action: newPostAction
          },
          {
            path: "/:id", 
            element: <PostDetails />,
            loader: postLoader
          }
        ]
      },
    ]
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
