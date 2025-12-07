import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import articlesAPI from "../api/article";
import CIcon from "@coreui/icons-react";
import { cilPencil, cilTrash } from "@coreui/icons";
import {
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CButton,
} from "@coreui/react";

const statuses = {
  PUBLISHED: "published",
  DRAFT: "draft",
  TRASHED: "trashed",
};

function Dashboard() {
  const [activeTab, setActiveTab] = useState(statuses.PUBLISHED);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    try {
      const response = await articlesAPI.getArticles(100, 0);
      setArticles(response.data);
    } catch (error) {
      console.error("Failed to fetch articles:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  const handleTrash = async (id) => {
    if (window.confirm("Are you sure you want to trash this article?")) {
      try {
        await articlesAPI.deleteArticle(id);

        alert("Article trashed successfully.");
        fetchArticles();
      } catch (error) {
        console.error("Failed to trash article:", error);
        alert("Failed to trash article. Check console for details.");
      }
    }
  };

  const filteredArticles = articles.filter(
    (article) => article.status === activeTab
  );

  if (loading) return <div>Loading articles...</div>;

  return (
    <div>
      <h2>All Posts</h2>

      {/* Tabs using CNav/CNavItem (Modern CoreUI/Bootstrap Tabs) */}
      <CNav variant="tabs" role="tablist">
        {/* Published Tab */}
        <CNavItem>
          <CNavLink
            active={activeTab === statuses.PUBLISHED}
            onClick={() => setActiveTab(statuses.PUBLISHED)}
          >
            {`Published (${
              articles.filter((a) => a.status === statuses.PUBLISHED).length
            })`}
          </CNavLink>
        </CNavItem>
        {/* Drafts Tab */}
        <CNavItem>
          <CNavLink
            active={activeTab === statuses.DRAFT}
            onClick={() => setActiveTab(statuses.DRAFT)}
          >
            {`Drafts (${
              articles.filter((a) => a.status === statuses.DRAFT).length
            })`}
          </CNavLink>
        </CNavItem>
        {/* Trashed Tab */}
        <CNavItem>
          <CNavLink
            active={activeTab === statuses.TRASHED}
            onClick={() => setActiveTab(statuses.TRASHED)}
          >
            {`Trashed (${
              articles.filter((a) => a.status === statuses.TRASHED).length
            })`}
          </CNavLink>
        </CNavItem>
      </CNav>

      {/* Tab Content (Wrapper for the table) */}
      <CTabContent className="mt-3">
        {/* We use CTabPane and set 'visible={true}' because the content (the table) 
          is already filtered based on the activeTab state variable.
        */}
        <CTabPane role="tabpanel" visible={true}>
          <CTable striped hover>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell scope="col">Title</CTableHeaderCell>
                <CTableHeaderCell scope="col">Category</CTableHeaderCell>
                <CTableHeaderCell scope="col">Action</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                  <CTableRow key={article.id}>
                    <CTableDataCell>{article.title}</CTableDataCell>
                    <CTableDataCell>{article.category}</CTableDataCell>
                    <CTableDataCell>
                      {/* Edit Button */}
                      <CButton
                        color="info"
                        size="sm"
                        onClick={() => handleEdit(article.id)}
                        className="me-2"
                        title="Edit"
                      >
                        <CIcon icon={cilPencil} size="sm" />
                      </CButton>
                      {/* Trash Button */}
                      <CButton
                        color="danger"
                        size="sm"
                        onClick={() => handleTrash(article.id)}
                        title="Trash"
                      >
                        <CIcon icon={cilTrash} size="sm" />
                      </CButton>
                    </CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan="3">
                    No articles in {activeTab}.
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
        </CTabPane>
      </CTabContent>
    </div>
  );
}

export default Dashboard;
