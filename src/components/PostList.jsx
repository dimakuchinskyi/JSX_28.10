import React, {useEffect} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from '../features/postsSlice';

export default function PostList() {
  const dispatch = useDispatch();
  const posts = useSelector((state) => state.posts.items);
  const postStatus = useSelector((state) => state.posts.status);

    useEffect(() => {
        if (postStatus === 'idle') {
            dispatch(fetchPosts());
        }
    }, [postStatus, dispatch]);

    if(postStatus === 'loading')  return  <p>Заванатження....</p>
   if(postStatus === 'failed')  return  <p>Помилка завантаження.</p>

   return (
       <div>
           {posts.map((post) => (
               <li key={post.id}>{post.title}</li>
           ))}
       </div>
   );
}