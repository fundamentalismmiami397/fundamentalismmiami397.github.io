/* PUBLICATIONS. To add a paper, copy a { ... }, block and change the text.
   Any order works: the site sorts newest first and builds the BibTeX for you.

   kind     conference, journal, preprint or thesis
   date     "2026-10" or "2026"
   topics   pieces that share a topic are joined in Figure 1 on the home page
   short    the brief label used in Figure 1
   links    any names you like; files are found from the top folder: "files/paper.pdf" */

const publications = [
  {
    title: "AutoTuneNet: Online Hyperparameter Adaptation",
    short: "AutoTuneNet",
    authors: "Mitish Raina",
    venue: "2026 International Conference on Computational Intelligence Systems and Devices (ICCISD), IEEE",
    kind: "conference",
    date: "2026-07",
    topics: ["Training dynamics", "Evals and benchmarks"],
    summary: "What if neural networks could learn to tune themselves as they train, rather than relying on carefully hand-picked hyperparameters or expensive training restarts? This question led me to explore online hyperparameter optimization and build AutoTuneNet, a lightweight, safety-constrained system that integrates Bayesian optimization directly into the training loop. Using Gaussian Process surrogates and uncertainty-aware acquisition, AutoTuneNet adapts optimizer hyperparameters in response to evolving validation performance. Across MNIST and CIFAR-10 experiments, it demonstrated faster convergence and improved stability, particularly when training began with suboptimal hyperparameter choices.",
    text: "Training a neural network depends on settings such as the learning rate, which are usually fixed before training starts. AutoTuneNet adjusts them while the network is still training.",
    points: [
      "Authored & formulated online hyperparameter optimization as a Bayesian sequential learning problem, modeling validation performance as a stochastic function of hyperparameters updated iteratively during training and achieving almost 30% faster convergence.",
      "Orchestrated a Gaussian Process–based surrogate model with uncertainty-aware acquisition functions, reducing hyperparameter search overhead by 25–35% compared to conventional offline tuning methods.",
      "Benchmarked model performance across multiple baselines (grid search, random search) and other HPO frameworks including PBT, optuna under controlled conditions focusing on convergence speed, efficiency, and robustness. Evaluated on MNIST & CIFAR-10 and reducing almost 30% wall clock time.",
      "Conducted 50+ controlled experimental runs across multiple hyperparameter configurations, demonstrating consistently lower convergence variance and improved optimization stability.",
    ],
    abstract: "Learning rate, momentum, and weight decay are examples of hyperparameter choices that have a major impact on the stability and efficacy of neural network training. Under the assumption of a stationary objective, existing hyperparameter optimization techniques usually function offline, choosing hyperparameters across separate training runs. Training time adaptation is necessary because training dynamics are nonstationary in practice, and restarting lengthy jobs is frequently expensive or impractical. We introduce AutoTuneNet, a lightweight and safe online hyperparameter adaptation system for neural network training. Without requiring training restarts, AutoTuneNet incorporates a define-by-run tuning loop directly into the training process and modifies optimizer hyperparameters based on observed validation metrics. The system has explicit mechanisms to maintain stability under non-stationary training dynamics. We assess AutoTuneNet using controlled stress tests and standard image classification benchmarks. According to our findings, AutoTuneNet performs similarly to popular learning rate schedulers under typical circumstances, but it exhibits better robustness and recoverability when initialized with poor hyperparameter selections. These results suggest that in situations where training stability is crucial, safety-constrained online hyperparameter adaptation is a workable and trustworthy substitute.",
    links: {
      "Paper": "https://doi.org/10.1109/iccisd69924.2026.11731901",
      "GitHub": "https://github.com/mitishraina/AutoTuneNet",
      "Documentation": "https://mitishraina.github.io/AutoTuneNet/",
      "PyPI": "https://pypi.org/project/autotunenet/",
    },
  },
];
