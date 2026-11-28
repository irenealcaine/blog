import React, { useEffect, useState } from 'react'
import './Home.css'
import { Link } from 'react-router-dom'
import { collection, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { db } from '../../Firebase/firebase-config'
import Loader from '../../Components/Loader/Loader';
import { UserAuth } from '../../Context/AuthContext';
import usePageMeta from '../../hooks/usePageMeta';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '../../constants/site';

const Home = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const { user } = UserAuth();

  const handleDelete = async (postId, postTitle) => {
    if (window.confirm(`¿Estás segura de que quieres borrar el post "${postTitle}"?`)) {
      try {
        await deleteDoc(doc(db, "posts", postId));
      } catch (error) {
        console.error('Error al borrar el post:', error);
        alert('Error al borrar el post');
      }
    }
  };

  function comparar(a, b) {
    if (a.date < b.date) {
      return 1;
    }
    if (a.date > b.date) {
      return -1;
    }
    return 0;
  }

  useEffect(() => {
    setLoading(true)
    const unsub = onSnapshot(collection(db, 'posts'), (snapShot) => {
      let list = [];
      if (snapShot.docs.length > 0) {
        snapShot.docs.forEach(
          (doc) => {
            list.push({
              id: doc.id,
              ...doc.data()
            });
            setLoading(false)
            list.sort(comparar)
            setData(list);
          },
          (error) => {
            console.log(error);
          }
        );
      } else {
        setLoading(false)
        setError(true)
      }

    });

    return () => {
      unsub();
    };
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": SITE_NAME,
    "url": `${SITE_URL}/`,
    "blogPost": data.map((post) => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "url": `${SITE_URL}/${post.slug}`,
      "datePublished": post.date?.toDate ? post.date.toDate().toISOString() : undefined
    }))
  }

  usePageMeta({
    title: "Blog de Irene | Desarrollo web y programación",
    description: SITE_DESCRIPTION,
    path: "/",
    jsonLd
  })

  return (
    <>
      {user && (
        <div className="login-indicator" role="status" aria-label="Sesión iniciada">
          <span className="status-dot" aria-hidden="true"></span>
        </div>
      )}
      <div className="blog-container">
        <h1>/blog</h1>
        {loading && <Loader />}
        {error && <h2>error: No hay posts</h2>}
        {data.map((post) => (
          <div key={post.id} className="blog-card">
            <div className="blog-card-content">
              <Link to={`/${post.slug}`}><h2 className="blog-card-slug">/{post.slug}</h2></Link>
              {user && (
                <div className="post-actions">
                  <Link to={`/edit-post/${post.id}`} className="edit-dot-link" aria-label={`Editar post: ${post.title}`}>
                    <span className="edit-dot" aria-hidden="true"></span>
                  </Link>
                  <button 
                    onClick={() => handleDelete(post.id, post.title)}
                    className="delete-dot-button" 
                    aria-label={`Borrar post: ${post.title}`}
                  >
                    <span className="delete-dot" aria-hidden="true"></span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Home
