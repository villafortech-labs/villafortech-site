import type { Locale } from '../i18n';

const illustrations = {
  collection: {
    file: 'selected-engineering-work',
    en: 'Three paper prints show a message with two destinations, an iris in a container and a magnified data plot.',
    es: 'Tres láminas muestran un mensaje con dos destinos, un iris en un contenedor y un gráfico bajo una lupa.',
  },
  eiv: {
    file: 'eiv-clarification',
    en: 'An envelope pauses between two possible routes under a question mark.',
    es: 'Un sobre ante dos rutas posibles y un signo de interrogación.',
  },
  'kubernetes-mlops-platform': {
    file: 'kubernetes-iris',
    en: 'An iris blooms in the middle of three connected blue containers, a reference to the Iris dataset.',
    es: 'Un iris florece en el contenedor central de tres contenedores azules conectados, en alusión al conjunto de datos Iris.',
  },
  'fairness-aware-candidate-pre-screening': {
    file: 'fair-ml-threshold',
    en: 'A magnifying glass shows the data points on either side of a classification threshold.',
    es: 'Una lupa muestra los datos a ambos lados de un umbral de clasificación.',
  },
};

export function projectArtwork(slug: string | undefined, locale: Locale) {
  if (!slug || !Object.hasOwn(illustrations, slug)) return;
  const art = illustrations[slug as keyof typeof illustrations];
  const base = `/images/featured/${art.file}`;
  return { src: `${base}.jpg`, small: `${base}-640.jpg`, alt: art[locale] };
}
