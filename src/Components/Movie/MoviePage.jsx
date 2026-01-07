import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Api_Service, { getImageUrl } from '../../Service/Api_Service';
import TrendingCarousel from '../Main/TrendingCarousel';

// Actor Biography Component
function ActorBio({ actor, onBack }) {
  return (
    <div className="min-h-screen bg-neutral-900 text-white pt-30">
      <div className="max-w-6xl mx-auto  pb-10">
        

        <div className="grid md:grid-cols-2 gap-2 items-start">
          {/* Image Section */}
          <div className="relative flex justify-center md:justify-start">
            <div className="rounded-3xl overflow-hidden shadow-2xl" style={{width: '365px', height: '584px'}}>
              <img 
                src={actor.image}
                alt={actor.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Biography Section */}
          <div className="space-y-6">
            <h1 className="text-5xl font-bold text-white">{actor.name}</h1>
            
            <h2 className="text-2xl font-semibold text-neutral-400">Biography</h2>
            
            <div className="space-y-4 text-neutral-300 leading-relaxed">
              <p>
                {actor.name} is one of the most respected actors in the industry, with a remarkable career spanning several decades. 
                From their beginnings as a rising star to their status as a celebrated artist, they have consistently demonstrated 
                their passion for storytelling and connection with audiences.
              </p>
              
              <p>
                Their talent quickly earned recognition, leading to numerous acclaimed performances in both film and television. 
                Known for their versatility and depth, they have brought countless memorable characters to life.
              </p>
              
              <p>
                Throughout their career, they have received critical acclaim and multiple awards, cementing their place as one of 
                the industry's finest talents. Their dedication to their craft continues to inspire both audiences and fellow artists alike.
              </p>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-neutral-800 rounded-lg p-4">
                <h3 className="text-gray-400 text-sm mb-1">Known For</h3>
                <p className="font-semibold">{actor.role}</p>
              </div>
              <div className="bg-neutral-800 rounded-lg p-4">
                <h3 className="text-gray-400 text-sm mb-1">Career</h3>
                <p className="font-semibold">Acting</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <TrendingCarousel />
    </div>
  );
}

// Main MoviePage Component
export default function MoviePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [castStart, setCastStart] = useState(0);
  const [selectedActor, setSelectedActor] = useState(null);
  const visibleCast = 7;

  // Film ma'lumotlarini olish
  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        const demoMovie = {
          id: id,
          title: "Zootopia 2",
          backdrop: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&h=400&fit=crop",
          description: "After cracking the biggest case in Zootopia's history, rookie cop Judy Hopps and Nick Wilde find themselves on the trail of a great mystery when Gary DiStells arrives and turns the animal metropolis upside down. To crack this case, Judy and Nick must go undercover in unexpected new parts of town, where their slew partnering is tested like never before.",
          releaseDate: "2025-11-26",
          languages: ["Spanish", "English"],
          imdbRating: 8.5,
          streamvibeRating: 9.5,
          genres: ["Animation", "Comedy", "Adventure", "Family", "Mystery"],
          director: {
            name: "Jared Bush",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=60&h=60&fit=crop",
            role: "Film Director"
          },
          composer: {
            name: "Michael Giacchino",
            image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=60&h=60&fit=crop",
            role: "Music Composer"
          }
        };
        setMovie(demoMovie);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching movie:', error);
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  const cast = [
    { name: "Ginnifer Goodwin", role: "Judy Hopps", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" },
    { name: "Jason Bateman", role: "Nick Wilde", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" },
    { name: "Idris Elba", role: "Chief Bogo", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" },
    { name: "Jenny Slate", role: "Bellwether", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop" },
    { name: "Nate Torrence", role: "Clawhauser", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop" },
    { name: "Bonnie Hunt", role: "Bonnie Hopps", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop" },
    { name: "Don Lake", role: "Stu Hopps", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop" },
    { name: "Tommy Chong", role: "Yax", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop" },
    { name: "Emma Stone", role: "Supporting Role", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop" },
    { name: "Ryan Gosling", role: "Voice Actor", image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=150&h=150&fit=crop" },
    { name: "Ginnifer Goodwin", role: "Judy Hopps", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" },
    { name: "Jason Bateman", role: "Nick Wilde", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" },
    { name: "Idris Elba", role: "Chief Bogo", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" },
    { name: "Jenny Slate", role: "Bellwether", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop" },
    { name: "Nate Torrence", role: "Clawhauser", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop" },
    { name: "Bonnie Hunt", role: "Bonnie Hopps", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop" },
    { name: "Don Lake", role: "Stu Hopps", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop" },
    { name: "Tommy Chong", role: "Yax", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop" },
    { name: "Emma Stone", role: "Supporting Role", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop" },
    { name: "Ryan Gosling", role: "Voice Actor", image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=150&h=150&fit=crop" },
    { name: "Ginnifer Goodwin", role: "Judy Hopps", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" },
    { name: "Jason Bateman", role: "Nick Wilde", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" },
    { name: "Idris Elba", role: "Chief Bogo", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" },
    { name: "Jenny Slate", role: "Bellwether", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop" },
    { name: "Nate Torrence", role: "Clawhauser", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop" },
    { name: "Bonnie Hunt", role: "Bonnie Hopps", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop" },
    { name: "Don Lake", role: "Stu Hopps", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop" },
    { name: "Tommy Chong", role: "Yax", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop" },
    { name: "Emma Stone", role: "Supporting Role", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop" },
    { name: "Ryan Gosling", role: "Voice Actor", image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=150&h=150&fit=crop" }
  ];

  const reviews = [
    {
      name: "Emily Johnson",
      location: "From Canada",
      rating: 5,
      text: "This movie was recommended to me by a guy. Best I have seen for the movie. I immediately found this movie online but had a mousinit board so couldnt watch it."
    },
    {
      name: "Raju Kumar",
      location: "From India",
      rating: 5,
      text: "This movie was recommended to me by a guy. Best I have seen for the movie. I immediately found this movie online but had a mousinit board so couldnt watch it."
    }
  ];

  // Actor bosilganda
  const handleActorClick = (actor) => {
    setSelectedActor(actor);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Actor biografiyasidan orqaga qaytish
  const handleBackFromBio = () => {
    setSelectedActor(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  // Agar actor tanlangan bo'lsa, biografiyasini ko'rsatish
  if (selectedActor) {
    return <ActorBio actor={selectedActor} onBack={handleBackFromBio} />;
  }

  // Asosiy MoviePage
  return (
    <div className="min-h-screen bg-black text-white pt-30">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black"></div>
        <img 
          src={movie?.backdrop}
          alt={movie?.title}
          className="w-full h-full object-cover opacity-40"
        />
        
        {/* Back Button */}
        

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">{movie?.title}</h1>
            <p className="text-gray-300 max-w-2xl mx-auto px-4 mb-6">
              {movie?.description?.substring(0, 200)}...
            </p>
            <button className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-full flex items-center gap-2 mx-auto transition hover:cursor-pointer">
              <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
              <span className="font-semibold">Play Now</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-12 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Description */}
          <div className="lg:col-span-2">
            <div className="bg-[#161616] rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">Description</h2>
              <p className="text-gray-300 leading-relaxed">
                {movie?.description}
              </p>
            </div>

            {/* Cast Section */}
            <div className="bg-[#161616] rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Cast</h2>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setCastStart(Math.max(0, castStart - 1))}
                    disabled={castStart === 0}
                    className="bg-red-700 p-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-600 hover:cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button 
                    onClick={() => setCastStart(Math.min(cast.length - visibleCast, castStart + 1))}
                    disabled={castStart >= cast.length - visibleCast}
                    className="bg-red-700 p-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-600 hover:cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="flex gap-4 overflow-hidden">
                {cast.slice(castStart, castStart + visibleCast).map((actor, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => handleActorClick(actor)}
                    className="flex-shrink-0 text-center cursor-pointer transition-transform hover:scale-110"
                  >
                    <img 
                      src={actor.image}
                      alt={actor.name}
                      className="w-20 h-20 rounded-full object-cover mb-2 ring-2 ring-transparent hover:ring-red-500 transition"
                    />
                    <p className="text-sm font-medium">{actor.name}</p>
                    <p className="text-xs text-gray-400">{actor.role}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-[#161616] rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Reviews</h2>
                <button className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 hover:cursor-pointer">
                  + Add Your Review
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {reviews.map((review, idx) => (
                  <div key={idx} className="bg-[#505050] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-bold">{review.name}</h3>
                        <p className="text-sm text-gray-400">{review.location}</p>
                      </div>
                      <div className="flex">
                        {[...Array(review.rating)].map((_, i) => (
                          <svg key={i} className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-300">{review.text}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-2">
                <button className="w-2 h-2 rounded-full bg-red-600"></button>
                <button className="w-2 h-2 rounded-full bg-gray-600"></button>
                <button className="w-2 h-2 rounded-full bg-gray-600"></button>
              </div>
            </div>
          </div>

          {/* Right Column - Info */}
          <div className="lg:col-span-1">
            {/* Release Info */}
            <div className="bg-[#161616] rounded-lg p-6 mb-6">
              <div className="mb-4">
                <h3 className="text-gray-400 text-sm mb-1">📅 Released Year</h3>
                <p className="font-semibold">{movie?.releaseDate}</p>
              </div>
              <div className="mb-4">
                <h3 className="text-gray-400 text-sm mb-1">🌍 Available Languages</h3>
                <div className="flex gap-2">
                  {movie?.languages?.map((lang, idx) => (
                    <span key={idx} className="bg-red-500 px-3 py-1 rounded-full text-sm hover:cursor-pointer">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-gray-400 text-sm mb-2">⭐ Ratings</h3>
                <div className="flex gap-4">
                  <div>
                    <p className="text-xs text-gray-400">IMDB</p>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      <span className="font-bold">{movie?.imdbRating}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Streamvibe</p>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      <span className="font-bold">{movie?.streamvibeRating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Genres */}
            <div className="bg-[#161616] rounded-lg p-6 mb-6">
              <h3 className="text-gray-400 text-sm mb-3">🎬 Genres</h3>
              <div className="flex flex-wrap gap-2">
                {movie?.genres?.map((genre, idx) => (
                  <span key={idx} className="bg-red-500 px-4 py-2 rounded-lg hover:cursor-pointer">
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            {/* Director */}
            <div className="bg-[#161616] rounded-lg p-6 mb-6">
              <h3 className="text-gray-400 text-sm mb-3">🎥 Director</h3>
              <div className="flex items-center gap-3">
                <img 
                  src={movie?.director?.image}
                  alt={movie?.director?.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{movie?.director?.name}</p>
                  <p className="text-sm text-gray-400">{movie?.director?.role}</p>
                </div>
              </div>
            </div>

            {/* Music Composer */}
            <div className="bg-[#161616] rounded-lg p-6">
              <h3 className="text-gray-400 text-sm mb-3">🎵 Original Music Composer</h3>
              <div className="flex items-center gap-3">
                <img 
                  src={movie?.composer?.image}
                  alt={movie?.composer?.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{movie?.composer?.name}</p>
                  <p className="text-sm text-gray-400">{movie?.composer?.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}