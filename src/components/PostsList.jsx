// Задание 1
import { useFetch } from '../hooks/useFetch';

export const PostsList = () => {
  const {
    data: posts,
    isLoading,
    error,
    refetch
  } = useFetch('https://jsonplaceholder.typicode.com/posts');

  return (
    <div>
      <button onClick={() => refetch({
        params: { _limit: 3 }
      })}>
        Показать только 3 поста
      </button>
      
      {isLoading && <div>Загрузка...</div>}
      {error && <div>Ошибка: {error}</div>}
      
      {posts && posts.map(post => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}
