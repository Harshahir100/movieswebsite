const BASE_URL = "http://127.0.0.1:8000/api";

export const getMovies = async () =>
  fetch(`${BASE_URL}/movies/`).then(res => res.json());

export const getMovie = async (id) =>
  fetch(`${BASE_URL}/movies/${id}/`).then(res => res.json());

export const getTVShow = async (id) =>
  fetch(`${BASE_URL}/tvshows/${id}/`).then(res => res.json());

export const getTVShows = async () =>
  fetch(`${BASE_URL}/tvshows/`).then(res => res.json());

export const getKDrama = async (id) =>
  fetch(`${BASE_URL}/kdramas/${id}/`).then(res => res.json());

export const getKDramas = async () =>
  fetch(`${BASE_URL}/kdramas/`).then(res => res.json());

export const searchAll = async (query) =>
  fetch(`${BASE_URL}/search/?q=${encodeURIComponent(query)}`).then(res => res.json());
