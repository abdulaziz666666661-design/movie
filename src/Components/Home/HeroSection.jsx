import React, { useState, useEffect } from 'react';
import Api_Service, { getImageUrl } from '../../Service/Api_Service';
import HeroSlaid from './HeroSlaid';

export default function HeroSection() {
  const [movies1, setMovies1] = useState([]);
  const [movies2, setMovies2] = useState([]);
  const [movies3, setMovies3] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllMovies();
  }, []);

  const fetchAllMovies = async () => {
    try {
      setLoading(true);

      // 3 xil kategoriyadan filmlar olish
      const [trending, popular, topRated] = await Promise.all([
        Api_Service.getTrendingMoviesWeek(),
        Api_Service.getPopularMovies(),
        Api_Service.getTopRatedMovies()
      ]);

      // Row 1 - Trending filmlar
      const trendingMovies = trending.results?.slice(0, 8).map(movie => 
        getImageUrl(movie.poster_path, 'POSTER')
      ) || [];

      // Row 2 - Popular filmlar
      const popularMovies = popular.results?.slice(0, 8).map(movie => 
        getImageUrl(movie.poster_path, 'POSTER')
      ) || [];

      // Row 3 - Top Rated filmlar
      const topRatedMovies = topRated.results?.slice(0, 8).map(movie => 
        getImageUrl(movie.poster_path, 'POSTER')
      ) || [];

      setMovies1(trendingMovies);
      setMovies2(popularMovies);
      setMovies3(topRatedMovies);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching movies:', error);
      setLoading(false);
    }
  };

  // Filmlarni 2 marta takrorlash (infinite scroll uchun)
  const allMovies1 = [...movies1, ...movies1];
  const allMovies2 = [...movies2, ...movies2];
  const allMovies3 = [...movies3, ...movies3];

  

  return (
    <div className="w-full min-h-screen bg-black relative overflow-hidden flex flex-col justify-center gap-5 py-8">
      {/* Rotating Background */}
      <div className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 opacity-15 animate-[rotate_60s_linear_infinite]">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000">
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#E50914', stopOpacity: 0.3 }} />
              <stop offset="50%" style={{ stopColor: '#831010', stopOpacity: 0.2 }} />
              <stop offset="100%" style={{ stopColor: '#E50914', stopOpacity: 0.3 }} />
            </linearGradient>
          </defs>
          <circle cx="500" cy="500" r="400" fill="url(#grad1)" />
          <circle cx="300" cy="300" r="200" fill="url(#grad1)" />
          <circle cx="700" cy="700" r="250" fill="url(#grad1)" />
        </svg>
      </div>

      <HeroSlaid/>

      {/* Overlay Content */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center text-white w-full px-10 h-screen flex items-center justify-center bg-gradient-to-r from-black/50 via-black/40 to-black/50">
        <div className="w-full max-w-4xl">
          {/* Logo */}
          <div className="mb-8 flex justify-center pt-30">
            <img src="/public/Abstract Design.png" alt="Logo" />
          </div>

          {/* Welcome Text */}
          <h1 className="text-3xl md:text-5xl font-bold mb-5 drop-shadow-[2px_2px_10px_rgba(0,0,0,0.8)]">
            The Best Streaming Experience
          </h1>

          {/* Description */}
          <p className="text-sm md:text-lg leading-relaxed text-gray-200 drop-shadow-[1px_1px_5px_rgba(0,0,0,0.8)]">
            Including the latest blockbusters, classic movies, popular TV shows, and more. You can also create your own watchlists, so you can easily find the content you want to watch.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes rotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes scrollLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}