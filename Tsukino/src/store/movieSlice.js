// src/store/movieSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchTrendingMovies = createAsyncThunk(
  "movie/fetchTrendingMovies",
  async () => {
    const res = await fetch(
      `${BASE_URL}/trending/movie/day?api_key=${API_KEY}`,
    );
    if (!res.ok) throw new Error("Failed to fetch movies");
    const data = await res.json();
    return data.results;
  },
);

export const fetchHeroMovieDetails = createAsyncThunk(
  "movie/fetchHeroMovieDetails",
  async (movieId) => {
    const res = await fetch(
      `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=videos,credits`,
    );
    if (!res.ok) throw new Error("Failed to fetch movie details");
    return await res.json();
  },
);

const movieSlice = createSlice({
  name: "movie",
  initialState: {
    trending: [],
    heroMovie: null,
    heroMovieDetails: null,
    loading: false,
    heroLoading: false,
    error: null,
  },
  reducers: {
    setHeroMovie: (state, action) => {
      state.heroMovie = action.payload;
      state.heroMovieDetails = null; // Clear old details
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrendingMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTrendingMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.trending = action.payload;
        // Set first movie as hero if not already set
        if (!state.heroMovie && action.payload.length > 0) {
          state.heroMovie = action.payload[0];
        }
      })
      .addCase(fetchTrendingMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchHeroMovieDetails.pending, (state) => {
        state.heroLoading = true;
      })
      .addCase(fetchHeroMovieDetails.fulfilled, (state, action) => {
        state.heroLoading = false;
        state.heroMovieDetails = action.payload;
      })
      .addCase(fetchHeroMovieDetails.rejected, (state, action) => {
        state.heroLoading = false;
        state.error = action.error.message;
      });
  },
});

export const { setHeroMovie, clearError } = movieSlice.actions;
export default movieSlice.reducer;
