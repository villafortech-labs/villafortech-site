import type { Locale } from '../i18n';

interface ProjectIllustration {
  file: string;
  // Some link cards place the external-link icon over the center of the image.
  insetForLinkIcon?: boolean;
  source?: string;
  en: { alt: string; caption?: string; sourceLabel?: string };
  es: { alt: string; caption?: string; sourceLabel?: string };
}

const illustrations: Record<string, ProjectIllustration> = {
  collection: {
    file: 'selected-work',
    en: {
      alt: 'Selected work in AI, data and software. Three illustrated covers for EIV, Kubernetes MLOps and Fair-ML.',
    },
    es: {
      alt: 'Proyectos de IA, datos y software. Tres portadas ilustradas de EIV, MLOps en Kubernetes y Fair-ML.',
    },
  },
  eiv: {
    file: 'eiv-permissions',
    insetForLinkIcon: true,
    source:
      'https://github.com/VillaforTech/eiv/blob/7516fd5c6ba9f6b9c0e01cddd91ac35a4cf909dd/examples/permission-case.json',
    en: {
      alt: 'EIV agent permissions. A single message branches into three decisions, two approvals and one denial.',
      caption:
        'Two readings permit the message to Alex. Under the other, only Bea may receive it.',
      sourceLabel: 'View the test case',
    },
    es: {
      alt: 'Permisos de agentes en EIV. Un mensaje se ramifica en tres decisiones, dos a favor y una en contra.',
      caption:
        'Dos interpretaciones permiten enviar el informe a Alex. Según la otra, solo Bea puede recibirlo.',
      sourceLabel: 'Ver el caso de prueba',
    },
  },
  'kubernetes-mlops-platform': {
    file: 'mlops-kubernetes',
    insetForLinkIcon: true,
    source:
      'https://github.com/VillaforTech/kubernetes-mlops-platform/blob/5633db30604b8e766ccfc90f57d382f5f1acadd0/docs/validation.md',
    en: {
      alt: 'MLOps on Kubernetes. An orange cube marks the same model version in three layers of the pipeline.',
      caption:
        'One run ID connects the prediction in KServe to the model in MLflow and the training run in Kubeflow.',
      sourceLabel: 'View the validation record',
    },
    es: {
      alt: 'MLOps en Kubernetes. Un cubo naranja identifica la misma versión del modelo en tres capas del pipeline.',
      caption:
        'Un mismo identificador vincula la predicción de KServe con el modelo en MLflow y el entrenamiento en Kubeflow.',
      sourceLabel: 'Ver el registro de validación',
    },
  },
  synthclp: {
    file: 'synthclp-voice',
    insetForLinkIcon: true,
    source:
      'https://github.com/VillaforTech/SYNTHCLP-research/blob/d770a0b8dad427b51f6ef893eaa213dd6e088d3c/notebooks/phrase_to_participant.ipynb',
    en: {
      alt: 'SYNTHCLP voice conversion. Ten cream lines and six orange lines represent the two groups of phrases in a fictional example.',
      caption:
        'In this example, ten phrases lean toward grade\u00a01 and six strongly favor grade\u00a02.',
      sourceLabel: 'Open the notebook',
    },
    es: {
      alt: 'Conversión de voz en SYNTHCLP. Diez líneas de color crema y seis naranjas representan los dos grupos de frases de un ejemplo ficticio.',
      caption:
        'En el ejemplo, diez frases favorecen por poco al grado\u00a01 y seis favorecen con claridad al grado\u00a02.',
      sourceLabel: 'Ver el cuaderno',
    },
  },
  'fairness-aware-candidate-pre-screening': {
    file: 'fair-ml-thresholds',
    source:
      'https://github.com/VillaforTech/Fairness-Aware-Candidate-Pre-Screening/tree/7d81ae068f2a945c4eab405d486b2ab743aafd70/reports/reference/xgb-five-seed-v2',
    en: {
      alt: 'Fair-ML decision thresholds. The rising score curve crosses the human review band at about 0.37 and 0.63.',
      caption:
        'XGBoost scores by percentile on UCI Adult, seed 4. The orange band marks cases for human review.',
      sourceLabel: 'View the data',
    },
    es: {
      alt: 'Umbrales de decisión en Fair-ML. La curva de puntuaciones cruza la franja de revisión humana en torno a 0,37 y 0,63.',
      caption:
        'Puntuaciones de XGBoost por percentil en UCI Adult, con semilla 4. La franja naranja indica qué casos pasan a revisión humana.',
      sourceLabel: 'Ver los datos',
    },
  },
};

export function projectArtwork(slug: string | undefined, locale: Locale) {
  if (!slug || !Object.hasOwn(illustrations, slug)) return;
  const art = illustrations[slug];
  const file = `/images/featured/${art.file}`;
  const base = `${file}-${locale}`;
  return {
    src: `${base}.jpg`,
    small: `${base}-640.jpg`,
    share: art.insetForLinkIcon ? `${file}-link-${locale}.jpg` : `${base}.jpg`,
    source: art.source,
    ...art[locale],
  };
}
