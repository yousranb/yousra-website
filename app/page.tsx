"use client";

import { useState } from "react";
import Image from "next/image";

type Lang = "fr" | "en";

type TeachingBlock = {
  year: string;
  items: string[];
};

type EducationItem = {
  title: string;
  subtitle: string;
};

type ExperienceItem = {
  date: string;
  title: string;
  subtitle: string;
};

type ResearchItem = {
  title: string;
  authors: string;
  venue: string;
};

type Content = {
  title: string;
  subtitle: string;
  highlights: string[];
  about: string;
  linkedinLabel: string;
  emailLabel: string;
  educationTitle: string;
  education: EducationItem[];
  skillsTitle: string;
  skills: string[];
  teachingTitle: string;
  teachingBadge: string;
  teachingIntro: string;
  teaching: TeachingBlock[];
  researchTitle: string;
  researchBadge: string;
  research: ResearchItem[];
  awardsTitle: string;
  awards: string[];
  experienceTitle: string;
  experienceIntro: string;
  experience: ExperienceItem[];
  switchLabel: string;
};

export default function YousraAcademicWebpage() {
  const [lang, setLang] = useState<Lang>("fr");

  const content: Record<Lang, Content> = {
    fr: {
      title: "Taifour Yousra Nabila",
      subtitle:
        "Doctorante en informatique — Vision par ordinateur, imagerie médicale, IA & qualité d’image",
      highlights: [
        "🌟 Publications : CVPR, ICASSP, ISBI",
        "🏆 Best Student Paper Award — EUVIP 2025",
        "👩‍🏫 198 h d’enseignement universitaire",
        "🔬 Expertise : CT faible dose, reconstruction, Quality Enhancement (IQE), Image Quality Assessment (IQA), Object Detection, Segmentation, Classification",
        "🤖 IA avancée : Deep Learning, VLMs, foundation models",
      ],
      about:
        "Doctorante en troisième année au laboratoire de Transport et Traitement de l'Information (L2TI), je développe des méthodes avancées en vision par ordinateur, perception visuelle computationnelle et intelligence artificielle pour l’amélioration, la reconstruction et l’évaluation de la qualité des images médicales, avec un accent particulier sur les images CT à faible dose. Mes travaux combinent modélisation physique, apprentissage profond, qualité perceptuelle et validation applicative, dans un environnement de recherche international impliquant des collaborations académiques, hospitalières et industrielles.",
      linkedinLabel: "LinkedIn",
      emailLabel: "Email",
      educationTitle: "Cursus académique",
      education: [
        {
          title: "Doctorat en informatique — Vision par ordinateur",
          subtitle: "Université Sorbonne Paris Nord — Depuis octobre 2023",
        },
        {
          title:
            "Master Ingénierie et Innovation en Images et Réseaux — Parcours : Systèmes Intelligents et Vision par Ordinateur",
          subtitle: "Université Sorbonne Paris Nord — 2022–2023",
        },
        {
          title: "Master Informatique et Réseaux",
          subtitle:
            "École Nationale des Télécommunications et Traitement de l’Information — 2021–2022",
        },
        {
          title:
            "Diplôme d’ingénieur en télécommunications et technologies de l’information",
          subtitle:
            "École Nationale des Télécommunications et Traitement de l’Information — 2016–2021",
        },
      ],
      skillsTitle: "Compétences",
      skills: [
        "🧠 Algorithmique & structures de données",
        "💻 Programmation : C, Python, MATLAB, Java",
        "👁️ Vision par ordinateur & traitement d’images",
        "🏥 Imagerie médicale : CT, MRI, X-ray",
        "✨ Reconstruction & amélioration d’images (enhancement)",
        "🧊 Vision 3D & analyse volumique",
        "🤖 Deep Learning & Machine Learning",
        "🌐 Modèles génératifs, VLMs & foundation models",
        "📊 Évaluation de la qualité d’image",
        "⚙️ PyTorch, TensorFlow, OpenCV",
        "🛠️ ITK-SNAP, 3D Slicer, Astra Toolbox",
        "🗄️ Bases de données : SQL, modélisation relationnelle",
        "📐 Génie logiciel : UML, méthodes agiles (Scrum)",
        "🐧 Outils : Git/GitHub, Linux, Conda",
      ],
      teachingTitle: "Expérience d’enseignement",
      teachingBadge: "198 h au total",
      teachingIntro:
        "Enseignements assurés en programmation, algorithmique et informatique de base, en licence et en cycle ingénieur, avec une expérience régulière en TD/TP.",
      teaching: [
        {
          year: "2025–2026",
          items: [
            "Informatique 1 : éléments d’informatique (Langage C) — Licence 1 Physique",
            "Informatique de base (Langage C) — 1re année du cycle ingénieur (ING1)",
            "MATLAB — 1re année du cycle ingénieur (ING1)",
          ],
        },
        {
          year: "2024–2025",
          items: [
            "Programmation impérative 1 (Langage C) — Licence 1 Math/Info/DL",
            "Informatique 1 : éléments d’informatique (Langage Python) — Licence 1 Physique",
            "Informatique de base (Langage C) — 1re année du cycle ingénieur (ING1)",
          ],
        },
        {
          year: "2023–2024",
          items: [
            "Programmation impérative (Langage C) — Licence 1 Informatique",
            "Algorithmique et structures de données (C) — Licence 2 Informatique",
          ],
        },
      ],
      researchTitle: "Publications sélectionnées",
      researchBadge: "Top venues & high-visibility work",
      research: [
        {
          title:
            "CT-DegradBench: A Physics-Informed Benchmark for CT Degradation Detection and Severity Estimation",
          authors:
            "Taifour Yousra Nabila, Marouane Tliba, Nour Aburaed, Gorkem Durak, Alessandro Bruno, Zuheng Ming, Marie Luong, Aladine Chetouani, Faouzi Alaya Cheikh, Habib Zaidi, Ulas Bagci, Azeddine Beghdadi",
          venue:
            "IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (DEXTER), 2026",
        },
        {
          title:
            "Multi-Expert Distillation for Degradation-Aware Low-Dose CT Enhancement",
          authors:
            "Taifour Yousra Nabila, Marouane Tliba, Azeddine Beghdadi, Aladine Chetouani, Zuheng Ming, Marie Luong, Habib Zaidi",
          venue:
            "IEEE International Conference on Acoustics, Speech and Signal Processing, 2026",
        },
        {
          title:
            "PhysHVS-LDCT: Dose-Controllable Physics-Based Low-Dose CT Synthesis for Benchmarking and Data Augmentation",
          authors:
            "Taifour Yousra Nabila, Marouane Tliba, Nour Aburaed, Azeddine Beghdadi, Aladine Chetouani, Zuheng Ming, Rachid Jennane",
          venue:
            "IEEE International Symposium on Biomedical Imaging, 2026",
        },
        {
          title:
            "FreqFormer: Frequency-Aware Single Image Super-Resolution Network for Biomedical HSI",
          authors:
            "Nour Aburaed, Marouane Tliba, Taifour Yousra Nabila, Aladine Chetouani, Muzammil Behzad, Azeddine Beghdadi, Faouzi Alaya Cheikh, Rachid Jennane",
          venue:
            "IEEE International Symposium on Biomedical Imaging, 2026",
        },
        {
          title:
            "D-PerceptCT: Deep perceptual enhancement for low-dose CT images",
          authors:
            "Taifour Yousra Nabila, Azeddine Beghdadi, Marie Luong, Zuheng Ming, Habib Zaidi, Faouzi Alaya Cheikh",
          venue:
            "13th European Workshop on Visual Information Processing, 2025 — Best Student Paper Award",
        },
        {
          title: "Toward better optimization of low-dose CT enhancement",
          authors:
            "Taifour Yousra Nabila, Azeddine Beghdadi, Marie Luong, Zuheng Ming",
          venue: "Springer, 2026",
        },
        {
          title: "Self-supervised Animal Detection in Indoor Environment",
          authors:
            "Taifour Yousra Nabila, Hina Afridi, Adane Nega Tarekegn, Mohib Ullah, Azeddine Beghdadi, Faouzi Alaya Cheikh",
          venue:
            "IEEE International Conference on Image Processing Theory, Tools and Applications, 2023",
        },
      ],
      awardsTitle: "Prix & distinctions",
      awards: [
        "Best Student Paper Award — EUVIP 2025",
        "IEEE Signal Processing Society Travel Grant — ICASSP 2026",
        "Travel Grant — GDR IASIS (CNRS), 2025",
        "Bourse d’excellence EUR — Université Sorbonne Paris Nord, 2022",
      ],
      experienceTitle: "Expérience de recherche & collaborations",
      experienceIntro:
        "Environnements académiques, hospitaliers et industriels, avec exposition à la recherche appliquée, à l’innovation et aux collaborations internationales.",
      experience: [
        {
          date: "Janv. 2026",
          title:
            "Visiting Researcher — PINLab, Hôpitaux Universitaires de Genève",
          subtitle:
            "Travail sur l’évaluation en imagerie CT/PET, interface d’évaluation de qualité et curation de données pour la simulation de dégradations réalistes.",
        },
        {
          date: "Mai 2025",
          title:
            "Visiting Researcher — PINLab, Hôpitaux Universitaires de Genève",
          subtitle:
            "Immersion hospitalière, acquisition CT à faible dose, optimisation de dose et échanges avec physiciens médicaux et radiologues.",
        },
        {
          date: "Sept. 2024",
          title:
            "Visiting Researcher & participation à EUVIP 2024 — PINLab, Genève",
          subtitle:
            "Présentation d’une démonstration en contexte d’imagerie médicale et échanges scientifiques au sein du laboratoire PINLab.",
        },
        {
          date: "Mai 2024",
          title: "Visiting Researcher — NTNU, Gjøvik (Norvège)",
          subtitle:
            "Travaux sur des méthodes avancées d’évaluation de la qualité des images médicales tomographiques avec le Intelligent Systems and Analytics Lab.",
        },
        {
          date: "Avr. 2023 – Sept. 2023",
          title: "Stagiaire chercheuse IA — VizioSense (France)",
          subtitle:
            "IA collaborative, apprentissage fédéré pour la détection de véhicules et estimation de pose 3D monoculaire en environnements contraints.",
        },
        {
          date: "Déc. 2019",
          title:
            "Stage international IA & technologies 5G — Huawei Research Institute (Chine)",
          subtitle:
            "Formation avancée en intelligence artificielle, Big Data et technologies 5G, avec découverte des processus d’innovation et de R&D industrielle.",
        },
      ],
      switchLabel: "EN",
    },
    en: {
      title: "Taifour Yousra Nabila",
      subtitle:
        "PhD Candidate — Computer Vision, Medical Imaging, AI & Image Quality",
      highlights: [
        "🌟 Publications: CVPR, ICASSP, ISBI",
        "🏆 Best Student Paper Award — EUVIP 2025",
        "🌍 International collaborations: Switzerland, Norway, France, China",
        "👩‍🏫 198 hours of teaching",
        "🔬 Expertise: low-dose CT, reconstruction, enhancement, image quality",
        "🤖 Advanced AI: Deep Learning, VLMs, foundation models",
      ],
      about:
        "Third-year PhD candidate at L2TI. I develop advanced methods in computer vision, computational visual perception, and artificial intelligence for the enhancement, reconstruction, and quality assessment of medical images, with a particular focus on low-dose CT. My work combines physical modeling, deep learning, perceptual quality, and application-driven validation in an international research environment involving academic, hospital, and industrial collaborations.",
      linkedinLabel: "LinkedIn",
      emailLabel: "Email",
      educationTitle: "Academic background",
      education: [
        {
          title: "PhD in Computer Science — Computer Vision",
          subtitle: "Sorbonne Paris Nord University — Since October 2023",
        },
        {
          title:
            "Master’s in Image and Network Engineering & Innovation (M3IR)",
          subtitle: "2022–2023",
        },
        {
          title: "Master’s in Computer Science and Networks",
          subtitle: "2021–2022",
        },
        {
          title:
            "Engineering degree in Telecommunications and Information Technologies",
          subtitle: "2016–2021",
        },
      ],
      skillsTitle: "Skills",
      skills: [
        "🧠 Algorithms & data structures",
        "💻 Programming: C, Python, MATLAB, Java",
        "👁️ Computer vision & image processing",
        "🏥 Medical imaging: CT, MRI, X-ray",
        "✨ Reconstruction & image enhancement",
        "🧊 3D vision & volumetric analysis",
        "🤖 Deep Learning & Machine Learning",
        "🌐 Generative models, VLMs & foundation models",
        "📊 Image quality assessment",
        "⚙️ PyTorch, TensorFlow, OpenCV",
        "🛠️ ITK-SNAP, 3D Slicer, Astra Toolbox",
        "🗄️ Databases: SQL, relational modeling",
        "📐 Software engineering: UML, Agile methods (Scrum)",
        "🐧 Tools: Git/GitHub, Linux, Conda",
      ],
      teachingTitle: "Teaching experience",
      teachingBadge: "198 hours total",
      teachingIntro:
        "Teaching in programming, algorithms, and core computer science across undergraduate and engineering programs, with regular tutorial and lab instruction.",
      teaching: [
        {
          year: "2025–2026",
          items: [
            "Computer science foundations (C programming) — Year 1 Physics",
            "Introductory computing (C programming) — Engineering Year 1",
            "MATLAB — Engineering Year 1",
          ],
        },
        {
          year: "2024–2025",
          items: [
            "Imperative programming 1 (C) — Year 1 Math/CS/DL",
            "Computer science foundations (Python) — Year 1 Physics",
            "Introductory computing (C programming) — Engineering Year 1",
          ],
        },
        {
          year: "2023–2024",
          items: [
            "Imperative programming (C) — Year 1 Computer Science",
            "Algorithms and data structures (C) — Year 2 Computer Science",
          ],
        },
      ],
      researchTitle: "Selected publications",
      researchBadge: "Top venues & high-visibility work",
      research: [
        {
          title:
            "CT-DegradBench: A Physics-Informed Benchmark for CT Degradation Detection and Severity Estimation",
          authors:
            "Taifour Yousra Nabila, Marouane Tliba, Nour Aburaed, Gorkem Durak, Alessandro Bruno, Zuheng Ming, Marie Luong, Aladine Chetouani, Faouzi Alaya Cheikh, Habib Zaidi, Ulas Bagci, Azeddine Beghdadi",
          venue:
            "IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (DEXTER), 2026",
        },
        {
          title:
            "Multi-Expert Distillation for Degradation-Aware Low-Dose CT Enhancement",
          authors:
            "Taifour Yousra Nabila, Marouane Tliba, Azeddine Beghdadi, Aladine Chetouani, Zuheng Ming, Marie Luong, Habib Zaidi",
          venue:
            "IEEE International Conference on Acoustics, Speech and Signal Processing, 2026",
        },
        {
          title:
            "PhysHVS-LDCT: Dose-Controllable Physics-Based Low-Dose CT Synthesis for Benchmarking and Data Augmentation",
          authors:
            "Taifour Yousra Nabila, Marouane Tliba, Nour Aburaed, Azeddine Beghdadi, Aladine Chetouani, Zuheng Ming, Rachid Jennane",
          venue:
            "IEEE International Symposium on Biomedical Imaging, 2026",
        },
        {
          title:
            "FreqFormer: Frequency-Aware Single Image Super-Resolution Network for Biomedical HSI",
          authors:
            "Nour Aburaed, Marouane Tliba, Taifour Yousra Nabila, Aladine Chetouani, Muzammil Behzad, Azeddine Beghdadi, Faouzi Alaya Cheikh, Rachid Jennane",
          venue:
            "IEEE International Symposium on Biomedical Imaging, 2026",
        },
        {
          title:
            "D-PerceptCT: Deep perceptual enhancement for low-dose CT images",
          authors:
            "Taifour Yousra Nabila, Azeddine Beghdadi, Marie Luong, Zuheng Ming, Habib Zaidi, Faouzi Alaya Cheikh",
          venue:
            "13th European Workshop on Visual Information Processing, 2025 — Best Student Paper Award",
        },
        {
          title: "Toward better optimization of low-dose CT enhancement",
          authors:
            "Taifour Yousra Nabila, Azeddine Beghdadi, Marie Luong, Zuheng Ming",
          venue: "Springer, 2026",
        },
        {
          title: "Self-supervised Animal Detection in Indoor Environment",
          authors:
            "Taifour Yousra Nabila, Hina Afridi, Adane Nega Tarekegn, Mohib Ullah, Azeddine Beghdadi, Faouzi Alaya Cheikh",
          venue:
            "IEEE International Conference on Image Processing Theory, Tools and Applications, 2023",
        },
      ],
      awardsTitle: "Awards & honors",
      awards: [
        "Best Student Paper Award — EUVIP 2025",
        "IEEE Signal Processing Society Travel Grant — ICASSP 2026",
        "GDR IASIS Travel Grant — 2025",
        "EUR Excellence Scholarship — Sorbonne Paris Nord University, 2022",
      ],
      experienceTitle: "Research experience & collaborations",
      experienceIntro:
        "Academic, hospital, and industrial environments, with strong exposure to applied research, innovation, and international collaborations.",
      experience: [
        {
          date: "Jan. 2026",
          title: "Visiting Researcher — PINLab, Geneva University Hospitals",
          subtitle:
            "Work on CT/PET evaluation protocols, dedicated quality evaluation interface, and curation of data for realistic degradation simulation.",
        },
        {
          date: "May 2025",
          title: "Visiting Researcher — PINLab, Geneva University Hospitals",
          subtitle:
            "Hospital immersion, low-dose CT acquisition, dose optimization, and scientific exchanges with medical physicists and radiologists.",
        },
        {
          date: "Sept. 2024",
          title: "Visiting Researcher & EUVIP 2024 participation — PINLab, Geneva",
          subtitle:
            "Demonstration presented in a medical imaging context and scientific exchanges within PINLab.",
        },
        {
          date: "May 2024",
          title: "Visiting Researcher — NTNU, Gjøvik (Norway)",
          subtitle:
            "Research on advanced tomographic medical image quality assessment methods with the Intelligent Systems and Analytics Lab.",
        },
        {
          date: "Apr. 2023 – Sept. 2023",
          title: "AI Research Intern — VizioSense (France)",
          subtitle:
            "Collaborative AI, federated learning for vehicle detection, and monocular 3D pose estimation in constrained environments.",
        },
        {
          date: "Dec. 2019",
          title:
            "International internship in AI & 5G technologies — Huawei Research Institute (China)",
          subtitle:
            "Advanced training in artificial intelligence, Big Data, and 5G technologies, with exposure to large-scale industrial R&D processes.",
        },
      ],
      switchLabel: "FR",
    },
  };

  const t = content[lang];

  const highlightStyles = [
    "bg-gradient-to-r from-pink-400 to-pink-200 text-white",
    "bg-gradient-to-r from-cyan-400 to-cyan-200 text-white",
    "bg-gradient-to-r from-violet-400 to-violet-200 text-white",
    "bg-gradient-to-r from-amber-400 to-amber-200 text-white",
    "bg-gradient-to-r from-emerald-400 to-emerald-200 text-white",
    "bg-gradient-to-r from-rose-400 to-orange-200 text-white",
  ];

  const skillStyles = [
    "from-pink-100 to-pink-50 text-pink-700 border-pink-200",
    "from-cyan-100 to-cyan-50 text-cyan-700 border-cyan-200",
    "from-violet-100 to-violet-50 text-violet-700 border-violet-200",
    "from-emerald-100 to-emerald-50 text-emerald-700 border-emerald-200",
    "from-amber-100 to-amber-50 text-amber-700 border-amber-200",
  ];

  const teachingCardStyles = [
    "from-pink-50 to-white border-pink-200",
    "from-cyan-50 to-white border-cyan-200",
    "from-amber-50 to-white border-amber-200",
  ];

  const publicationAccents = [
    "border-l-pink-500",
    "border-l-cyan-500",
    "border-l-violet-500",
    "border-l-emerald-500",
    "border-l-amber-500",
  ];

  const experienceCardStyles = [
    "from-pink-50 to-white border-pink-200",
    "from-cyan-50 to-white border-cyan-200",
    "from-amber-50 to-white border-amber-200",
    "from-violet-50 to-white border-violet-200",
  ];

  const renderAuthors = (authors: string) => {
    const target = "Taifour Yousra Nabila";
    const parts = authors.split(target);

    return parts.map((part, index) => (
      <span key={`${part}-${index}`}>
        {part}
        {index < parts.length - 1 && (
          <strong className="font-bold text-slate-900">{target}</strong>
        )}
      </span>
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-cyan-50 to-yellow-50 text-slate-900">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-pink-300/30 blur-3xl" />
        <div className="absolute top-20 right-0 h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-yellow-300/30 blur-3xl" />
        <div className="absolute bottom-0 right-20 h-64 w-64 rounded-full bg-violet-300/30 blur-3xl" />
      </div>

      <main className="relative mx-auto max-w-7xl px-6 py-8">
        <header className="relative rounded-[2rem] border border-white/60 bg-white/70 p-8 shadow-xl backdrop-blur-xl md:p-10">
          <button
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="absolute right-8 top-8 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white shadow"
          >
            {t.switchLabel}
          </button>

          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="min-w-0">
              <h1 className="text-4xl font-black tracking-tight md:text-6xl">
                <span className="bg-gradient-to-r from-fuchsia-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
                  {t.title}
                </span>
              </h1>

              <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-700">
                {t.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-slate-900 px-4 py-2 font-semibold text-white shadow">
                  Computer Vision
                </span>
                <span className="rounded-full bg-slate-900 px-4 py-2 font-semibold text-white shadow">
                  Medical Imaging
                </span>
                <span className="rounded-full bg-slate-900 px-4 py-2 font-semibold text-white shadow">
                  AI for Healthcare
                </span>
                <span className="rounded-full bg-slate-900 px-4 py-2 font-semibold text-white shadow">
                  Research & R&amp;D
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {t.highlights.map((item, index) => (
                  <span
                    key={item}
                    className={`rounded-full px-4 py-2 text-sm font-medium shadow ${highlightStyles[index % highlightStyles.length]}`}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <p className="mt-6 max-w-5xl text-[1.02rem] leading-8 text-slate-700">
                {t.about}
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-700">
                <a
                  href="mailto:yousra.taifour@edu.univ-paris13.fr"
                  className="rounded-full bg-white px-4 py-2 shadow hover:bg-slate-50"
                >
                  ✉️ {t.emailLabel}
                </a>
                <a
                  href="https://www.linkedin.com/in/yousra-taifour-13a12b188/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white px-4 py-2 shadow hover:bg-slate-50"
                >
                  🔗 {t.linkedinLabel}
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl">
                <Image
                  src="/yousra.jpg"
                  alt="Taifour Yousra Nabila"
                  width={280}
                  height={340}
                  priority
                  className="h-[340px] w-[280px] object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-cyan-100 bg-white/80 p-8 shadow-lg backdrop-blur">
            <h2 className="text-2xl font-bold text-slate-900">
              {t.educationTitle}
            </h2>

            <div className="mt-8 relative pl-8">
              <div className="absolute left-3 top-1 bottom-1 w-1 rounded-full bg-gradient-to-b from-pink-400 via-cyan-400 to-violet-400" />

              <div className="space-y-6">
                {t.education.map((item, index) => (
                  <div key={item.title} className="relative">
                    <div className="absolute -left-[0.1rem] top-6 h-6 w-6 -translate-x-1/2 rounded-full border-4 border-white bg-gradient-to-r from-pink-500 to-cyan-500 shadow-md" />
                    <div className="rounded-2xl border border-slate-100 bg-gradient-to-r from-white to-slate-50 p-5 shadow-sm">
                      <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                        {item.subtitle}
                      </p>
                      <p className="mt-2 text-2xl font-semibold text-slate-900 leading-snug">
                        {item.title}
                      </p>
                    </div>
                    {index < t.education.length - 1 && (
                      <div className="ml-1 mt-3 text-sm text-slate-300">
                        ● ───────── ●
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-fuchsia-100 bg-white/80 p-8 shadow-lg backdrop-blur">
            <h2 className="text-2xl font-bold text-slate-900">
              {t.skillsTitle}
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">
              {t.skills.map((skill, index) => (
                <span
                  key={skill}
                  className={`rounded-full border bg-gradient-to-r px-4 py-2 text-sm font-medium shadow-sm ${skillStyles[index % skillStyles.length]}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-violet-100 bg-white/80 p-8 shadow-lg backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">{t.teachingTitle}</h2>
            <span className="rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow">
              {t.teachingBadge}
            </span>
          </div>

          <div className="mt-5 rounded-2xl bg-gradient-to-r from-pink-50 via-orange-50 to-yellow-50 p-5 text-slate-700 shadow-inner">
            <p className="leading-7">{t.teachingIntro}</p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {t.teaching.map((block, index) => (
              <div
                key={block.year}
                className={`rounded-[1.5rem] border bg-gradient-to-b p-5 shadow-sm ${teachingCardStyles[index % teachingCardStyles.length]}`}
              >
                <h3 className="text-lg font-bold text-slate-900">
                  {block.year}
                </h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-slate-700">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-emerald-100 bg-white/80 p-8 shadow-lg backdrop-blur">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <h2 className="text-2xl font-bold">{t.researchTitle}</h2>
              <span className="rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow">
                {t.researchBadge}
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {t.research.map((pub, index) => (
                <div
                  key={`${pub.title}-${index}`}
                  className={`rounded-2xl border border-slate-100 bg-white px-6 py-5 shadow-sm border-l-4 ${publicationAccents[index % publicationAccents.length]}`}
                >
                  <p className="text-lg font-semibold leading-8 text-slate-900">
                    {pub.title}
                  </p>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {renderAuthors(pub.authors)}
                  </p>

                  <p className="mt-3 text-sm font-semibold leading-6 text-slate-800">
                    🎓 {pub.venue}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] bg-gradient-to-br from-fuchsia-500 via-pink-500 to-rose-500 p-8 text-white shadow-xl">
              <h2 className="text-2xl font-bold">{t.awardsTitle}</h2>
              <ul className="mt-6 space-y-3 list-disc pl-5 leading-7 text-white/95">
                {t.awards.map((award) => (
                  <li key={award}>{award}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-yellow-100 bg-white/80 p-8 shadow-lg backdrop-blur">
              <h2 className="text-2xl font-bold">{t.experienceTitle}</h2>
              <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                {t.experienceIntro}
              </p>

              <div className="mt-6 grid gap-5">
                {t.experience.map((item, index) => (
                  <div
                    key={`${item.date}-${item.title}`}
                    className={`rounded-2xl border bg-gradient-to-r p-5 shadow-sm ${experienceCardStyles[index % experienceCardStyles.length]}`}
                  >
                    <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                      {item.date}
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {item.title}
                    </p>
                    <p className="mt-2 leading-7 text-slate-700">
                      {item.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}