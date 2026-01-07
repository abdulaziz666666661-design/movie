import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Api_Service, { getImageUrl } from '../../Service/Api_Service';

export default function TrendingCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trendingType, setTrendingType] = useState('week'); // 'day' yoki 'week'
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  // API dan ma'lumot olish
  const fetchTrendingMovies = async () => {
    try {
      setLoading(true);

      // Hafta yoki kun bo'yicha trending
      const response = trendingType === 'week'
        ? await Api_Service.getNowPlayingMovies()
        : await Api_Service.getTopRatedMovies();

      console.log('API Response:', response);

      // TMDB ma'lumotlarini o'zgartirish
      const transformedMovies = response.results?.slice(0, 10).map(movie => ({
        id: movie.id,
        title: movie.title || movie.original_title,
        year: movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A',
        duration: "2h 30min",
        views: `${(movie.popularity / 10).toFixed(0)}K`,
        rating: movie.vote_average,
        image: getImageUrl(movie.poster_path, 'POSTER'),
        backdrop: getImageUrl(movie.backdrop_path, 'BACKDROP'),
        description: movie.overview || "No description available",
        popularity: movie.popularity,
        voteCount: movie.vote_count,
        releaseDate: movie.release_date,
        originalLanguage: movie.original_language?.toUpperCase()
      })) || [];
``
      setMovies(transformedMovies);
      if (transformedMovies.length > 0) {
        setSelectedMovie(transformedMovies[0]);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching movies:', error);
      setLoading(false);
      setMovies([]);
    }
  };

  // Component yuklanganda va trending type o'zgarganda API chaqirish
  useEffect(() => {
    fetchTrendingMovies();
  }, [trendingType]);

  // Auto scroll
  useEffect(() => {
    if (movies.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = (prev + 1) % movies.length;
        scrollToIndex(nextIndex, false);
        return nextIndex;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [movies.length]);

  // Scroll qilish funksiyasi
  const scrollToIndex = (index, instant = false) => {
    setCurrentIndex(index);
    if (scrollRef.current) {
      const cardWidth = 220 + 24;
      scrollRef.current.scrollTo({
        left: cardWidth * index,
        behavior: instant ? 'auto' : 'smooth'
      });
    }
  };

  // Oldingi film
  const handlePrev = () => {
    const prevIndex = currentIndex === 0 ? movies.length - 1 : currentIndex - 1;
    scrollToIndex(prevIndex);
  };

  // Keyingi film
  const handleNext = () => {
    const nextIndex = currentIndex === movies.length - 1 ? 0 : currentIndex + 1;
    scrollToIndex(nextIndex);
  };

  // Film tanlash - MoviePage ga o'tish (ID bilan)
  const handleMovieClick = (movie) => {
    navigate(`/movie/${movie.id}`);
  };

  

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-black-[#161616] to-black pt-18">
      {/* Hero Section - Tanlangan Film */}


      {/* Carousel Section */}
      <div className="px-8 md:px-16 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h2 className="text-white text-3xl md:text-4xl font-bold mb-2 flex items-center gap-3">
             Trending
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Progress Indicators */}
            <div className="hidden md:flex gap-2">
              {movies.slice(0, 5).map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToIndex(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${index === currentIndex
                      ? 'w-12 bg-red-600'
                      : 'w-6 bg-gray-600 hover:bg-gray-500'
                    }`}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="bg-white/10 backdrop-blur-sm text-white rounded-full p-3 hover:bg-white/20 transition-all transform hover:scale-110"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={handleNext}
              className="bg-white/10 backdrop-blur-sm text-white rounded-full p-3 hover:bg-white/20 transition-all transform hover:scale-110"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Movie Cards Carousel */}
        <div className="relative overflow-hidden">
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-hidden scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {movies.map((movie) => (
              <div
                key={movie.id}
                onClick={() => handleMovieClick(movie)}
                className="flex-shrink-0 cursor-pointer group"
                style={{ width: 'calc(20% - 16px)' }}
              >
                <div className="relative rounded-2xl overflow-hidden h-96 transition-transform duration-300 hover:scale-105">
                  {/* Poster Image */}
                  <img
                    src={movie.image || 'https://via.placeholder.com/500x750?text=No+Image'}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>

                  {/* Movie Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    {/* Title */}
                    <h3 className="text-white text-xl font-bold mb-4 line-clamp-2 leading-tight">
                      {movie.title}
                    </h3>

                    {/* Duration and Views */}
                    <div className="flex items-center gap-4 text-gray-300 text-sm mb-3">
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="font-medium">{movie.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <span className="font-medium">{movie.views}</span>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-yellow-400 text-xl font-bold">{movie.rating?.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { 
            opacity: 0; 
            transform: translateY(50px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}