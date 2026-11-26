import { createPostLoader, type Post } from './post-loader'

declare const data: Post[]
export { data }

export default createPostLoader()
