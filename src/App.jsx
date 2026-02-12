import { useState } from "react";
import { motion as Motion } from "framer-motion";
import Confetti from "react-confetti";
import MusicPlayer from "./components/MusicPlayer";
import PhotoGallery from "./components/PhotoGallery";
import valentineSong from "./assets/valentine-song.mp3";

export default function App() {
  const [step, setStep] = useState(1);
  const [accepted, setAccepted] = useState(false);
  const [rejected, setRejected] = useState(false);

  // Música: pon tu archivo mp3 en src/assets y cambia el nombre aquí
  const musicSrc = valentineSong;

  return (
    <>
      {/* MusicPlayer persiste en todas las vistas */}
      <div className="fixed top-4 right-4 z-50">
        <MusicPlayer src={musicSrc} autoPlay={true} />
      </div>

      {accepted ? (
      <div className="h-screen w-screen flex flex-col items-center justify-start pt-12 md:pt-20 pb-12 bg-gradient-to-br from-purple-900 via-pink-700 to-rose-600 text-white relative overflow-auto">
        <Confetti 
          width={typeof window !== 'undefined' ? window.innerWidth : 300}
          height={typeof window !== 'undefined' ? window.innerHeight : 200}
          recycle={true}
          numberOfPieces={200}
        />
        <Motion.h1
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-6 text-center drop-shadow-lg px-4"
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          Sabía que dirías que sí 💖
        </Motion.h1>
        <p className="text-lg md:text-2xl lg:text-3xl xl:text-4xl text-center mb-8 md:mb-10 px-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}>
          Gracias por hacer mi vida más hermosa y llenarla de amor 💕✨
        </p>
        <PhotoGallery />
      </div>
      ) : rejected ? (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900 text-white relative overflow-hidden">
          <Motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="backdrop-blur-lg bg-white/10 p-6 sm:p-8 md:p-12 lg:p-16 rounded-3xl shadow-2xl flex flex-col items-center max-w-2xl md:max-w-3xl lg:max-w-5xl w-full border-2 border-white/20"
        >
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-center" style={{ fontFamily: "'Great Vibes', cursive" }}>¿Segura? 😢</h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 text-center max-w-md md:max-w-xl lg:max-w-2xl leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}>
            No te preocupes, igual te quiero mucho. Pero si cambias de opinión, ¡aquí estaré con confeti y todo mi amor! 💌
          </p>
          <Motion.button
            whileHover={{ scale: 1.1 }}
            onClick={() => setRejected(false)}
            className="px-8 py-3 sm:px-10 sm:py-4 md:px-12 md:py-5 lg:px-16 lg:py-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-bold text-base sm:text-lg md:text-xl lg:text-2xl shadow-xl hover:shadow-2xl transition"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Volver a intentarlo 💖
          </Motion.button>
        </Motion.div>
      </div>
      ) : (
    <div className="h-screen w-screen bg-gradient-to-br from-purple-900 via-pink-700 to-rose-600 flex items-center justify-center text-white text-center px-4 sm:px-6 overflow-hidden">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center px-4">{step === 1 && (
          <Motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex flex-col items-center"
          >
            <Motion.div
              className="relative cursor-pointer"
              onClick={() => setStep(2)}
              whileTap={{ scale: 0.95 }}
              style={{ perspective: "1000px" }}
            >
              <Motion.div 
                className="relative w-72 h-48 sm:w-80 sm:h-56 md:w-96 md:h-64 lg:w-[450px] lg:h-80 xl:w-[500px] xl:h-[350px]"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ 
                  rotateY: [0, 180, 180, 0, 0],
                }}
                transition={{ 
                  duration: 6,
                  times: [0, 0.3, 0.7, 1],
                  repeat: Infinity,
                  repeatDelay: 1
                }}
              >
                {/* Frente del sobre */}
                <div 
                  className="absolute inset-0 rounded-2xl shadow-2xl"
                  style={{ 
                    backfaceVisibility: "hidden",
                    transformStyle: "preserve-3d"
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300 rounded-2xl" />
                  
                  <div className="absolute top-1/2 left-8 right-8 h-px bg-rose-300/40" />
                  <div className="absolute top-1/2 mt-4 left-8 right-8 h-px bg-rose-300/40" />
                  
                  <div
                    className="absolute top-0 left-0 right-0 origin-top rounded-t-2xl"
                    style={{
                      height: '52%',
                      background: 'linear-gradient(135deg, #fce7f3 0%, #fecdd3 50%, #fda4af 100%)',
                      clipPath: 'polygon(0 0, 50% 75%, 100% 0)',
                      boxShadow: '0 4px 20px rgba(244, 63, 94, 0.3)',
                    }}
                  />
                  
                  <Motion.div
                    className="absolute top-3 right-6 w-12 h-12 bg-rose-400 rounded-full flex items-center justify-center text-2xl shadow-lg"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5, duration: 0.6, type: "spring" }}
                  >
                    💕
                  </Motion.div>
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <Motion.div
                      className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-2"
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 1
                      }}
                    >
                      💌
                    </Motion.div>
                    <p className="text-pink-700 font-bold text-sm sm:text-base md:text-lg lg:text-xl mt-2">
                      Gabriela de Morán
                    </p>
                  </div>
                </div>

                {/* Reverso del sobre - carta */}
                <div 
                  className="absolute inset-0 bg-white rounded-2xl shadow-2xl flex flex-col items-center justify-center p-8"
                  style={{ 
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    transformStyle: "preserve-3d"
                  }}
                >
                  <Motion.span 
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-4"
                    animate={{ 
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    💖
                  </Motion.span>
                  <p className="text-pink-700 font-bold text-center text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed px-4">
                    Hay algo que<br />quiero preguntarte...
                  </p>
                </div>
                
                <Motion.div
                  className="absolute -top-2 -left-2 w-6 h-6 bg-yellow-200 rounded-full opacity-60 blur-sm"
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ backfaceVisibility: "hidden" }}
                />
                <Motion.div
                  className="absolute -bottom-3 -right-3 w-8 h-8 bg-pink-300 rounded-full opacity-50 blur-md"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  style={{ backfaceVisibility: "hidden" }}
                />
              </Motion.div>
              
              <Motion.p 
                className="text-white text-center mt-6 sm:mt-8 text-base sm:text-lg md:text-xl lg:text-2xl font-medium drop-shadow-lg"
                animate={{
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✨ Haz clic para continuar ✨
              </Motion.p>
            </Motion.div>
          </Motion.div>
        )}

        {step === 2 && (
          <Motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="backdrop-blur-lg bg-white/10 p-6 sm:p-8 md:p-12 lg:p-16 rounded-3xl shadow-2xl flex flex-col items-center max-w-xl md:max-w-2xl lg:max-w-4xl w-full border-2 border-white/20"
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl mb-8 drop-shadow-lg tracking-wide" style={{ fontFamily: "'Great Vibes', cursive" }}>
              Desde que llegaste a mi vida...
            </h2>
            <p className="mb-8 text-sm sm:text-base md:text-xl lg:text-2xl max-w-md md:max-w-xl lg:max-w-3xl leading-relaxed text-center" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}>
              has completado esa parte que me hacía falta, eres la persona con la que quiero pasar toda mi vida, te amo mucho 💕
            </p>
            <div className="flex gap-3 mb-6 text-2xl md:text-3xl">
              💜 💖 🌸 ✨ 🎵
            </div>
            <p className="text-xs sm:text-sm md:text-base mb-6 opacity-80 italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              "You are the cause of my euphoria" 💜
            </p>
            <button
              onClick={() => setStep(3)}
              className="px-6 py-3 md:px-8 md:py-4 lg:px-10 lg:py-5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-semibold text-sm sm:text-base md:text-lg lg:text-xl hover:scale-105 hover:shadow-2xl transition shadow-xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Sigue leyendo 💕
            </button>
          </Motion.div>
        )}

        {step === 3 && (
            <Motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="backdrop-blur-lg bg-white/10 p-6 sm:p-8 md:p-12 lg:p-16 rounded-3xl shadow-2xl flex flex-col items-center max-w-2xl md:max-w-3xl lg:max-w-5xl w-full border-2 border-white/20"
            >
              <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl mb-6 sm:mb-8 drop-shadow-lg" style={{ fontFamily: "'Great Vibes', cursive" }}>
                ¿Quieres ser mi Valentine? 💖
              </h2>
              <div className="flex gap-4 sm:gap-6 md:gap-8 lg:gap-10 justify-center mb-6">
                <button
                  onClick={() => setAccepted(true)}
                  className="px-8 py-3 sm:px-10 sm:py-4 md:px-12 md:py-5 lg:px-16 lg:py-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-bold text-base sm:text-lg md:text-xl lg:text-2xl hover:scale-110 transition shadow-xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Sí 💕
                </button>
                <button
                  onClick={() => setRejected(true)}
                  className="px-8 py-3 sm:px-10 sm:py-4 md:px-12 md:py-5 lg:px-16 lg:py-6 bg-gray-300 text-gray-700 rounded-2xl font-bold text-base sm:text-lg md:text-xl lg:text-2xl opacity-80 hover:scale-105 transition shadow-xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  No 😅
                </button>
              </div>
            </Motion.div>
        )}
      </div>
    </div>
      )}
    </>
  );
}
