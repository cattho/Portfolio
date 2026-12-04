import { useCallback, useEffect, useMemo, useState } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { useTheme } from "../contexts/ThemeContext";

function Particle() {
  const { theme } = useTheme();
  const [reduceMotion, setReduceMotion] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReduceMotion(mediaQuery.matches);

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => {
      mediaQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: {
        enable: false,
      },
      background: {
        color: {
          value: "transparent",
        },
      },
      particles: {
        number: {
          value: 160,
          density: {
            enable: true,
            value_area: 1500,
          },
        },
        color: {
          value: theme === "dark" ? "#f5f5f7" : "#52525b",
        },
        shape: {
          type: "circle",
        },
        links: {
          enable: false,
        },
        move: {
          enable: !reduceMotion,
          direction: "right",
          speed: 0.12,
        },
        size: {
          value: 1.4,
        },
        opacity: {
          value: theme === "dark" ? 0.8 : 0.55,
          anim: {
            enable: !reduceMotion,
            speed: 0.6,
            opacity_min: 0.2,
            sync: false,
          },
        },
      },
      detectRetina: true,
    }),
    [reduceMotion, theme]
  );

  return <Particles id="tsparticles" init={particlesInit} options={options} />;
}

export default Particle;
