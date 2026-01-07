
import React, { useEffect, useState } from 'react'
import Api_Service, { getImageUrl } from '../../Service/Api_Service';
const HeroSlaid = () => {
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
            {/* Movie Row 1 - Trending */}
      <div className="relative z-10 w-full overflow-hidden">
        <div className="flex gap-4 animate-[scrollLeft_30s_linear_infinite] w-fit">
          {allMovies1.map((movie, index) => (
            <div key={index} className="flex-none w-28 h-42 md:w-32 md:h-48 rounded-lg overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.5)]">
              <img 
                src={movie || 'https://via.placeholder.com/300x450?text=No+Image'} 
                alt={`Movie ${index + 1}`} 
                className="w-full h-full object-cover" 
              />
            </div>
          ))}
        </div>
      </div>

      {/* Movie Row 2 - Popular */}
      <div className="relative z-10 w-full overflow-hidden">
        <div className="flex gap-4 animate-[scrollLeft_35s_linear_infinite] w-fit">
          {allMovies2.map((movie, index) => (
            <div key={index} className="flex-none w-28 h-42 md:w-32 md:h-48 rounded-lg overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.5)]">
              <img 
                src={movie || 'https://via.placeholder.com/300x450?text=No+Image'} 
                alt={`Movie ${index + 1}`} 
                className="w-full h-full object-cover" 
              />
            </div>
          ))}
        </div>
      </div>

      {/* Movie Row 3 - Top Rated */}
      <div className="relative z-10 w-full overflow-hidden">
        <div className="flex gap-4 animate-[scrollLeft_40s_linear_infinite] w-fit">
          {allMovies3.map((movie, index) => (
            <div key={index} className="flex-none w-28 h-42 md:w-32 md:h-48 rounded-lg overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.5)]">
              <img 
                src={movie || 'https://via.placeholder.com/300x450?text=No+Image'} 
                alt={`Movie ${index + 1}`} 
                className="w-full h-full object-cover" 
              />
            </div>
          ))}
        </div>
      </div>
        </div>
  )
}

export default HeroSlaid