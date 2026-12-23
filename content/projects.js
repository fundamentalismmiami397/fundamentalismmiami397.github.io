/* PROJECTS. To add one, copy a { ... }, block and change the text.
   For a full write-up, copy projects/example-project.html and point url at the copy.
   Without a url the title is plain text.
   text is the one-line summary, points are the bullets. summary is what the
   home page shows. */

const projects = [
  {
    title: "Where Agent Memory Breaks",
    short: "Agent memory",
    url: "https://mitishraina.github.io/memorybench/",
    date: "2026-12",
    text: "A hand-checked study of why Supermemory, a memory system for AI agents, gets questions wrong on the LongMemEval benchmark.",
    summary: "A small study on why Supermemory, a memory system for AI agents, gets questions wrong on the LongMemEval benchmark, tracing every failure by hand across 13 questions and 78 graded answers. None came from the model misreading good evidence: every failure traced back to retrieval, the benchmark or the judge. Along the way, reported two new errors in the dataset and extended the MemoryBench harness so runs can be repeated cheaply.",
    points: [
      "Traced every failure by hand across 13 questions and 78 graded answers, from two models with three seeds each.",
      "Found that no failure came from the model misreading good evidence. All of them came from retrieval, the benchmark or the judge.",
      "Reported two new errors in the LongMemEval dataset, and showed that correcting one wrong ground-truth answer turned every answer to that question from wrong to right.",
      "Extended the MemoryBench harness to reuse ingested chat history and fix question sets, seeds and temperature, so runs can be repeated cheaply.",
    ],
    topics: ["AI agents", "Evals and benchmarks", "LLMs"],
    links: { "Study": "https://mitishraina.github.io/memorybench/", "GitHub": "https://github.com/mitishraina/memorybench" },
  },
  {
    title: "BackPropLab",
    short: "BackPropLab",
    date: "2026-03",
    text: "Machine learning rebuilt from first principles: the core algorithms, implemented one by one to understand the maths, the gradients and why each one works. Many come in two versions, one with libraries and one without.",
    summary: "Rebuilt the core algorithms of machine learning from first principles to understand the maths, the gradients and why each one works. It spans classical ML, from linear regression to XGBoost, neural networks from a single perceptron to LSTMs, word embeddings, and a full encoder-decoder transformer. Many come in two versions, one with libraries and one without.",
    points: [
      "Classical ML: linear and logistic regression, KNN, SVM, decision trees, random forests, AdaBoost, gradient boosting, XGBoost, k-means and PCA.",
      "Deep learning: a perceptron and an MLP with hand-written backpropagation, then CNNs, RNNs, LSTMs and GRUs, with activation functions and optimizers from gradient descent to AdamW.",
      "NLP: a tokenizer, bag of words, TF-IDF, CBOW, skip-gram and GloVe embeddings.",
      "Transformers: Bahdanau, scaled dot-product and multi-head attention, positional encoding, layer normalization and causal masking, assembled into a full encoder-decoder.",
      "Written notes sit beside the code and explain the theory and history behind the main ideas.",
    ],
    topics: ["LLMs", "Transformers", "Training dynamics"],
    links: { "GitHub": "https://github.com/mitishraina/BackPropLab" },
  },
  {
    title: "Vak",
    short: "Vak",
    date: "2026-02",
    summary: "Fine-tuned SmolLM-135M into a lightweight code model, using QLoRA and 4-bit quantization to train on a single RTX 3070 with 8GB of memory. Built a modular, config-driven pipeline around a dataset of about 25K Python samples, training less than 10% of the model's weights while keeping experiments reproducible.",
    points: [
      "Fine-tuned the SmolLM-135M causal language model using QLoRA and Hugging Face PEFT on an RTX 3070 (8GB VRAM), enabling 4-bit NF4 quantization and parameter-efficient adaptation with <10% trainable weights while maintaining stable single-GPU training.",
      "Applied instruction tuning with QLoRA and designed few-shot prompt strategies to improve generalization in a modular training pipeline using the Hugging Face Flytech 25K dataset (~25K samples), ensuring reproducibility and configurable hyperparameters.",
    ],
    topics: ["LLMs", "Transformers"],
    links: { "GitHub": "https://github.com/mitishraina/Vak" },
  },
  {
    title: "ATLAS",
    short: "ATLAS",
    date: "2026-01",
    text: "A web application firewall that learns what normal traffic looks like and flags what does not fit, instead of relying on fixed rules. Built with PyTorch, FastAPI and Polars.",
    summary: "Built a WAF pipeline that learns what normal traffic looks like and flags what doesn't fit, instead of relying on fixed rules. Trained a Transformer autoencoder and a custom HTTP tokenizer that reached a 97% detection rate on 150k+ real OWASP attack logs at about 1.2% false positives. Implemented token-level anomaly attribution and zone-level explainability for precise analysis of flagged HTTP requests. And served 700+ requests per second on CPU in local benchmarks.",
    points: [
      "Developed an anomaly-driven WAF pipeline using a Transformer autoencoder, processing raw Apache/Nginx traffic in real time.",
      "Constructed a semantic HTTP tokenizer in PyTorch with structural markers and aggressive normalization, reducing spurious input variance and lowering false positives by around 20-25% compared to naive tokenization approaches.",
      "Deployed an end-to-end ML pipeline with FastAPI, evaluated on 50k+ benign requests and 150k+ real OWASP ModSecurity attack logs, achieving a 97% detection rate (TPR) with approx. 1.2% false positive rate at the P99 threshold.",
      "Implemented token-level anomaly attribution and zone-level explainability for precise analysis of flagged HTTP requests.",
      "Conducted comparative evaluations against signature-based detection approaches, demonstrating improved attack detection coverage across multiple OWASP attack categories.",
      "Engineered a non-blocking FastAPI inference service with calibrated anomaly scoring, sustaining 700+ requests/sec on CPU with 60-120 ms P95 latency in local benchmarks.",
    ],
    topics: ["Transformers"],
    links: { "GitHub": "https://github.com/mitishraina/ATLAS" },
  },
];
