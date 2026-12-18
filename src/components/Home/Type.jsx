import Typewriter from "typewriter-effect";
import { useTranslation } from "../../i18n/useTranslation";

function Type() {
  const { locale, copy } = useTranslation();

  return (
    <>
      <span className="visually-hidden">{copy.home.specialtiesLabel}</span>
      <span className="typewriter-static" aria-hidden="true">
        {copy.home.roles[0]}
      </span>
      <span className="typewriter-animated" aria-hidden="true">
        <Typewriter
          key={locale}
          options={{
            strings: copy.home.roles,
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
