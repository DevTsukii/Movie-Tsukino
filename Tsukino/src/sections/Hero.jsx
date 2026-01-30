// src/sections/Hero.jsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTrendingMovies,
  fetchHeroMovieDetails,
  setHeroMovie,
} from "@/store/movieSlice";
import {
  Play,
  Info,
  Star,
  Clock,
  Heart,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

function Hero() {
  const dispatch = useDispatch();
  const [liked, setLiked] = useState(false);
  const [carouselStartIndex, setCarouselStartIndex] = useState(0);

  // Get data from Redux store
  const { trending, heroMovie, heroMovieDetails, loading, heroLoading, error } =
    useSelector((state) => state.movie);

  useEffect(() => {
    dispatch(fetchTrendingMovies());
  }, [dispatch]);

  useEffect(() => {
    if (heroMovie && heroMovie.id) {
      dispatch(fetchHeroMovieDetails(heroMovie.id));
    }
  }, [dispatch, heroMovie]);

  // Get 3 trending movies for carousel (always includes hero movie)
  const getCarouselMovies = () => {
    if (trending.length === 0) return [];

    // If hero movie exists in trending, ensure it's included
    const heroIndex = trending.findIndex((m) => m.id === heroMovie?.id);

    // Get 3 movies starting from carouselStartIndex
    const movies = [];
    for (let i = 0; i < 3; i++) {
      const index = (carouselStartIndex + i) % trending.length;
      movies.push(trending[index]);
    }

    return movies;
  };

  const carouselMovies = getCarouselMovies();

  // Handle arrow clicks - move carousel
  const handleNextCarousel = () => {
    if (trending.length > 0) {
      setCarouselStartIndex((prev) => (prev + 1) % trending.length);
    }
  };

  const handlePrevCarousel = () => {
    if (trending.length > 0) {
      setCarouselStartIndex(
        (prev) => (prev - 1 + trending.length) % trending.length,
      );
    }
  };

  // Handle poster click - change hero movie AND adjust carousel
  const handlePosterClick = (movie) => {
    dispatch(setHeroMovie(movie));
    // Find this movie in trending and adjust carousel to keep it visible
    const movieIndex = trending.findIndex((m) => m.id === movie.id);
    if (movieIndex !== -1) {
      // Calculate new start index to keep clicked movie in carousel
      const newStartIndex =
        (movieIndex - 1 + trending.length) % trending.length;
      setCarouselStartIndex(newStartIndex);
    }
  };

  // Show loading state
  if (loading || heroLoading) {
    return (
      <section className="relative min-h-screen md:h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-surface to-card">
        <div className="text-center px-4">
          <div className="w-12 h-12 md:w-16 md:h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-muted-foreground animate-pulse text-sm md:text-base">
            Loading featured movie...
          </p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-screen md:h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-red-500 text-base md:text-lg mb-4">
            ⚠️ Error: {error}
          </div>
          <button
            onClick={() => dispatch(fetchTrendingMovies())}
            className="bg-primary text-white px-6 py-2 rounded-full text-sm md:text-base"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  if (!heroMovie) {
    return (
      <section className="min-h-screen md:h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-muted-foreground text-sm md:text-base">
            No featured movie available
          </p>
        </div>
      </section>
    );
  }

  // Format movie data
  const directors =
    heroMovieDetails?.credits?.crew
      ?.filter((person) => person.job === "Director")
      ?.slice(0, 2)
      ?.map((person) => person.name)
      ?.join(", ") || "Unknown";

  const runtime = heroMovieDetails?.runtime
    ? `${Math.floor(heroMovieDetails.runtime / 60)}h ${heroMovieDetails.runtime % 60}m`
    : "N/A";

  // Calculate title font size based on length
  const titleLength = heroMovie.title?.length || 0;
  const titleClass =
    titleLength > 50
      ? "text-4xl md:text-5xl" // Smaller for long titles
      : "text-5xl md:text-6xl"; // Normal size for short titles

  return (
    <section
      id="home"
      className="relative min-h-screen md:h-screen flex overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(11, 15, 25, 0.95), rgba(11, 15, 25, 0.7)), url(https://image.tmdb.org/t/p/original${heroMovie.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10 flex pt-16 md:pt-0">
        {/* Left Side - Hero Content */}
        <div className="w-full md:w-2/3 flex items-center">
          <div className="max-w-2xl">
            {/* Title with responsive font size */}
            <h1
              className={`${titleClass} font-bold mb-6 leading-tight line-clamp-2`}
            >
              {heroMovie.title}
            </h1>

            {/* Movie Info */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              {/* Rating */}
              <div className="flex items-center gap-2 glass px-3 py-1.5 rounded-full">
                <Star className="w-5 h-5 text-highlight fill-highlight" />
                <span className="font-bold">
                  {heroMovie.vote_average?.toFixed(1)}
                </span>
                <span className="text-muted-foreground">/10</span>
              </div>

              {/* Year */}
              <div className="glass px-3 py-1.5 rounded-full">
                {heroMovie.release_date?.split("-")[0] || "N/A"}
              </div>

              {/* Runtime */}
              <div className="flex items-center gap-2 glass px-3 py-1.5 rounded-full">
                <Clock className="w-4 h-4" />
                <span>{runtime}</span>
              </div>

              {/* HD Badge */}
              <div className="border border-primary text-primary px-2 py-1 rounded text-xs font-bold">
                HD
              </div>
            </div>

            {/* Overview with line clamp */}
            <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-3xl line-clamp-4">
              {heroMovie.overview || "No description available."}
            </p>

            {/* Director */}
            <div className="mb-8">
              <p className="text-sm text-muted-foreground mb-1">Directed by</p>
              <p className="text-xl font-medium line-clamp-1">{directors}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Watch Button */}
              <button className="group bg-primary text-white px-8 py-3 rounded-full font-semibold flex items-center gap-3 hover:bg-primary/90 transition-all duration-300 hover:scale-105">
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Watch Now</span>
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              {/* More Info Button */}
              <button className="glass border border-border text-foreground px-8 py-3 rounded-full font-semibold flex items-center gap-3 hover:bg-surface/50 transition-all duration-300">
                <Info className="w-5 h-5" />
                <span>More Info</span>
              </button>

              {/* Like Button */}
              <button
                onClick={() => setLiked(!liked)}
                className={`p-3 rounded-full border transition-all duration-300 ${liked ? "bg-red-500/20 border-red-500/50 text-red-500" : "glass border-border hover:border-red-500/50"}`}
              >
                <Heart className={`w-5 h-5 ${liked ? "fill-red-500" : ""}`} />
              </button>
            </div>

            {/* Genres */}
            <div className="mt-8 flex flex-wrap gap-2">
              {heroMovie.genre_ids?.slice(0, 4).map((genreId, index) => {
                const genres = {
                  28: "Action",
                  12: "Adventure",
                  16: "Animation",
                  35: "Comedy",
                  80: "Crime",
                  99: "Documentary",
                  18: "Drama",
                  10751: "Family",
                  14: "Fantasy",
                  36: "History",
                  27: "Horror",
                  10402: "Music",
                  9648: "Mystery",
                  10749: "Romance",
                  878: "Sci-Fi",
                  10770: "TV Movie",
                  53: "Thriller",
                  10752: "War",
                  37: "Western",
                };

                return (
                  <span
                    key={index}
                    className="glass border border-border px-4 py-2 rounded-full text-sm hover:bg-surface/50 transition-colors truncate max-w-[150px]"
                    title={genres[genreId] || "Genre"}
                  >
                    {genres[genreId] || "Genre"}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Trending Carousel (Desktop Only) */}
        <div className="hidden md:flex w-1/3 items-center justify-center">
          <div className="flex items-center gap-4">
            {/* Left Arrow */}
            <button
              onClick={handlePrevCarousel}
              disabled={trending.length === 0}
              className={`p-3 rounded-full border transition-all duration-300 ${trending.length === 0 ? "opacity-50 cursor-not-allowed" : "glass border-border hover:bg-surface/50 hover:scale-110"}`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Horizontal Posters */}
            <div className="flex gap-4 items-end">
              {carouselMovies.map((movie, index) => {
                const isActive = movie.id === heroMovie.id;

                return (
                  <button
                    key={`${movie.id}-${carouselStartIndex}-${index}`}
                    onClick={() => handlePosterClick(movie)}
                    className={`transition-all duration-300 relative group ${isActive ? "scale-125 -translate-y-4 z-10" : "hover:scale-105"}`}
                  >
                    {/* Movie Poster */}
                    <div
                      className={`overflow-hidden rounded-lg shadow-lg transition-all duration-300 ${isActive ? "shadow-primary/30 ring-2 ring-primary" : "group-hover:shadow-xl"}`}
                    >
                      <img
                        src={
                          movie.poster_path
                            ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
                            : "https://via.placeholder.com/200x300?text=No+Poster"
                        }
                        alt={movie.title}
                        className={`w-full h-full object-cover transition-transform duration-300 ${isActive ? "scale-105" : ""}`}
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/200x300?text=No+Poster";
                        }}
                      />

                      {/* Active Glow Effect */}
                      {isActive && (
                        <div className="absolute inset-0 rounded-lg shadow-[0_0_20px_rgba(229,9,20,0.3)] pointer-events-none"></div>
                      )}
                    </div>

                    {/* Hover Title */}
                    <div className="absolute -bottom-10 left-0 right-0 bg-black/80 backdrop-blur-sm rounded py-1 px-2 text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 truncate max-w-[120px] mx-auto">
                      {movie.title}
                    </div>

                    {/* Active Indicator */}
                    {isActive && (
                      <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full animate-pulse z-20"></div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Arrow */}
            <button
              onClick={handleNextCarousel}
              disabled={trending.length === 0}
              className={`p-3 rounded-full border transition-all duration-300 ${trending.length === 0 ? "opacity-50 cursor-not-allowed" : "glass border-border hover:bg-surface/50 hover:scale-110"}`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center">
          <span className="text-sm text-muted-foreground mb-2">Scroll</span>
          <div className="w-6 h-10 border-2 border-border rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2"></div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Gradient */}
      <div className="md:hidden absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}

export default Hero;
