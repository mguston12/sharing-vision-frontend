import axios from "axios";

const API_BASE_URL = "http://localhost:8080"; 

const articlesAPI = {
  getArticles: (limit = 10, offset = 0) => {
    return axios.get(`${API_BASE_URL}/article?limit=${limit}&offset=${offset}`);
  },

  createArticle: (articleData) => {
    return axios.post(`${API_BASE_URL}/article`, articleData);
  },

  getArticleByID: (id) => {
    return axios.get(`${API_BASE_URL}/article/${id}`);
  }, 
  updateArticle: (id, articleData) => {
    return axios.put(`${API_BASE_URL}/article/${id}`, articleData);
  },

  deleteArticle: (id) => {
    return axios.delete(`${API_BASE_URL}/article/${id}`);
  },
};

export default articlesAPI;