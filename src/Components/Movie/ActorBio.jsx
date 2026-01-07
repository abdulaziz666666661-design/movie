import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function ActorBio() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [actor, setActor] = useState(null);
  const [loading, setLoading] = useState(true);

  // Actor ma'lumotlarini olish
  useEffect(() => {
    const fetchActorDetails = async () => {
      try {
        setLoading(true);
        
        // Demo ma'lumotlar - ID ga qarab actor topish
        const actors = {
          1: { 
            id: 1, 
            name: "Ginnifer Goodwin", 
            role: "Judy Hopps", 
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop",
            birthDate: "May 22, 1978",
            birthPlace: "Memphis, Tennessee, USA",
            knownFor: "Acting, Voice Acting",
            biography: "Ginnifer Goodwin is an acclaimed American actress known for her versatility and captivating performances. She rose to prominence with her role as Margene Heffman in the HBO series 'Big Little Lies' and later gained widespread recognition for voicing Judy Hopps in Disney's 'Zootopia'. Her ability to bring depth and charm to her characters has made her a beloved figure in both film and television."
          },
          2: { 
            id: 2, 
            name: "Jason Bateman", 
            role: "Nick Wilde", 
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
            birthDate: "January 14, 1969",
            birthPlace: "Rye, New York, USA",
            knownFor: "Acting, Directing, Producing",
            biography: "Jason Bateman is a multi-talented American actor, director, and producer. With a career spanning over four decades, he has become known for his dry wit and impeccable comedic timing. His portrayal of Nick Wilde in 'Zootopia' showcased his ability to bring charm and complexity to animated characters, earning him critical acclaim and a new generation of fans."
          },
          3: { 
            id: 3, 
            name: "Idris Elba", 
            role: "Chief Bogo", 
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop",
            birthDate: "September 6, 1972",
            birthPlace: "London, England",
            knownFor: "Acting, Music Production",
            biography: "Idris Elba is a British actor, producer, and musician known for his powerful performances across film, television, and theater. His commanding presence and rich voice made him the perfect choice for Chief Bogo in 'Zootopia'. With numerous awards and nominations, Elba continues to be one of the most respected actors in the industry."
          },
          4: { 
            id: 4, 
            name: "Jenny Slate", 
            role: "Bellwether", 
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop",
            birthDate: "March 25, 1982",
            birthPlace: "Milton, Massachusetts, USA",
            knownFor: "Acting, Comedy, Voice Acting",
            biography: "Jenny Slate is an American actress, comedian, and author known for her unique voice and comedic talent. Her portrayal of Assistant Mayor Bellwether in 'Zootopia' demonstrated her ability to bring unexpected depth to seemingly simple characters. Slate's work spans stand-up comedy, television, and film, making her one of the most versatile performers of her generation."
          },
          5: { 
            id: 5, 
            name: "Nate Torrence", 
            role: "Clawhauser", 
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop",
            birthDate: "December 1, 1977",
            birthPlace: "Canton, Ohio, USA",
            knownFor: "Acting, Comedy",
            biography: "Nate Torrence is an American actor and comedian best known for his lovable portrayal of Officer Clawhauser in 'Zootopia'. His natural comedic timing and warm personality shine through in every performance, making his characters instantly memorable and endearing to audiences of all ages."
          }
        };

        const actorData = actors[id] || {
          id: id,
          name: "Unknown Actor",
          role: "Role",
          image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=600&fit=crop",
          birthDate: "Unknown",
          birthPlace: "Unknown",
          knownFor: "Acting",
          biography: "This is a talented actor who has contributed significantly to the film industry with their remarkable performances and dedication to their craft."
        };

        setActor(actorData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching actor:', error);
        setLoading(false);
      }
    };

    fetchActorDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-900 text-white pt-20">
      <div className="max-w-6xl mx-auto px-8 pb-10">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Movie
        </button>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Image Section */}
          <div className="relative flex justify-center md:justify-start">
            <div className="rounded-3xl overflow-hidden shadow-2xl" style={{width: '365px', height: '584px'}}>
              <img 
                src={actor.image}
                alt={actor.name}
                className="w-full h-full object-cover"
                style={{
                  backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 100%)',
                  backgroundBlendMode: 'multiply'
                }}
              />
            </div>
          </div>

          {/* Biography Section */}
          <div className="space-y-6">
            <h1 className="text-5xl font-bold text-white">{actor.name}</h1>
            
            <div className="flex items-center gap-4">
              <span className="bg-red-600 px-4 py-2 rounded-lg text-sm font-semibold">
                {actor.role}
              </span>
            </div>

            <h2 className="text-2xl font-semibold text-neutral-400">Biography</h2>
            
            <div className="space-y-4 text-neutral-300 leading-relaxed">
              <p>{actor.biography}</p>
              
              <p>
                Throughout their career, they have demonstrated exceptional range and commitment to their roles, 
                earning the respect of peers and audiences alike. Their work continues to inspire and entertain 
                millions around the world.
              </p>
              
              <p>
                With numerous acclaimed performances under their belt, they remain one of the most sought-after 
                talents in the entertainment industry, constantly pushing boundaries and exploring new creative 
                territories.
              </p>
            </div>

            {/* Additional Info Cards */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-neutral-800 rounded-lg p-4">
                <h3 className="text-gray-400 text-sm mb-1">📅 Birth Date</h3>
                <p className="font-semibold">{actor.birthDate}</p>
              </div>
              <div className="bg-neutral-800 rounded-lg p-4">
                <h3 className="text-gray-400 text-sm mb-1">📍 Birth Place</h3>
                <p className="font-semibold">{actor.birthPlace}</p>
              </div>
              <div className="bg-neutral-800 rounded-lg p-4 col-span-2">
                <h3 className="text-gray-400 text-sm mb-1">⭐ Known For</h3>
                <p className="font-semibold">{actor.knownFor}</p>
              </div>
            </div>

            {/* Filmography Section */}
            <div className="bg-neutral-800 rounded-lg p-6 mt-8">
              <h3 className="text-xl font-bold mb-4">Notable Works</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-neutral-700 rounded-lg hover:bg-neutral-600 transition cursor-pointer">
                  <div>
                    <p className="font-semibold">Zootopia</p>
                    <p className="text-sm text-gray-400">2016 • {actor.role}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-bold">8.0</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-neutral-700 rounded-lg hover:bg-neutral-600 transition cursor-pointer">
                  <div>
                    <p className="font-semibold">Zootopia 2</p>
                    <p className="text-sm text-gray-400">2025 • {actor.role}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-bold">8.5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}