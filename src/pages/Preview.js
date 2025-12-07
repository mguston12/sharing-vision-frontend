import React, { useState, useEffect, useMemo } from 'react';
import articlesAPI from '../api/article';

const ITEMS_PER_PAGE = 5; 

function Preview() {
  const [allArticles, setAllArticles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllArticles = async () => {
      setLoading(true);
      try {
        const response = await articlesAPI.getArticles(100, 0); 
        setAllArticles(response.data);
      } catch (error) {
        console.error("Failed to fetch articles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAllArticles();
  }, []);

  const publishedArticles = useMemo(() => {
    return allArticles.filter(article => article.status === 'published');
  }, [allArticles]);

  const totalPages = Math.ceil(publishedArticles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentArticles = publishedArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (loading) return <div>Loading published blogs...</div>;

  return (
    <div>
      <h2>Blog Preview (Published Only)</h2>

      <div className="article-list">
        {currentArticles.length > 0 ? (
          currentArticles.map((article) => (
            <div key={article.id} className="article-card">
              <h3>{article.title}</h3>
              <p><strong>Category:</strong> {article.category}</p>
              <p>{article.content.substring(0, 150)}...</p> 
            </div>
          ))
        ) : (
          <p>No published articles available.</p>
        )}
      </div>

      <div className="pagination">
        <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}

export default Preview;