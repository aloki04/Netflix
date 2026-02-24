import React, { useState, useEffect, useRef } from "react";
import { RotateCcw, RotateCw, Play, Pause, X, ChevronDown, Search } from "lucide-react";
import { MdThumbUp, MdAdd } from "react-icons/md";
import { Sun, Moon } from "lucide-react";


//STYLES
const circleBtn = {
  width: "34px",
  height: "34px",
  borderRadius: "50%",
  border: "1px solid #aaa",
  background: "transparent",
  color: "white",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

//DATA
const featured = {
  title: "The Land of Dragons",
  type:"movie",
  description: "Mystery and adventure unfolds in the fantasy land.",
  preview: "https://media.w3.org/2010/05/sintel/trailer.mp4",
  rating: "U/A 16+",
  duration: "2h 50m",
  quality: "HD",
  genres: ["Sci-Fi", "Adventure", "Fantasy"],
  cast: "Lauren Hewett, Ryan K, Leonard Fung",
};

const movies = [
  {
    id: 1,
    title:"Stranger Things",
    type:"show",
    isNew: true,
    description: "A group of kids uncover supernatural mysteries and secret experiments in their small town.",
    img: "https://image.tmdb.org/t/p/w780/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
    preview: "https://res.cloudinary.com/ddj1kq5af/video/upload/v1771741256/Stranger_Things_Official_Final_Trailer_Netflix_-_Netflix_720p_h264_youtube_vjiwmz.mp4",
    rating: "U/A 16+",
    duration: "6h 42m",
    quality: "HD",
    genres: ["Sci-Fi", "Mystery", "Thriller"],
    cast: "Winona Ryder, David Harbour, Millie Bobby Brown"
  },
  {
    id: 2,
    title:"Money Heist",
    type:"show",
    description: "A mysterious mastermind recruits a team of criminals to execute daring heists.",
    img: "https://image.tmdb.org/t/p/w780/xGexTKCJDkl12dTW4YCBDXWb1AD.jpg",
    preview: "https://res.cloudinary.com/ddj1kq5af/video/upload/v1771741233/Money_Heist_Series_Trailer_Netflix_-_Netflix_720p_h264_youtube_gqfcxp.mp4",
    rating: "U/A 16+",
    duration: "6h 10m",
    quality: "HD",
    genres: ["Action", "Mystery", "Drama"],
    cast: "Ursula Corbero, Alvaro Morte, Itziar Ituno"
  },
  {
    id: 3,
    title:"Wednesday",
    type:"show",
    isNew: true,
    description: "Wednesday Addams navigates a supernatural school while solving a dark mystery.",
    img: "https://res.cloudinary.com/ddj1kq5af/image/upload/v1771745991/71YjcUdZe-L_akm1xv.jpg",
    preview: "https://res.cloudinary.com/ddj1kq5af/video/upload/v1771741210/Wednesday_Addams_Official_Teaser_Netflix_-_Netflix_720p_h264_youtube_w2rjly.mp4",
    rating: "U/A 16+",
    duration: "6h 10m",
    quality: "HD",
    genres: ["Horror", "Mystery", "Supernatural"],
    cast: "Jenna Ortega, Gwendoline Christie, Riki Lindhome"
  },
  {
    id: 4,
    title: "The Witcher",
    type:"movie",
    description: "A Puritan family in 1630s New England unravels as paranoia and dark forces in the woods turn them.",
    img: "https://res.cloudinary.com/ddj1kq5af/image/upload/v1771777908/whitch_ala3nt.webp",
    preview: "https://res.cloudinary.com/ddj1kq5af/video/upload/v1771741136/THE_WITCHER_MAIN_TRAILER_NETFLIX_-_Netflix_720p_h264_youtube_zgvlsk.mp4",
    rating: "U/A 16+",
    duration: "2h 10m",
    quality: "HD",
    genres: ["Adventure", "Mystery", "Thriller"],
    cast: "Henry Cavill, Anya Chalotra, Freya Allan"
  },
  {
    id: 5,
    title: "Inside out",
    type: "movie",
    description: "A young girl's emotions come alive and guide her through a life changing move.",
    img: "https://image.tmdb.org/t/p/w780/6YInbRTk39ckuLYFmUgBCKcKNjb.jpg",
    preview: "https://res.cloudinary.com/ddj1kq5af/video/upload/v1771874529/inside_out_video_jpmzkj.mp4",
    rating: "U/A 16+",
    duration: "2h 10m",
    quality: "HD",
    genres: ["Animation", "Adventure", "Dramedy"],
    cast: "Amy Poehler, Bill Hader, Lewis Black"
  },
  {
    id: 6,
    title: "Breaking Bad",
    type: "show",
    description: "A desperate chemistry teacher turns to making meth to secure his family’s future.",
    img: "https://image.tmdb.org/t/p/w780/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
    preview: "https://res.cloudinary.com/ddj1kq5af/video/upload/v1771741087/El_Camino_A_Breaking_Bad_Movie_Official_Trailer_Netflix_-_Netflix_720p_h264_youtube_vtltp9.mp4",
    rating: "U/A 16+",
    duration: "2h 10m",
    quality: "HD",
    genres: ["Crime", "Drama", "Thriller"],
    cast: "Bryan Cranston, Aaron Paul, Anna Gunn"
  },
  {
    id: 7,
    title: "Dark",
    type: "movie",
    description: "In a small German town, the disappearance of children exposes a mind-bending time-travel conspiracy.",
    img: "https://res.cloudinary.com/ddj1kq5af/image/upload/v1771746192/41RClkpukuL_kktvke.webp",
    preview: "https://res.cloudinary.com/ddj1kq5af/video/upload/v1771741068/Dark_Teaser_HD_Netflix_-_Netflix_720p_h264_youtube_w6bmfs.mp4",
    rating: "U/A 16+",
    duration: "2h 10m",
    quality: "HD",
    genres: ["Sci-Fi", "Mystery", "Thriller"],
    cast: "Louis Hofmann, Karoline Eichhorn, Lisa Vicari"
  },
  {
    id: 8,
    title: "Squid Game",
    type: "show",
    isNew: true,
    description: "Desperate contestants risk their lives in deadly children games for a chance to win a massive cash prize.",
    img: "https://res.cloudinary.com/ddj1kq5af/image/upload/v1771745885/new-squid-game-2-official-poster-v0-udpeqf4yy3ce1_pocxqe.webp",
    preview: "https://res.cloudinary.com/ddj1kq5af/video/upload/v1771741048/Squid_Game_Official_Trailer_Netflix_-_Netflix_720p_h264_youtube_yf8etd.mp4",
    rating: "U/A 16+",
    duration: "2h 10m",
    quality: "HD",
    genres: ["Action", "Mystery", "Thriller"],
    cast: "Lee Jung-jae, Park Hae-soo, Hoyeon"
  },
  {
    id: 9,
    title: "Avengers: Infinity War",
    type: "movie",
    isNew: true,
    description: "Earth’s mightiest heroes unite to stop a powerful alien threat and save the world from destruction.",
    img: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
    preview: "https://res.cloudinary.com/ddj1kq5af/video/upload/v1771741027/Marvel_Studios_Avengers_Infinity_War_Official_Trailer_-_Marvel_Entertainment_720p_h264_youtube_q3yiid.mp4",
    rating: "U/A 16+",
    duration: "2h 10m",
    quality: "HD",
    genres: ["Sci-Fi", "Action", "Fantasy"],
    cast: "Robert Downey Jr., Chris Hemsworth, Mark Ruffalo"
  },
];

export default function App() {
  const [activePage, setActivePage] = useState("home"); // Add this line
  const [mobileMenu, setMobileMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
const filteredMovies =
  activePage === "home"
    ? movies
    : activePage === "movies"
    ? movies.filter((m) => m.type === "movie")
    : activePage === "shows"
    ? movies.filter((m) => m.type === "show")
    : activePage === "new"
    ? movies.filter((m) => m.isNew)
    : movies;
    const currentFeatured =
  activePage === "home" ? featured : filteredMovies[0];
  const [hovered, setHovered] = useState(null);
  const hoverTimeout = useRef(null);
  const [selected, setSelected] = useState(null);
  const [detailsMovie, setDetailsMovie] = useState(null);
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 768 : false);
  const [showIntro, setShowIntro] = useState(true);
  const [playAnimation, setPlayAnimation] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMouseEnter = (id) => {
    if (isMobile) return;
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    hoverTimeout.current = setTimeout(() => { setHovered(id); }, 400);
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setHovered(null);
  };

  if (showIntro) {
    return (
      <div onClick={() => {
          setPlayAnimation(true);
          const audio = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_8c2a4f8b1c.mp3");
          audio.play().catch(() => { });
          setTimeout(() => setShowIntro(false), 3000);
        }} style={{ height: "100vh", background: "black", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
        <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" style={{ width: playAnimation ? "520px" : "380px", transition: "all 2.5s ease", transform: playAnimation ? "scale(1.2)" : "scale(1)", opacity: playAnimation ? 0 : 1 }} />
      </div>
    );
  }

  if (selected) return <FullscreenPlayer movie={selected} onClose={() => setSelected(null)} isMobile={isMobile} />;
  if (detailsMovie) return <DetailsModal movie={detailsMovie} onClose={() => setDetailsMovie(null)} isMobile={isMobile} />;

  return (
    <div
  style={{
    background: darkMode ? "#000" : "#f5f5f5",
    color: darkMode ? "white" : "black",
    minHeight: "100vh",
    fontFamily: "Helvetica, Arial, sans-serif"
  }}
>
      <div style={{ position: "fixed", top: 0, width: "100%", height: "70px", background: darkMode ? "rgba(0,0,0,0.9)" : "#ffffff",
color: darkMode ? "white" : "black", display: "flex", alignItems: "center", justifyContent: "space-between", padding: isMobile ? "0 15px" : "0 40px", zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" style={{ height: "28px" }} />
{isMobile && (
  <button
    onClick={() => setMobileMenu(!mobileMenu)}
    style={{
      background: "transparent",
      border: "none",
      color: darkMode ? "white" : "black",
      fontSize: "20px",
      marginLeft: "8px",
      cursor: "pointer"
    }}
  >
  <ChevronDown size={20} />
  </button>
)}
          {!isMobile && (
            <div style={{ display: "flex", gap: "15px", fontSize: "14px", cursor: "pointer", color: darkMode ? "white" : "black" }}>
              <span onClick={() => setActivePage("home")} style={{ fontWeight: activePage === "home" ? "bold" : "normal" }}>Home</span>
<span onClick={() => setActivePage("shows")} style={{ fontWeight: activePage === "shows" ? "bold" : "normal" }}>Shows</span>
<span onClick={() => setActivePage("movies")} style={{ fontWeight: activePage === "movies" ? "bold" : "normal" }}>Movies</span>
<span
  onClick={() => setActivePage("new")}
  style={{ fontWeight: activePage === "new" ? "bold" : "normal" }}
>
  New & Popular
</span>
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "40px", color: darkMode ? "white" : "black" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "40px", color: darkMode ? "white" : "black" }}>

<button
  onClick={() => setDarkMode(!darkMode)}
  style={{
    background: "transparent",
    border: "1px solid",
    color: darkMode ? "white" : "black",
    padding: "6px",
    cursor: "pointer",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }}
>
  {darkMode ? <Sun size={18} /> : <Moon size={18} />}
</button>

  <Search size={20} />

  <img
    src="https://i.pravatar.cc/40"
    alt="profile"
    style={{ width: "32px", height: "32px", borderRadius: "4px" }}
  />
</div>
          
        </div>
      </div>

      {/* mobile dropdown menu */}
      {isMobile && mobileMenu && (
        <div style={{ position: "fixed", top: "70px", width: "100%", background: darkMode ? "rgba(0,0,0,0.9)" : "#ffffff", zIndex: 100, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span
            onClick={() => { setActivePage("home"); setMobileMenu(false); }}
            style={{ padding: "12px 0", width: "100%", textAlign: "center", cursor: "pointer", color: darkMode ? "white" : "black", borderBottom: "1px solid #444" }}
          >
            Home
          </span>

          <span
            onClick={() => { setActivePage("shows"); setMobileMenu(false); }}
            style={{ padding: "12px 0", width: "100%", textAlign: "center", cursor: "pointer", color: darkMode ? "white" : "black", borderBottom: "1px solid #444" }}
          >
            Shows
          </span>
          <span
            onClick={() => { setActivePage("movies"); setMobileMenu(false); }}
            style={{ padding: "12px 0", width: "100%", textAlign: "center", cursor: "pointer", color: darkMode ? "white" : "black", borderBottom: "1px solid #444" }}
          >
            Movies
          </span>
          <span
            onClick={() => { setActivePage("new"); setMobileMenu(false); }}
            style={{ padding: "12px 0", width: "100%", textAlign: "center", cursor: "pointer", color: darkMode ? "white" : "black" }}
          >
            New & Popular
          </span>
        </div>
      )}

      <div style={{ marginTop: "70px", position: "relative", height: "70vh" }}>
        <video src={currentFeatured.preview} autoPlay muted loop playsInline style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 20, bottom: isMobile ? 80 : 40, color: "white" }}>
          <h1 style={{ fontSize: isMobile ? "26px" : "60px", marginBottom: "10px", color: "white" }}>{currentFeatured.title}</h1>
          <p style={{ maxWidth: "520px", fontSize: isMobile ? "14px" : "18px", color: "#ddd" }}>{currentFeatured.description}</p>
          <button onClick={() => setSelected(currentFeatured)} style={{ marginTop: "20px", padding: isMobile ? "8px 16px" : "12px 24px", fontSize: isMobile ? "14px" : "18px", borderRadius: isMobile ? "4px" : "6px", border: "none", cursor: "pointer", background: "white", color: "black", fontWeight: "bold" }}>▶ Play</button>
        </div>
      </div>

      <div style={{ padding: isMobile ? "20px 15px" : "20px 40px" }}>
        <h2 style={{ color: "white", fontSize: isMobile ? "18px" : "24px" }}>
  {activePage === "home"
    ? "Popular on Netflix"
    : activePage === "movies"
    ? "Movies"
    : activePage === "shows"
    ? "Shows"
    : "New & Popular"}
</h2>
<div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "6px" }}>
<button
  onClick={() => {
    if (activePage === "home") setActivePage("shows");
    else if (activePage === "shows") setActivePage("movies");
    else if (activePage === "movies") setActivePage("new");
    else if (activePage === "new") setActivePage("home");
  }}
  style={{
    background: "transparent",
    border: "none",
    color: "#aaa",
    cursor: "pointer",
    fontSize: "13px"
  }}
>
  Show All
</button>
</div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", columnGap: isMobile ? "0px" : "28px", rowGap: isMobile ? "20px" : "40px", paddingTop: "15px" }}>
          {filteredMovies.map((movie) => (
            <div key={movie.id} style={{ position: "relative", cursor: "pointer" }} onMouseEnter={() => handleMouseEnter(movie.id)} onMouseLeave={handleMouseLeave} onClick={() => { if (isMobile) { if (hovered === movie.id) { setSelected(movie); } else { setHovered(movie.id); } } else { setSelected(movie); } }}>
              <img src={movie.img} alt={movie.title} style={{ width: "100%", height: isMobile ? "220px" : "260px", borderRadius: "8px", objectFit: "cover" }} />
              {isMobile && hovered !== movie.id && (
                <div style={{ marginTop: "8px" }}>
                  <h3 style={{ fontSize: "16px", margin: 0, color: "white" }}>{movie.title}</h3>
                  <p style={{ fontSize: "12px", color: "#aaa" }}>{movie.genres.join(" • ")}</p>
                </div>
              )}
              {hovered === movie.id && (
                <div style={{ position: "absolute", top: 0, left: 0, transform: isMobile ? "none" : "scale(1.18)", transformOrigin: "center", width: "100%", background: "#181818", borderRadius: isMobile ? "8px" : "14px", zIndex: 50, boxShadow: "0 20px 40px rgba(0,0,0,0.9)", overflow: "hidden", transition: "transform 0.25s ease", pointerEvents: "auto" }}>
                  <video src={movie.preview} autoPlay muted loop playsInline style={{ width: "100%", height: isMobile ? "160px" : "220px", objectFit: "cover" }} />
                  <div style={{ padding: "16px", color: "white" }}>
                    <h3 style={{ margin: 0, color: "white" }}>{movie.title}</h3>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" }}>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <button style={{ ...circleBtn, background: "white", color: "black", border: "none" }} onClick={(e) => { e.stopPropagation(); setSelected(movie); }}>▶</button>
                        <button style={circleBtn} onClick={(e) => e.stopPropagation()}><MdAdd size={18} /></button>
                        <button style={circleBtn} onClick={(e) => e.stopPropagation()}><MdThumbUp size={18} /></button>
                      </div>
                      <button style={circleBtn} onClick={(e) => { e.stopPropagation(); setDetailsMovie(movie); }}><ChevronDown size={18} /></button>
                    </div>
                    {/*Hover*/}
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "12px", fontSize: "12px", fontWeight: "bold" }}>
                       <span style={{ border: "1px solid #777", padding: "0 6px", borderRadius: "2px" }}>{movie.rating}</span>
                       <span>{movie.duration}</span>
                       <span style={{ border: "1px solid #777", padding: "0 4px", borderRadius: "2px", fontSize: "10px" }}>{movie.quality}</span>
                    </div>
                    {/* Hover Genres */}
                    <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "6px", marginTop: "10px", fontSize: "12px" }}>
                       {movie.genres.map((tag, index) => (
                         <React.Fragment key={tag}>
                           <span>{tag}</span>
                           {index !== movie.genres.length - 1 && <span style={{ width: "3px", height: "3px", background: "#777", borderRadius: "50%" }} />}
                         </React.Fragment>
                       ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DetailsModal({ movie, onClose, isMobile }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 1000, display: "flex", justifyContent: "center", alignItems: isMobile ? "flex-end" : "flex-start", padding: isMobile ? "0" : "40px", overflowY: "auto" }}>
      <div style={{ background: "#181818", width: "100%", maxWidth: "850px", borderRadius: isMobile ? "20px 20px 0 0" : "12px", overflow: "hidden", position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 20, right: 20, background: "rgba(0,0,0,0.7)", border: "none", color: "white", borderRadius: "50%", padding: "8px", cursor: "pointer", zIndex: 10 }}><X size={24} /></button>
        <div style={{ position: "relative", height: isMobile ? "300px" : "450px" }}>
          <img src={movie.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", bottom: isMobile ? 20 : 40, left: isMobile ? 20 : 40 }}>
             <h1 style={{ fontSize: isMobile ? "28px" : "50px", margin: 0, color: "white", fontWeight: "bold" }}>{movie.title}</h1>
             <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button style={{ padding: isMobile ? "8px 20px" : "10px 30px", fontSize: isMobile ? "14px" : "18px", fontWeight: "bold", borderRadius: "4px", border: "none", cursor: "pointer", background: "white", color: "black" }} onClick={() => setSelected(movie)}>▶ Play</button>
                <button style={circleBtn}><MdAdd size={isMobile ? 18 : 24} /></button>
                <button style={circleBtn}><MdThumbUp size={isMobile ? 18 : 24} /></button>
             </div>
          </div>
        </div>
        <div style={{ padding: isMobile ? "20px" : "40px", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr", gap: "20px" }}>
          <div>
             <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "10px", marginBottom: "15px", fontSize: "14px", color: "white" }}>
               <span style={{ color: "#46d369", fontWeight: "bold" }}>98% Match</span>
               <span style={{ color: "white" }}>2024</span>
               <span style={{ border: "1px solid #777", padding: "0 8px", fontSize: "12px", color: "white" }}>{movie.rating}</span>
               <span style={{ color: "white" }}>{movie.duration}</span>
               <span style={{ border: "1px solid #777", padding: "0 4px", fontSize: "10px", borderRadius: "2px", color: "white" }}>{movie.quality}</span>
            </div>

            
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", fontSize: "14px", fontWeight: "500" }}>
              {movie.genres.map((tag, index) => (
                <div key={tag} style={{ display: "flex", alignItems: "center" }}>
                  <span style={{ color: "white" }}>{tag}</span>
                  {index !== movie.genres.length - 1 && (
                    <span style={{ margin: "0 8px", height: "4px", width: "4px", backgroundColor: "#aaa", borderRadius: "50%", display: "inline-block" }} />
                  )}
                </div>
              ))}
            </div>

            <p style={{ color: "white", fontSize: isMobile ? "16px" : "18px", lineHeight: "1.5" }}>{movie.description}</p>
          </div>
          <div style={{ fontSize: "14px", display: "flex", flexDirection: "column", gap: "12px", color: "white" }}>
            <p><span style={{ color: "white" }}>Cast:</span> {movie.cast}</p>
            <p><span style={{ color: "white" }}>Genres:</span> {movie.genres.join(", ")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FullscreenPlayer({ movie, onClose, isMobile }) {
  const [showControls, setShowControls] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const videoRef = useRef(null);
  const hideTimer = useRef(null);

  const resetHideTimer = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    if (videoRef.current && !videoRef.current.paused) {
      hideTimer.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    resetHideTimer();
  };

  const handleTouch = (e) => {
    if (e && e.cancelable) e.preventDefault();
    if (e) e.stopPropagation();
    togglePlay();
    if (!showControls) {
      setShowControls(true);
    }
    resetHideTimer();
  };

  const togglePlay = (e) => {
    if (e) e.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPaused(false);
        resetHideTimer();
      } else {
        videoRef.current.pause();
        setIsPaused(true);
        setShowControls(true);
      }
      videoRef.current.focus();
    }
  };

  useEffect(() => {
    resetHideTimer();
    return () => { if (hideTimer.current) clearTimeout(hideTimer.current); };
  }, [isPaused]);

  return (
<div
  onClick={handleTouch}
  onTouchEnd={handleTouch}   
  onMouseMove={() => { setShowControls(true); resetHideTimer(); }}
  style={{ position: "fixed", inset: 0, background: "black", zIndex: 9999, cursor: showControls ? "pointer" : "none" }}
>
      {showControls && (
        <button 
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          onTouchEnd={(e) => { e.stopPropagation(); onClose(); }}
          style={{ position: "absolute", top: 20, left: 20, padding: "10px 20px", background: "rgba(0,0,0,0.5)", color: "white", border: "1px solid white", borderRadius: "5px", cursor: "pointer", zIndex: 1000 }}
        >
          ← Back
        </button>
      )}
      
        <video
          ref={videoRef}
          src={movie.preview}
          controls
          autoPlay
          playsInline
          tabIndex='0'
          style={{ width: "100%", height: "100%", pointerEvents: "auto", zIndex: 1 }}
          onTouchEnd={(e) => {
            if (!e) return;
            // Only toggle when the touch target is the video element itself (not native controls)
            if (e.target === e.currentTarget) {
              e.stopPropagation();
              togglePlay(e);
            } else {
              // let native controls handle the event but prevent parent from toggling
              e.stopPropagation();
            }
          }}
          onPlay={() => { setIsPaused(false); resetHideTimer(); }}
          onPause={() => { setIsPaused(true); setShowControls(true); }}
        />
      
      {showControls && (
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", display: "flex", gap: "40px", zIndex: 100 }}>
          <button onClick={(e) => { e.stopPropagation(); if(videoRef.current) videoRef.current.currentTime -= 10; resetHideTimer(); }} onTouchEnd={isMobile ? (e) => { e.stopPropagation(); if (videoRef.current) videoRef.current.currentTime -= 10; resetHideTimer(); } : undefined} style={{ ...circleBtn, width: "60px", height: "60px", background: "rgba(0,0,0,0.6)" }}><RotateCcw size={28} /></button>
          <button onClick={togglePlay} style={{ ...circleBtn, width: "80px", height: "80px", background: "rgba(0,0,0,0.6)" }}>{isPaused ? <Play size={36} /> : <Pause size={36} />}</button>
          <button onClick={(e) => { e.stopPropagation(); if(videoRef.current) videoRef.current.currentTime += 10; resetHideTimer(); }} onTouchEnd={isMobile ? (e) => { e.stopPropagation(); if (videoRef.current) videoRef.current.currentTime += 10; resetHideTimer(); } : undefined} style={{ ...circleBtn, width: "60px", height: "60px", background: "rgba(0,0,0,0.6)" }}><RotateCw size={28} /></button>
        </div>
      )}
    </div>
  );
}