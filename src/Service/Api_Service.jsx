import axios from "axios";

// Base URL va API Key
const Base_Url = "https://api.themoviedb.org/3/";
const Api_Key = 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlZjkxOTNiNzkzNTBlOTliNGFhNjNkZjRmN2JlYjdmYyIsIm5iZiI6MTc1MjA0OTc0OC45OCwic3ViIjoiNjg2ZTI4NTQ5MmJjYzRiYWRlNmU4Yzg5Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.vG6XZs3MsR0-kOOz1FQPxF2Zu0Ddw4rnkw7PCS9D9AI';

// API Endpoints
export const API_ENDPOINTS = {
  // Trending
  TRENDING_MOVIE_DAY: 'trending/movie/day',
  TRENDING_MOVIE_WEEK: 'trending/movie/week',
  TRENDING_TV_DAY: 'trending/tv/day',
  TRENDING_TV_WEEK: 'trending/tv/week',
  
  // Movies
  POPULAR_MOVIES: 'movie/popular',
  TOP_RATED_MOVIES: 'movie/top_rated',
  UPCOMING_MOVIES: 'movie/upcoming',
  NOW_PLAYING_MOVIES: 'movie/now_playing',
  
  // TV Shows
  POPULAR_TV: 'tv/popular',
  TOP_RATED_TV: 'tv/top_rated',
  ON_THE_AIR_TV: 'tv/on_the_air',
  
  // Search
  SEARCH_MOVIE: 'search/movie',
  SEARCH_TV: 'search/tv',
  SEARCH_MULTI: 'search/multi',
  
  // Movie Details
  MOVIE_DETAILS: (id) => `movie/${id}`,
  MOVIE_CREDITS: (id) => `movie/${id}/credits`,
  MOVIE_VIDEOS: (id) => `movie/${id}/videos`,
  MOVIE_SIMILAR: (id) => `movie/${id}/similar`,
  MOVIE_RECOMMENDATIONS: (id) => `movie/${id}/recommendations`,
  
  // Genres
  MOVIE_GENRES: 'genre/movie/list',
  TV_GENRES: 'genre/tv/list',
};

// Axios default konfiguratsiya
axios.defaults.baseURL = Base_Url;

// Request options
const requestOptions = {
  headers: {
    accept: 'application/json',
    Authorization: Api_Key,
  },
};

// API Service
const Api_Service = {
  // GET request - Asosiy funksiya
  getData: async (url, params = {}) => {
    try {
      const response = await axios.get(url, {
        ...requestOptions,
        params,
      });
      return response.data;
    } catch (error) {
      console.error('API GET Error:', error.response?.data || error.message);
      throw error;
    }
  },

  // Trending Movies - Kun bo'yicha
  getTrendingMoviesDay: async (page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.TRENDING_MOVIE_DAY, { page });
  },

  // Trending Movies - Hafta bo'yicha
  getTrendingMoviesWeek: async (page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.TRENDING_MOVIE_WEEK, { page });
  },

  // Popular Movies
  getPopularMovies: async (page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.POPULAR_MOVIES, { page });
  },

  // Top Rated Movies
  getTopRatedMovies: async (page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.TOP_RATED_MOVIES, { page });
  },

  // Upcoming Movies
  getUpcomingMovies: async (page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.UPCOMING_MOVIES, { page });
  },

  // Now Playing Movies
  getNowPlayingMovies: async (page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.NOW_PLAYING_MOVIES, { page });
  },

  // Movie Details
  getMovieDetails: async (movieId) => {
    return await Api_Service.getData(API_ENDPOINTS.MOVIE_DETAILS(movieId));
  },

  // Movie Credits (Cast & Crew)
  getMovieCredits: async (movieId) => {
    return await Api_Service.getData(API_ENDPOINTS.MOVIE_CREDITS(movieId));
  },

  // Movie Videos (Trailers)
  getMovieVideos: async (movieId) => {
    return await Api_Service.getData(API_ENDPOINTS.MOVIE_VIDEOS(movieId));
  },

  // Similar Movies
  getSimilarMovies: async (movieId, page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.MOVIE_SIMILAR(movieId), { page });
  },

  // Movie Recommendations
  getMovieRecommendations: async (movieId, page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.MOVIE_RECOMMENDATIONS(movieId), { page });
  },

  // Search Movies
  searchMovies: async (query, page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.SEARCH_MOVIE, { query, page });
  },

  // Search Multi (Movies, TV, People)
  searchMulti: async (query, page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.SEARCH_MULTI, { query, page });
  },

  // Get Movie Genres
  getMovieGenres: async () => {
    return await Api_Service.getData(API_ENDPOINTS.MOVIE_GENRES);
  },

  // Get TV Genres
  getTVGenres: async () => {
    return await Api_Service.getData(API_ENDPOINTS.TV_GENRES);
  },

  // Popular TV Shows
  getPopularTV: async (page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.POPULAR_TV, { page });
  },

  // Top Rated TV Shows
  getTopRatedTV: async (page = 1) => {
    return await Api_Service.getData(API_ENDPOINTS.TOP_RATED_TV, { page });
  },
};

// Image URLs helper
export const IMAGE_BASE_URL = {
  POSTER: 'https://image.tmdb.org/t/p/w500',
  BACKDROP: 'https://image.tmdb.org/t/p/w1280',
  PROFILE: 'https://image.tmdb.org/t/p/w185',
  ORIGINAL: 'https://image.tmdb.org/t/p/original',
};

// Helper function - To'liq rasm URL olish
export const getImageUrl = (path, type = 'POSTER') => {
  if (!path) return null;
  return IMAGE_BASE_URL[type] + path;
};

export default Api_Service;