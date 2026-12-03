/** Bus sencillo para que solo un audio suene a la vez: cada tarjeta de
    audio y el estudio anuncian cuando empiezan a sonar, y los demás se
    pausan. Así no hay dos audios sonando a la vez ni elementos de audio
    peleándose por el altavoz. */

const PLAY_STARTED_EVENT = "nousaudio:play-started";

/** Anuncia que el audio con este id empezó a sonar. */
export function announcePlayStarted(id: string): void {
  window.dispatchEvent(
    new CustomEvent<string>(PLAY_STARTED_EVENT, { detail: id }),
  );
}

/** Suscribe un callback que recibe el id del audio que empezó a sonar.
    Devuelve la función para desuscribirse. */
export function onPlayStarted(cb: (id: string) => void): () => void {
  const handler = (e: Event) => {
    cb((e as CustomEvent<string>).detail);
  };
  window.addEventListener(PLAY_STARTED_EVENT, handler);
  return () => window.removeEventListener(PLAY_STARTED_EVENT, handler);
}
