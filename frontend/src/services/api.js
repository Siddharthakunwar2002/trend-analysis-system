import axios from "axios";

const BASE_URL = "http://127.0.0.1:5000/api";

export const getTrend = (keyword) =>
  axios.get(`${BASE_URL}/trend?keyword=${keyword}`);

export const getPrediction = (keyword) =>
  axios.get(`${BASE_URL}/predict?keyword=${keyword}`);