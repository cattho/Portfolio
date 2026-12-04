import Typewriter from "typewriter-effect";

function Type() {
  return (
    <>
      <span className="visually-hidden">
        Especialidades: Desarrollador Web Frontend, React, Next.js y Node.js.
      </span>
      <span className="typewriter-static" aria-hidden="true">
        Desarrollador Web Frontend
      </span>
      <span className="typewriter-animated" aria-hidden="true">
        <Typewriter
          options={{
            strings: [
              "Desarrollador Web Frontend",
              "Especialista en React y Next.js",
              "Desarrollador Full Stack con Node.js",
            ],
            autoStart: true,
            loop: true,
            delay: 60,
            deleteSpeed: 35,
            pauseFor: 1400,
          }}
        />
      </span>
    </>
  );
}

export default Type;
