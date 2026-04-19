'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  ArrowUp,
  Code2,
  Brain,
  Database,
  BarChart3,
  Trophy,
  BookOpen,
  Terminal,
  Cpu,
  CheckCircle2,
  Star,
  Zap,
} from 'lucide-react';

// ─── Animated Section Wrapper ───
function AnimatedSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Skill Bar ───
function SkillBar({ name, level, color = 'from-red-500 to-red-700' }: { name: string; level: number; color?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-semibold text-gray-700">{name}</span>
        <span className="text-sm font-bold text-red-600">{level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  );
}

// ─── Counter ───
function Counter({ end, suffix = '', label }: { end: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-black text-gradient">
        {count}{suffix}
      </div>
      <div className="text-sm text-gray-500 mt-1">{label}</div>
    </div>
  );
}

// ─── Tab Code Viewer ───
function CodeViewer() {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = [
    {
      name: 'Data Loading',
      code: `import pandas as pd

# Load the spam dataset
df = pd.read_csv('spam.csv', encoding='latin-1')
df = df[['v1', 'v2']]
df.columns = ['label', 'message']

print(f"Dataset shape: {df.shape}")
print(f"Spam: {sum(df['label']=='spam')}")
print(f"Ham: {sum(df['label']=='ham')}")`,
    },
    {
      name: 'Preprocessing',
      code: `import re
import nltk
from nltk.corpus import stopwords

def preprocess_text(text):
    text = text.lower()
    text = re.sub(r'[^a-z\\s]', '', text)
    tokens = text.split()
    tokens = [t for t in tokens if t not in 
              stopwords.words('english')]
    return ' '.join(tokens)

df['clean_message'] = df['message'].apply(preprocess_text)`,
    },
    {
      name: 'TF-IDF',
      code: `from sklearn.feature_extraction.text import TfidfVectorizer

tfidf = TfidfVectorizer(
    max_features=5000,
    ngram_range=(1, 2),
    min_df=2
)

X = tfidf.fit_transform(df['clean_message'])
y = df['label'].map({'ham': 0, 'spam': 1})

print(f"Feature matrix: {X.shape}")`,
    },
    {
      name: 'Training',
      code: `from sklearn.naive_bayes import MultinomialNB
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = MultinomialNB()
model.fit(X_train, y_train)

y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print(f"Accuracy: {accuracy * 100:.2f}%")`,
    },
  ];

  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-900">
      <div className="flex overflow-x-auto border-b border-gray-700">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === i
                ? 'bg-gray-800 text-red-400 border-b-2 border-red-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>
      <pre className="p-4 text-sm text-green-400 overflow-x-auto leading-relaxed">
        <code>{tabs[activeTab].code}</code>
      </pre>
    </div>
  );
}

// ─── Accuracy Ring ───
function AccuracyRing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const percentage = 96.68;
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div ref={ref} className="flex flex-col items-center">
      <svg width="120" height="120" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" stroke="#e5e7eb" strokeWidth="8" fill="none" />
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          stroke="url(#gradient)"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={isInView ? { strokeDashoffset: offset } : {}}
          transition={{ duration: 2, ease: 'easeOut' }}
          transform="rotate(-90 50 50)"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
        </defs>
        <text x="50" y="46" textAnchor="middle" className="text-2xl font-black fill-gray-800" fontSize="16" fontWeight="900">
          96.68%

        </text>
        <text x="50" y="60" textAnchor="middle" className="text-xs fill-gray-500" fontSize="7">
          Accuracy
        </text>
      </svg>
    </div>
  );
}

// ─── Main Page ───
export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#achievements', label: 'Achievements' },
    { href: '#contact', label: 'Contact' },
  ];

  const skills = [
    { name: 'Python', level: 85, color: 'from-red-500 to-red-700' },
    { name: 'Machine Learning', level: 78, color: 'from-green-500 to-green-700' },
    { name: 'Data Analysis', level: 75, color: 'from-red-500 to-orange-500' },
    { name: 'Algorithms', level: 72, color: 'from-green-500 to-teal-500' },
    { name: 'NLP', level: 70, color: 'from-red-500 to-pink-500' },
    { name: 'SQL & Databases', level: 68, color: 'from-green-500 to-cyan-500' },
  ];

  const techTools = [
    { name: 'Python', icon: Terminal },
    { name: 'Scikit-Learn', icon: Brain },
    { name: 'Pandas', icon: Database },
    { name: 'TensorFlow', icon: Cpu },
    { name: 'NumPy', icon: BarChart3 },
    { name: 'NLTK', icon: BookOpen },
    { name: 'Matplotlib', icon: BarChart3 },
    { name: 'Jupyter', icon: Code2 },
    { name: 'Git', icon: Github },
  ];

  const achievements = [
    { title: 'Machine Learning Fundamentals', issuer: 'Online Certification', desc: 'Core ML algorithms & model evaluation' },
    { title: 'Python for Data Science', issuer: 'Online Certification', desc: 'Data manipulation & visualization' },
    { title: 'NLP with Python', issuer: 'Online Certification', desc: 'Text processing & sentiment analysis' },
    { title: 'Version Control with Git', issuer: 'Online Certification', desc: 'Branching, merging & collaboration' },
    { title: 'Data Structures & Algorithms', issuer: 'Manav University', desc: 'Problem-solving & optimization' },
    { title: 'AI/ML Specialization', issuer: 'Manav University', desc: 'Deep learning & neural networks' },
  ];

  const pipelineSteps = [
    'Raw Data',
    'Preprocessing',
    'TF-IDF\nVectorization',
    'Train/Test\nSplit',
    'Naive Bayes\nTraining',
    'Evaluation\n& Prediction',
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* ─── Navbar ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#home" className="text-xl font-black text-gradient">
              SS<span className="text-red-600">.</span>
            </a>
            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-gray-600 hover:text-red-600 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://github.com/surajsingh1204"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Github size={16} /> GitHub
              </a>
            </div>
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-3 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-gray-600 hover:text-red-600"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://github.com/surajsingh1204"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              GitHub Repository
            </a>
          </div>
        )}
      </nav>

      {/* ─── Hero Section ─── */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-red-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float-delayed" />
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-red-50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-28">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative flex-shrink-0"
            >
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-red-500 p-1 bg-gradient-to-br from-red-500 to-green-500">
                <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  <span className="text-6xl md:text-7xl font-black text-gradient">SS</span>
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-float">
                AI/ML
              </div>
              <div className="absolute -bottom-2 -left-2 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-float-delayed">
                B.Sc CS
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center lg:text-left"
            >
              <p className="text-sm font-semibold text-red-600 tracking-wider uppercase mb-2">
                Welcome to my Portfolio
              </p>
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-4">
                Hi, I&apos;m{' '}
                <span className="text-gradient">Suraj Singh</span>
              </h1>
              <p className="text-lg text-gray-600 mb-6 max-w-xl">
                B.Sc Computer Science (AI/ML Specialization) | Manav University
              </p>
              <p className="text-gray-500 mb-8 max-w-xl leading-relaxed">
                Dedicated student passionate about programming, algorithms, and emerging technologies
                like Artificial Intelligence. Committed to growing as a professional in the tech industry.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <a
                  href="#projects"
                  className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-red-200 transition-all duration-300 hover:-translate-y-0.5"
                >
                  View Projects
                </a>
                <a
                  href="https://github.com/surajsingh1204"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border-2 border-gray-800 text-gray-800 font-semibold rounded-xl hover:bg-gray-800 hover:text-white transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
                >
                  <Github size={18} /> GitHub Repo
                </a>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            <Counter end={96} suffix="%" label="ML Accuracy" />
            <Counter end={6} suffix="+" label="Certifications" />
            <Counter end={5} suffix="+" label="Projects" />
            <Counter end={3} suffix="+" label="Technologies" />
          </div>
        </div>

        {/* Scroll indicator */}
        <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 animate-bounce">
          <ChevronDown size={28} />
        </a>
      </section>

      {/* ─── About Section ─── */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-red-600 tracking-wider uppercase mb-2">Get to Know Me</p>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">About Me</h2>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12">
            <AnimatedSection delay={0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4">My Story</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  My name is Suraj Singh, and I am a dedicated student of Manav University, currently
                  pursuing my Bachelor&apos;s degree in Computer Science with a specialization in Artificial
                  Intelligence and Machine Learning (AI/ML).
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  This portfolio showcases my academic journey, skills, and projects developed throughout
                  my course. It reflects my knowledge in areas such as programming, algorithms, data
                  analysis, and AI/ML techniques.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  I am passionate about continuous learning and improving my technical and analytical skills,
                  with a strong commitment to growing as a professional in the AI and technology industry.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="space-y-4">
                {/* Info grid */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Degree', value: 'B.Sc Computer Science' },
                    { label: 'University', value: 'Manav University' },
                    { label: 'Specialization', value: 'AI / ML' },
                    { label: 'Status', value: 'Student' },
                  ].map((item, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                      <p className="text-xs text-gray-400 uppercase tracking-wider">{item.label}</p>
                      <p className="text-sm font-semibold text-gray-800 mt-1">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* What I Do */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {[
                    { icon: Code2, title: 'Programming', color: 'text-red-500 bg-red-50' },
                    { icon: Brain, title: 'ML & AI', color: 'text-green-500 bg-green-50' },
                    { icon: Database, title: 'Algorithms', color: 'text-red-500 bg-red-50' },
                    { icon: BarChart3, title: 'Data Analysis', color: 'text-green-500 bg-green-50' },
                  ].map((item, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center`}>
                        <item.icon size={20} />
                      </div>
                      <span className="text-sm font-semibold text-gray-700">{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ─── Skills Section ─── */}
      <section id="skills" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-red-600 tracking-wider uppercase mb-2">What I Know</p>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">Skills & Technologies</h2>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Skill bars */}
            <AnimatedSection delay={0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Core Competencies</h3>
                {skills.map((skill, i) => (
                  <SkillBar key={i} name={skill.name} level={skill.level} color={skill.color} />
                ))}
              </div>
            </AnimatedSection>

            {/* Tech tools */}
            <AnimatedSection delay={0.2}>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Tools & Technologies</h3>
                <div className="grid grid-cols-3 gap-4">
                  {techTools.map((tool, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.05, y: -4 }}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-red-200 hover:bg-red-50 transition-colors cursor-default"
                    >
                      <tool.icon size={24} className="text-red-600" />
                      <span className="text-xs font-semibold text-gray-700">{tool.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ─── Projects Section ─── */}
      <section id="projects" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-red-600 tracking-wider uppercase mb-2">My Work</p>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">Projects</h2>
            </div>
          </AnimatedSection>

          {/* ── Main Project: Spam Email Classification ── */}
          <AnimatedSection delay={0.1}>
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-12">
              {/* Project header */}
              <div className="bg-gradient-to-r from-red-600 via-red-700 to-green-600 p-8 text-white">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black mb-2">
                      Spam Email Classification Using Machine Learning
                    </h3>
                    <p className="text-red-100 text-sm">Text Classification | NLP | Naive Bayes | TF-IDF</p>
                  </div>
                  <a
                    href="https://github.com/surajsingh1204/spam_email"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    <ExternalLink size={16} /> View on GitHub
                  </a>
                </div>
              </div>

              <div className="p-8 space-y-10">
                {/* Problem & Approach */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-red-50 rounded-xl p-6 border border-red-100">
                    <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                      <Zap size={18} /> Problem Statement
                    </h4>
                    <p className="text-sm text-red-700 leading-relaxed">
                      Classify emails as spam or ham (legitimate) using machine learning techniques.
                      The goal is to build an accurate classifier that can automatically filter unwanted
                      emails, reducing phishing risks and improving email management.
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-6 border border-green-100">
                    <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                      <Brain size={18} /> Approach
                    </h4>
                    <p className="text-sm text-green-700 leading-relaxed">
                      Used TF-IDF (Term Frequency-Inverse Document Frequency) for feature extraction and
                      Multinomial Naive Bayes as the classification algorithm. The text data underwent
                      preprocessing including lowercasing, punctuation removal, and stopword elimination.
                    </p>
                  </div>
                </div>

                {/* Dataset Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Messages', value: '5,574', icon: Database },
                    { label: 'Spam Messages', value: '747', icon: Mail },
                    { label: 'Ham Messages', value: '4,827', icon: CheckCircle2 },
                    { label: 'Accuracy', value: '96.68%', icon: Star },
                  ].map((stat, i) => (
                    <div key={i} className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
                      <stat.icon size={20} className="mx-auto text-red-500 mb-2" />
                      <p className="text-lg font-black text-gray-900">{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Code Viewer */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-4">Code Walkthrough</h4>
                  <CodeViewer />
                </div>

                {/* Accuracy & Confusion Matrix */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col items-center justify-center bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-4">Model Accuracy</h4>
                    <AccuracyRing />
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-4">Confusion Matrix</h4>
                    <div className="grid grid-cols-3 gap-2 text-center max-w-xs mx-auto">
                      <div />
                      <div className="text-xs font-bold text-gray-500">Pred: Ham</div>
                      <div className="text-xs font-bold text-gray-500">Pred: Spam</div>
                      <div className="text-xs font-bold text-gray-500 flex items-center justify-center">Actual: Ham</div>
                      <div className="bg-green-100 text-green-800 font-black py-3 rounded-lg text-lg">966</div>
                      <div className="bg-red-100 text-red-800 font-bold py-3 rounded-lg text-lg">1</div>
                      <div className="text-xs font-bold text-gray-500 flex items-center justify-center">Actual: Spam</div>
                      <div className="bg-red-100 text-red-800 font-bold py-3 rounded-lg text-lg">22</div>
                      <div className="bg-green-100 text-green-800 font-black py-3 rounded-lg text-lg">126</div>
                    </div>
                  </div>
                </div>

                {/* Classification Report */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-4">Classification Report</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="px-4 py-3 text-left font-semibold text-gray-700">Class</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-700">Precision</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-700">Recall</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-700">F1-Score</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-700">Support</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-100">
                          <td className="px-4 py-3 font-medium">Ham</td>
                          <td className="px-4 py-3">0.98</td>
                          <td className="px-4 py-3">1.00</td>
                          <td className="px-4 py-3">0.99</td>
                          <td className="px-4 py-3">967</td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-gray-50">
                          <td className="px-4 py-3 font-medium">Spam</td>
                          <td className="px-4 py-3">0.99</td>
                          <td className="px-4 py-3">0.85</td>
                          <td className="px-4 py-3">0.92</td>
                          <td className="px-4 py-3">148</td>
                        </tr>
                        <tr className="font-bold bg-green-50">
                          <td className="px-4 py-3">Accuracy</td>
                          <td className="px-4 py-3" colSpan={2}></td>
                          <td className="px-4 py-3 text-green-700">0.97</td>
                          <td className="px-4 py-3">1115</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* ML Pipeline */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-4">ML Pipeline Flowchart</h4>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {pipelineSteps.map((step, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="bg-gradient-to-r from-red-50 to-green-50 border border-gray-200 rounded-lg px-4 py-3 text-center">
                          <p className="text-xs font-bold text-gray-800 whitespace-pre-line">{step}</p>
                        </div>
                        {i < pipelineSteps.length - 1 && (
                          <div className="text-red-400 font-bold">→</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Findings & Future */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-6 border border-green-100">
                    <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                      <CheckCircle2 size={18} /> Key Findings
                    </h4>
                    <ul className="space-y-2 text-sm text-green-700">
                      <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#10003;</span> Naive Bayes achieved 96.68% accuracy</li>
                      <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#10003;</span> TF-IDF outperforms simple Bag-of-Words</li>
                      <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#10003;</span> Very few false positives (only 1 ham misclassified)</li>
                      <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#10003;</span> Bigram features improved spam detection</li>
                    </ul>
                  </div>
                  <div className="bg-gradient-to-br from-red-50 to-white rounded-xl p-6 border border-red-100">
                    <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                      <Zap size={18} /> Future Improvements
                    </h4>
                    <ul className="space-y-2 text-sm text-red-700">
                      <li className="flex items-start gap-2"><span className="text-red-500 mt-0.5">&#10148;</span> Deep learning models (LSTM, BERT)</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 mt-0.5">&#10148;</span> Ensemble methods (Random Forest + NB)</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 mt-0.5">&#10148;</span> Real-time email classification API</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 mt-0.5">&#10148;</span> Multilingual spam detection</li>
                    </ul>
                  </div>
                </div>

                {/* GitHub CTA */}
                <div className="bg-gray-900 rounded-xl p-6 flex flex-col sm:flex-row items-center gap-4 text-white">
                  <Github size={40} className="flex-shrink-0" />
                  <div className="flex-1 text-center sm:text-left">
                    <h4 className="font-bold text-lg">View Source Code</h4>
                    <p className="text-sm text-gray-400">Explore the complete implementation on GitHub</p>
                  </div>
                  <a
                    href="https://github.com/surajsingh1204/spam_email"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Open Repository
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ── More Project Cards ── */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Crop Disease Detection',
                desc: 'Image classification model to detect and identify crop diseases using computer vision and deep learning techniques.',
                tags: ['CNN', 'Image Processing', 'Deep Learning'],
                link: 'https://github.com/surajsingh1204/Crop-disease-detection-',
                gradient: 'from-green-500 to-emerald-600',
              },
              {
                title: 'Weather Data Analysis',
                desc: 'Data analysis and visualization project exploring weather patterns using statistical methods and machine learning.',
                tags: ['Pandas', 'Matplotlib', 'EDA'],
                link: 'https://github.com/surajsingh1204/weatherdata_analysis',
                gradient: 'from-red-500 to-orange-500',
              },
              {
                title: 'Dropout Prediction',
                desc: 'Predictive model to identify students at risk of dropping out using educational data and ML classification.',
                tags: ['Scikit-Learn', 'Classification', 'Data Mining'],
                link: 'https://github.com/surajsingh1204/drop-out-',
                gradient: 'from-green-600 to-teal-500',
              },
            ].map((project, i) => (
              <AnimatedSection key={i} delay={0.1 * (i + 1)}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden h-full flex flex-col"
                >
                  <div className={`h-32 bg-gradient-to-r ${project.gradient} flex items-center justify-center`}>
                    <Code2 size={48} className="text-white/80" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-600 mb-4 flex-1">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, j) => (
                        <span key={j} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700"
                    >
                      View on GitHub <ExternalLink size={14} />
                    </a>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Achievements Section ─── */}
      <section id="achievements" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-red-600 tracking-wider uppercase mb-2">My Milestones</p>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">Achievements & Certifications</h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((ach, i) => (
              <AnimatedSection key={i} delay={0.08 * i}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:border-red-200 transition-colors"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-green-500 rounded-xl flex items-center justify-center mb-4">
                    <Trophy size={24} className="text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{ach.title}</h3>
                  <p className="text-xs text-red-600 font-semibold mb-2">{ach.issuer}</p>
                  <p className="text-sm text-gray-500">{ach.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Contact Section ─── */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-red-600 tracking-wider uppercase mb-2">Get In Touch</p>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">Contact Me</h2>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Contact Info */}
              <div className="space-y-6">
                <a
                  href="mailto:surajgusain12082004@gmail.com"
                  className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:border-red-200 transition-colors group"
                >
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center group-hover:bg-red-100 transition-colors">
                    <Mail size={22} className="text-red-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Email</p>
                    <p className="text-sm font-semibold text-gray-800">surajgusain12082004@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+917838214904"
                  className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:border-green-200 transition-colors group"
                >
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center group-hover:bg-green-100 transition-colors">
                    <Phone size={22} className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Phone</p>
                    <p className="text-sm font-semibold text-gray-800">+91 7838214904</p>
                  </div>
                </a>

                <a
                  href="https://github.com/surajsingh1204"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:border-gray-300 transition-colors group"
                >
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                    <Github size={22} className="text-gray-800" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">GitHub</p>
                    <p className="text-sm font-semibold text-gray-800">surajsingh1204</p>
                  </div>
                </a>

                <a
                  href="https://linkedin.com/in/suraj-gusain-226713287"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:border-blue-200 transition-colors group"
                >
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <Linkedin size={22} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">LinkedIn</p>
                    <p className="text-sm font-semibold text-gray-800">Suraj Gusain</p>
                  </div>
                </a>
              </div>

              {/* Contact Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you for your message! I will get back to you soon.');
                }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 space-y-5"
              >
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-red-200 transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg font-bold mb-2">
            Suraj Singh <span className="text-red-500">.</span>
          </p>
          <p className="text-sm text-gray-400 mb-4">
            B.Sc Computer Science (AI/ML) | Manav University
          </p>
          <div className="flex justify-center gap-6 mb-4">
            <a href="https://github.com/surajsingh1204" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/suraj-gusain-226713287" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:surajgusain12082004@gmail.com" className="text-gray-400 hover:text-white transition-colors">
              <Mail size={20} />
            </a>
            <a href="tel:+917838214904" className="text-gray-400 hover:text-white transition-colors">
              <Phone size={20} />
            </a>
          </div>
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Suraj Singh. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Back to top */}
      {showTopBtn && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 w-12 h-12 bg-red-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-red-700 transition-colors z-50"
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </div>
  );
}
