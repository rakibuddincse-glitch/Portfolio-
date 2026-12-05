export type Track = 'research' | 'engineering';

/** A row in the results table. `null` means the run never recorded it. */
export interface ResultRow {
  label: string;
  value: string | null;
}

export interface Writeup {
  /** The research question the run was trying to answer. */
  question: string;
  status: 'artifacts-published' | 'metrics-pending';
  setup: string[];
  method: string[];
  results: ResultRow[];
  resultsNote?: string;
  failureAnalysis: string;
  limitations: string[];
  nextSteps: string[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  track: Track;
  /** Public artifacts only. `null` means nothing is published yet. */
  github: string | null;
  demo: string | null;
  /** Label for the primary artifact link, e.g. 'Model card', 'Live app'. */
  demoLabel?: string;
  writeup?: Writeup;
}

export const projects: Project[] = [
  {
    slug: 'vit-pets',
    title: 'Fine-tuned Image Classification Model For Pets',
    description:
      'Fine-tuned a Vision Transformer on the Oxford-IIIT Pets dataset and packaged the run as a model card plus a demo space.',
    image: 'https://media.istockphoto.com/id/480412341/photo/portrait-pomeranian-dog.jpg?s=612x612&w=0&k=20&c=E0rSqNXQF_z6k44g0GiPtXrA9ZzdgBdh-jnYR3PokvI=',
    tags: ['Computer Vision', 'Vision Transformers', 'TensorFlow', 'Gradio'],
    track: 'research',
    github: 'https://huggingface.co/rakib730/vit-base-oxford-iiit-pets',
    demo: 'https://huggingface.co/spaces/rakib730/ImageClassification',
    demoLabel: 'Open demo',
    writeup: {
      question:
        'How far can a pretrained Vision Transformer be pushed on a small, fine-grained image dataset before training from scratch becomes the better option?',
      status: 'artifacts-published',
      setup: [
        'Data: Oxford-IIIT Pets — 37 cat and dog breeds with the standard train/validation split.',
        'Model: ViT-base checkpoint initialised from pretrained weights.',
        'Environment: TensorFlow/Keras training loop, run as a notebook experiment.',
      ],
      method: [
        'Replaced the classification head for 37 classes and fine-tuned the encoder end to end.',
        'Kept the pretrained head as a reference point so any gain could be attributed to fine-tuning rather than to the checkpoint.',
        'Published the checkpoint as a model card and wrapped it in a Gradio space so the behaviour could be queried directly.',
      ],
      results: [
        { label: 'Top-1 accuracy, fine-tuned', value: null },
        { label: 'Top-1 accuracy, frozen encoder', value: null },
        { label: 'Macro F1 across 37 breeds', value: null },
        { label: 'Seed variance over 3 runs', value: null },
      ],
      resultsNote:
        'The run log was not kept in a comparable form, so the table stays empty rather than estimated. These are the measurements this experiment needs before any claim is made about it.',
      failureAnalysis:
        'Fine-grained breeds with similar head shapes are the expected failure mode. Without a frozen-encoder baseline, a high accuracy number would say more about the pretrained checkpoint than about the fine-tuning.',
      limitations: [
        'Single split, single seed — no variance estimate.',
        'No comparison against a CNN of similar parameter count.',
        'No per-breed error breakdown, so gains may be concentrated in the easy classes.',
      ],
      nextSteps: [
        'Log three seeds and report mean with spread.',
        'Add a frozen-encoder linear probe as the honest baseline.',
        'Break error down per breed to see whether the gain is uniform.',
      ],
    },
  },
  {
    slug: 'token-classification',
    title: 'Fine-tuned Token Classification LLM Model',
    description:
      'Fine-tuned a BERT-style encoder for token classification on CoNLL-2003 and documented the training run in a reproducible notebook.',
    image: 'https://images.pexels.com/photos/6153354/pexels-photo-6153354.jpeg',
    tags: ['NLP', 'Transformers', 'PyTorch', 'CoNLL-2003'],
    track: 'research',
    github:
      'https://github.com/MDrakib-uddin/Hugging-face-fintuned/blob/main/Finetuned_Token_classification_(PyTorch).ipynb',
    demo: 'https://colab.research.google.com/drive/1Fhl3q9igahWLWsrqPeuWZwziGlIzuWWm#scrollTo=GPxJg1znDGVr',
    demoLabel: 'Open notebook',
    writeup: {
      question:
        'Where does a fine-tuned encoder lose accuracy on token-level tasks once the text stops looking like the benchmark it was trained on?',
      status: 'metrics-pending',
      setup: [
        'Data: CoNLL-2003, the standard English named-entity recognition benchmark.',
        'Model: BERT-style encoder with a token-classification head.',
        'Environment: PyTorch and Hugging Face training loop in a public notebook.',
      ],
      method: [
        'Fine-tuned the encoder with subword-aligned labels and standard NER evaluation.',
        'Recorded the run end to end in a notebook so the training loop and preprocessing are inspectable.',
        'Separated token-level accuracy from entity-level F1, since the two tell different stories.',
      ],
      results: [
        { label: 'Entity-level F1', value: null },
        { label: 'Token-level accuracy', value: null },
        { label: 'F1 on entity types rare in training', value: null },
        { label: 'Delta against the untuned encoder', value: null },
      ],
      resultsNote:
        'The notebook is the artifact. The comparison rows are left empty because the run did not record them — reporting a single benchmark F1 without its baseline would be misleading.',
      failureAnalysis:
        'Boundary errors at subword edges and confusion between adjacent entity types are the usual failure modes. The current run does not separate them, so it cannot say which one dominates.',
      limitations: [
        'One language and one genre: clean newswire English.',
        'No evaluation on noisy, code-mixed, or social-media text.',
        'No error taxonomy, so the F1 number is not diagnostic.',
      ],
      nextSteps: [
        'Build a small noisy and code-mixed evaluation set and report the accuracy drop.',
        'Add an error taxonomy separating boundary errors from type confusion.',
        'Compare against a smaller distilled encoder to see what accuracy costs.',
      ],
    },
  },
  {
    slug: 'audio-classification',
    title: 'Fine-tuned Audio Classification Model',
    description:
      'Adapted a pretrained audio encoder to a custom sound-event dataset, comparing transfer learning against a from-scratch baseline.',
    image: 'https://images.ctfassets.net/3viuren4us1n/7MmmorOl3fJ8QhDi6jxrpW/14d2844c5d9094377ecbf0290cfb3732/audio_classification.jpg',
    tags: ['PyTorch', 'Librosa', 'Transformers', 'Audio'],
    track: 'research',
    github:
      'https://github.com/MDrakib-uddin/Hugging-face-fintuned/blob/main/Fine_tuning_audio_model.ipynb',
    demo: 'https://huggingface.co/spaces/rakib730/PartyMusicAgent',
    demoLabel: 'Open demo',
    writeup: {
      question:
        'How much does a pretrained audio encoder actually buy on a small, custom sound-event dataset compared with training from scratch?',
      status: 'artifacts-published',
      setup: [
        'Data: a custom set of short sound-event clips with hand-assigned labels.',
        'Model: pretrained audio encoder plus a small classification head.',
        'Environment: PyTorch with Librosa for feature extraction; demo served as a Gradio space.',
      ],
      method: [
        'Fine-tuned the pretrained encoder on the custom clips.',
        'Kept a from-scratch training path as the comparison condition.',
        'Exposed the trained model through a space so a listener can check predictions by ear.',
      ],
      results: [
        { label: 'Accuracy, fine-tuned encoder', value: null },
        { label: 'Accuracy, trained from scratch', value: null },
        { label: 'Macro F1', value: null },
        { label: 'Per-class recall', value: null },
      ],
      resultsNote:
        'Transfer is only interesting relative to a from-scratch control. That comparison was run but not logged as a table, so the cells stay empty instead of being reconstructed from memory.',
      failureAnalysis:
        'The likely failure is a mismatch between the audio the encoder was pretrained on and the recording conditions of the custom clips. Class imbalance compounds it, which is why per-class recall matters more than aggregate accuracy here.',
      limitations: [
        'Small dataset, single split.',
        'No augmentation ablation (time shift, gain, noise).',
        'Recording conditions are not documented per clip.',
      ],
      nextSteps: [
        'Report both baselines under identical splits.',
        'Sweep mel-spectrogram augmentation and report the effect on rare classes.',
        'Document recording conditions so the domain gap can be measured.',
      ],
    },
  },
  {
    slug: 'anomaly-detection',
    title: 'Anomaly Detection in Time Series Data',
    description:
      'LSTM and statistical detectors for IoT sensor streams, with the evaluation focused on how unlabelled anomalies are scored.',
    image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg',
    tags: ['Time Series', 'LSTM', 'Anomaly Detection', 'IoT'],
    track: 'research',
    github: null,
    demo: null,
    writeup: {
      question:
        'How do you evaluate an anomaly detector when the labels themselves are unreliable?',
      status: 'metrics-pending',
      setup: [
        'Data: multivariate IoT sensor streams with sparse, inconsistently labelled anomalies.',
        'Models: an LSTM-based reconstruction detector alongside statistical baselines.',
        'Environment: Python notebook; no public repository yet.',
      ],
      method: [
        'Scored windows by reconstruction error and compared the ranking against statistical baselines.',
        'Treated threshold selection as a decision problem rather than a fixed constant.',
        'Focused the comparison on ranking quality instead of a single thresholded score.',
      ],
      results: [
        { label: 'Precision and recall at the chosen threshold', value: null },
        { label: 'AUC-PR against baselines', value: null },
        { label: 'Detection delay after onset', value: null },
        { label: 'Threshold sensitivity sweep', value: null },
      ],
      resultsNote:
        'No artifacts are published for this project yet, and the evaluation was not written up. The rows are listed so the gap is explicit rather than papered over.',
      failureAnalysis:
        'Reconstruction-based detectors tend to absorb slowly developing anomalies as normal behaviour. Threshold choice can swing precision and recall more than the model choice does, which makes single-point reporting unreliable.',
      limitations: [
        'No public repository or dataset card.',
        'Evaluation protocol not written down, so results are not comparable.',
        'No label-noise analysis despite unreliable annotations.',
      ],
      nextSteps: [
        'Publish the split and scoring protocol before quoting any number.',
        'Report precision–recall curves rather than one threshold.',
        'Quantify how label noise moves the ranking.',
      ],
    },
  },
  {
    slug: 'speech-emotion',
    title: 'Speech Emotion Recognition',
    description:
      'Classifies emotion from speech audio with deep learning, including live microphone input and a visualisation of the prediction.',
    image: 'https://cdn.pixabay.com/photo/2023/01/06/15/42/sound-7701546_1280.jpg',
    tags: ['Audio', 'Deep Learning', 'Librosa', 'Keras'],
    track: 'research',
    github: null,
    demo: null,
    writeup: {
      question:
        'Can a small speech-emotion classifier stay stable when the speaker and the recording conditions change?',
      status: 'metrics-pending',
      setup: [
        'Data: emotional speech clips with speaker identity available.',
        'Model: Keras classifier over Librosa audio features.',
        'Environment: live microphone inference with a visualisation of the predicted class.',
      ],
      method: [
        'Extracted frame-level audio features and trained a small classifier on clip labels.',
        'Added live microphone inference so predictions can be inspected interactively.',
        'Kept the model small enough to run locally rather than on a hosted endpoint.',
      ],
      results: [
        { label: 'Unweighted accuracy', value: null },
        { label: 'Accuracy, speaker-independent split', value: null },
        { label: 'Confusion matrix across emotion classes', value: null },
        { label: 'Gap between random and speaker-independent splits', value: null },
      ],
      resultsNote:
        'Nothing is published for this run yet. The critical row is the gap between a random split and a speaker-independent one — without it, any accuracy figure overstates how the model would behave on a new speaker.',
      failureAnalysis:
        'Random splits leak speaker identity: the model can memorise a voice instead of an emotion. That inflates accuracy and is the first thing an evaluator should check.',
      limitations: [
        'Likely trained and evaluated on a random split.',
        'Small number of speakers and clips.',
        'No cross-corpus test, so generalisation is unmeasured.',
      ],
      nextSteps: [
        'Re-split by speaker and report the accuracy drop.',
        'Add a confusion matrix to see which emotions collapse into each other.',
        'Test on a second corpus to measure domain transfer.',
      ],
    },
  },
  {
    slug: 'house-price',
    title: 'House Price Prediction Using ML',
    description:
      'A Random Forest and XGBoost model on location, area, and room features, shipped behind a web interface on Railway.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKpvCqGI4-FgKWCPAxdF_RW3t7fvfoJksAww&s',
    tags: ['Machine Learning', 'XGBoost', 'Railway', 'FastAPI'],
    track: 'engineering',
    github: 'https://github.com/MDrakib-uddin/House-Price-Prediction/tree/master',
    demo: 'https://price-house.netlify.app/',
    demoLabel: 'Live app',
  },
  {
    slug: 'mlops-car-price',
    title: 'End to End MLOps for Car Price Prediction',
    description:
      'A full pipeline for car price prediction: preprocessing, training, packaging, deployment, and monitoring with MLflow and Docker.',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
    tags: ['MLOps', 'Docker', 'MLflow', 'CI/CD', 'AWS'],
    track: 'engineering',
    github: 'https://github.com/MDrakib-uddin/MLOPS-project1',
    demo: 'https://github.com/MDrakib-uddin/MLOPS-project1',
    demoLabel: 'Read the pipeline',
  },
  {
    slug: 'face-mask',
    title: 'AI-powered Face Mask Detector',
    description:
      'A real-time detection service: OpenCV handles the video stream while a CNN classifies mask usage frame by frame.',
    image: 'https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg',
    tags: ['Computer Vision', 'OpenCV', 'TensorFlow', 'Streaming'],
    track: 'engineering',
    github: null,
    demo: null,
  },
];

export const researchProjects = projects.filter((project) => project.track === 'research');
export const engineeringProjects = projects.filter((project) => project.track === 'engineering');

export const findProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
