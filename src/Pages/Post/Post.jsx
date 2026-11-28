import React, { useEffect, useState } from 'react'
import { Link, Navigate, useParams, useNavigate } from 'react-router-dom'
import { getDocs, collection, query, where, deleteDoc, doc } from "firebase/firestore";
import { db } from '../../Firebase/firebase-config';
import './Post.css'
import Loader from '../../Components/Loader/Loader';
import { UserAuth } from '../../Context/AuthContext';
import Button from '../../Components/Button/Button';
import usePageMeta from '../../hooks/usePageMeta';
import { SITE_AUTHOR, SITE_DESCRIPTION, SITE_URL } from '../../constants/site';
import { stripHtml } from '../../utils/stripHtml';

import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-markdown';

const detectLanguage = (code) => {
  const trimmed = code.trim();

  if (/^#!\s*\/bin\/(ba)?sh|^\$\s|^sudo\s|^apt\s|^echo\s|^\[/.test(trimmed)) return 'bash';
  if (/^<(!DOCTYPE|html|head|body|div|span|ul|ol|table|form|input|button|section|article|nav|header|footer)[\s>]/i.test(trimmed)) return 'markup';
  if (/^[{[]\s*"[\w-]+"\s*:/.test(trimmed) || /^\[[\s\S]*\]$/.test(trimmed)) return 'json';
  if (/^(def |class .*:|import |from .* import|print\(|elif |self\.|while |for .* in.*:)/.test(trimmed)) return 'python';
  if (/\{\s*[\w-]+\s*:/.test(trimmed) && /[;{}]$/.test(trimmed) && !/=>|function|const|let|var/.test(trimmed)) return 'css';
  if (/\bfunction\s+\w+\s*\(|=>\s*\{|const\s+\w+\s*=|let\s+\w+\s*=|var\s+\w+\s*=|document\.|window\.|console\.|alert\(|\.then\(|import\s.*from\s|export\s(default|const|function)|class\s+\w+\s*(extends|{)/.test(trimmed)) return 'javascript';
  if (/\bSELECT\b|\bINSERT\b|\bUPDATE\b|\bDELETE\b|\bCREATE\b|\bALTER\b|\bDROP\b/i.test(trimmed)) return 'sql';
  if (/^---\n/.test(trimmed) || /^\w+:\s/.test(trimmed)) return 'yaml';
  if (/^#\s+\w/.test(trimmed) && /^[-*]\s/m.test(trimmed)) return 'markdown';
  if (/\bSystem\.out\.print|#include\s|std::|printf\(|scanf\(/.test(trimmed)) return 'c';
  if (/^\s*</.test(trimmed)) return 'markup';

  return 'javascript';
};

const Post = () => {

  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [redirectToErrorPage, setRedirectToErrorPage] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user } = UserAuth();
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (window.confirm(`¿Estás segura de que quieres borrar el post "${post?.title}"?`)) {
      try {
        await deleteDoc(doc(db, "posts", post.id));
        navigate('/');
      } catch (error) {
        console.error('Error al borrar el post:', error);
        alert('Error al borrar el post');
      }
    }
  };

  useEffect(() => {
    setLoading(true)
    const fetchPost = async () => {
      try {
        const q = query(collection(db, "posts"), where("slug", "==", slug));
        const querySnapshot = await getDocs(q);
        const fetchedPost = querySnapshot.docs[0]?.data();

        if (fetchedPost) {
          setLoading(false)
          setPost({ id: querySnapshot.docs[0].id, ...fetchedPost });
        } else {
          console.log('No hay post con este slug')
          setRedirectToErrorPage(true);
        }
      } catch (error) {
        console.error(error);
        setRedirectToErrorPage(true);
      }
    };
    if (slug) {
      fetchPost();
    }

  }, [slug]);

  useEffect(() => {
    if (post) {
      requestAnimationFrame(() => {
        document.querySelectorAll('pre.ql-syntax').forEach((pre) => {
          let code = pre.querySelector('code');
          if (!code) {
            code = document.createElement('code');
            code.innerHTML = pre.innerHTML;
            pre.innerHTML = '';
            pre.appendChild(code);
          }
          if (!code.className || !code.className.startsWith('language-')) {
            const lang = detectLanguage(code.textContent);
            code.className = `language-${lang}`;
          }
        });
        Prism.highlightAll();
      });
    }
  }, [post]);

  const postTitle = post?.title ? `${post.title} | Blog de Irene` : "Blog de Irene"
  const postDescription = post?.content ? stripHtml(post.content).slice(0, 155) : SITE_DESCRIPTION
  const jsonLd = post ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "url": `${SITE_URL}/${post.slug}`,
    "datePublished": post.date?.toDate ? post.date.toDate().toISOString() : undefined,
    "dateModified": post.updatedAt?.toDate ? post.updatedAt.toDate().toISOString() : undefined,
    "author": {
      "@type": "Person",
      "name": SITE_AUTHOR
    },
    "publisher": {
      "@type": "Person",
      "name": SITE_AUTHOR
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${SITE_URL}/${post.slug}`
    },
    "description": postDescription
  } : null

  usePageMeta({
    title: postTitle,
    description: postDescription,
    path: `/${slug}`,
    type: "article",
    jsonLd
  })

  if (redirectToErrorPage) {
    return <Navigate to="/404" replace />;
  }

  const myHTML = {
    __html: post?.content
  };


  return (
    <div className='post'>

      <header>
        <Link to={'/'} aria-label="Volver al inicio">../</Link>
        <p>{post?.date?.toDate().toLocaleDateString()}</p>
      </header>
      {loading && <Loader />}
      <div className="post-content">
        <h1>{post?.title}</h1>
        <div dangerouslySetInnerHTML={myHTML} />
      </div>
      
      {user && post && (
        <div className="post-actions">
          <Link to={`/edit-post/${post.id}`}>
            <Button value={'Editar post'} />
          </Link>
          <button 
            onClick={handleDelete}
            className="delete-button" 
            title="Borrar post"
          >
            Borrar post
          </button>
        </div>
      )}

    </div>
  );
}

export default Post;
