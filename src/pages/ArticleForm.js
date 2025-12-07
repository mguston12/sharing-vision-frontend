import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import articlesAPI from "../api/article";
import {
  CForm,
  CFormLabel,
  CFormInput,
  CFormTextarea,
  CButton,
  CCard,
  CCardHeader,
  CCardBody,
} from "@coreui/react";

function ArticleForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "",
    status: "draft",
  });
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      const fetchArticle = async () => {
        try {
          const response = await articlesAPI.getArticleByID(id);
          setFormData(response.data);
        } catch (error) {
          console.error("Error fetching article:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchArticle();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e, action) => {
    e.preventDefault();
    setLoading(true);

    const dataToSubmit = { ...formData, status: action };

    try {
      if (isEdit) {
        await articlesAPI.updateArticle(id, dataToSubmit);
        alert(`Article ${id} updated as ${action}!`);
      } else {
        await articlesAPI.createArticle(dataToSubmit);
        alert(`New article created as ${action}!`);
      }
      navigate("/");
    } catch (error) {
      console.error(isEdit ? "Update failed" : "Creation failed", error);
      alert(`Operation failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <CCard className="mb-4">
      <CCardHeader>
        <h2>{isEdit ? "Edit Article" : "Add New Article"}</h2>
      </CCardHeader>
      <CCardBody>
        <CForm>
          <div className="mb-3">
            <CFormLabel htmlFor="title">Title</CFormLabel>
            <CFormInput
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <CFormLabel htmlFor="category">Category</CFormLabel>
            <CFormInput
              type="text"
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <CFormLabel htmlFor="content">Content</CFormLabel>
            <CFormTextarea
              id="content"
              name="content"
              rows={5}
              value={formData.content}
              onChange={handleChange}
              required
            ></CFormTextarea>
          </div>

          <CButton
            color="primary"
            type="submit"
            onClick={(e) => handleSubmit(e, "published")}
            disabled={loading}
            className="me-2"
          >
            Publish
          </CButton>
          <CButton
            color="secondary"
            type="submit"
            onClick={(e) => handleSubmit(e, "draft")}
            disabled={loading}
          >
            Draft
          </CButton>
        </CForm>
      </CCardBody>
    </CCard>
  );
}

export default ArticleForm;
