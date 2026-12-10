import { useState, useRef, useEffect } from "react";
import "./App.css";
import videoPortada from "../public/video_1.mp4";
import videoMensaje from "../public/video_2.mp4";
import videoInfo from "../public/video_3.mp4";
import audioFondo from "../public/sirenita.mp3";

function App() {
  const [musicaIniciada, setMusicaIniciada] = useState(false);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [tiempoRestante, setTiempoRestante] = useState({ dias: 0, horas: 0 });
  const audioRef = useRef(null);

  // Fecha del evento: Sábado 3 de enero de 2027 a las 3:00 PM (15:00)
  useEffect(() => {
    const fechaEvento = new Date("2027-01-03T15:00:00").getTime();

    const actualizarContador = () => {
      const ahora = new Date().getTime();
      const diferencia = fechaEvento - ahora;

      if (diferencia > 0) {
        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor(
          (diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        setTiempoRestante({ dias, horas });
      } else {
        setTiempoRestante({ dias: 0, horas: 0 });
      }
    };

    actualizarContador();
    const intervalo = setInterval(actualizarContador, 60000); // Actualiza cada minuto
    return () => clearInterval(intervalo);
  }, []);

  // Activar música al entrar
  const iniciarExperiencia = () => {
    if (audioRef.current) {
      audioRef.current.play();
      setReproduciendo(true);
    }
    setMusicaIniciada(true);
  };

  // Pausar / reanudar música
  const toggleMusica = () => {
    if (reproduciendo) {
      audioRef.current.pause();
      setReproduciendo(false);
    } else {
      audioRef.current.play();
      setReproduciendo(true);
    }
  };

  // Enlaces de Ubicación y Confirmación
  const urlMaps =
    "https://www.google.com/maps/search/?api=1&query=Mariano's+garden+Calle+Camino+al+Panteon+8+B+Cacalomacan+Toluca+Mexico";
  const numeroWhatsApp = "5217220000000"; // <-- Cambia por el número real (con 521)
  const mensajeWhatsApp = encodeURIComponent(
    "¡Hola! Confirmo mi asistencia al Baby Shower de Hannah Sofía el 3 de enero 👑✨",
  );
  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensajeWhatsApp}`;

  return (
    <>
      {/* AVISO PARA PANTALLAS DE ESCRITORIO */}
      <div className="solo-movil-aviso">
        <div className="aviso-box">
          <h2>👑 Baby Shower Hannah Sofía 👑</h2>
          <p>
            Esta invitación interactiva está diseñada exclusivamente para
            dispositivos móviles.
          </p>
          <span>Por favor, ábrela desde tu celular 📱✨</span>
        </div>
      </div>

      {/* CONTENEDOR PRINCIPAL MÓVIL */}
      <main className="app-container">
        <audio ref={audioRef} src={audioFondo} loop />

        {/* OVERLAY DE BIENVENIDA (Desbloquea el audio en móviles) */}
        {!musicaIniciada && (
          <div className="overlay-bienvenida">
            <div className="bienvenida-box">
              <span className="corona-icono">👑</span>
              <h2>Hannah Sofía</h2>
              <p>Baby Shower</p>
              <button onClick={iniciarExperiencia} className="btn-entrar">
                ABRIR INVITACIÓN
              </button>
            </div>
          </div>
        )}

        {/* BOTÓN FLOTANTE DE MÚSICA */}
        {musicaIniciada && (
          <button
            onClick={toggleMusica}
            className="btn-musica-flotante"
            aria-label="Controlar música"
          >
            {reproduciendo ? "🔊" : "🔇"}
          </button>
        )}

        {/* =========================================
            SECCIÓN 1: PORTADA + CONTADOR + FLECHAS
           ========================================= */}
        <section className="seccion-pantalla">
          <video autoPlay loop muted playsInline className="video-background">
            <source src={videoPortada} type="video/mp4" />
          </video>

          <div className="overlay-contenido-inferior">
            <div className="contador-caja">
              <p className="contador-titulo">Faltan</p>
              <div className="contador-valores">
                <div className="contador-bloque">
                  <span className="numero">{tiempoRestante.dias}</span>
                  <span className="etiqueta">Días</span>
                </div>
                {/* <span className="separador">:</span>
                <div className="contador-bloque">
                  <span className="numero">{tiempoRestante.horas}</span>
                  <span className="etiqueta">Horas</span>
                </div> */}
              </div>
            </div>

            <div className="scroll-arrows">
              <span>⬇</span>
              <span>⬇</span>
              <span>⬇</span>
              <span>⬇</span>
              <span>⬇</span>
            </div>
          </div>
        </section>

        {/* =========================================
            SECCIÓN 2: MENSAJE + FLECHAS
           ========================================= */}
        <section className="seccion-pantalla">
          <video autoPlay loop muted playsInline className="video-background">
            <source src={videoMensaje} type="video/mp4" />
          </video>

          <div className="overlay-contenido-inferior">
            <div className="scroll-arrows">
              <span>⬇</span>
              <span>⬇</span>
              <span>⬇</span>
              <span>⬇</span>
              <span>⬇</span>
            </div>
          </div>
        </section>

        {/* =========================================
            SECCIÓN 3: INFORMACIÓN + BOTONES ACCIÓN
           ========================================= */}
        <section className="seccion-pantalla">
          <video autoPlay loop muted playsInline className="video-background">
            <source src={videoInfo} type="video/mp4" />
          </video>

          {/* Botones interactivos discretos sobre los textos del video 3 */}
          <div className="overlay-acciones-info">
            <a
              href={urlMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accion btn-ubicacion"
            ></a>

            {/*    <a
              href={urlWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accion btn-confirmar"
            >
              💬 Confirmar Asistencia
            </a> */}
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
