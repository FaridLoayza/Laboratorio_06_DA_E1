import React, { useState, useEffect } from 'react';

function PostFetcher() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  const cargarPosts = () => {
    setLoading(true);
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((error) => console.error('Error al cargar posts:', error));
  };
  // Cargar una vez al inicio
  useEffect(() => {
    cargarPosts();
  }, []);
  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <h2>Listado de Posts</h2>
      <button onClick={cargarPosts}>Recargar</button>
      {loading ? (
        <p>Cargando publicaciones...</p>
      ) : (
        <ul style={{ listStyle: 'none' }}>
          {posts.map((post) => (
            <li key={post.id}>
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PostFetcher;
