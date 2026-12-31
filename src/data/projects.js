export const allProjects = [
  {
    id: 1,
    title: "Advanced Audio Denoising System with CNN",
    image: "/image/audio_denoising.png",
    category: ["ai", "desktop"],
    badge: "Featured",
    description: "Deep learning-powered audio denoising using U-Net architecture with ResNet101 backbone for real-time voice enhancement.",
    type: "Individual Project",
    overview: "An advanced audio denoising system leveraging Convolutional Neural Networks (CNNs) with U-Net architecture and a ResNet101 backbone. This deep learning-powered solution transforms noisy audio into clear, intelligible sound by intelligently separating voice signals from background noise.",
    role: [
      "Deep Learning Model Architecture Design (U-Net with ResNet101)",
      "Dataset Preparation and Preprocessing (LibriSpeech Noise Dataset)",
      "Model Training and Optimization (achieving 0.0083 validation loss)",
      "Client-Server Backend Implementation",
      "GUI Development using CustomTkinter",
      "Real-time Audio Processing Integration"
    ],
    technologies: ["Python", "TensorFlow/Keras", "U-Net", "ResNet101", "LibriSpeech", "CustomTkinter", "PyAudio", "Librosa"],
    features: [
      "🎙️ Real-time microphone recording and playback",
      "📤 Audio upload functionality with waveform visualization",
      "🔧 Robust client-server backend architecture",
      "📊 Training on LibriSpeech Noise Dataset for diverse environments",
      "📈 Achieved validation loss of 0.0083 after 100 epochs",
      "🖥️ Scalable and user-friendly GUI with CustomTkinter"
    ],
    github: "https://github.com/bahasuru-naya/Audio-Denoising-System"
  },
  {
    id: 2,
    title: "Sinhala Chatbot for Sri Lanka Department of Pensions",
    image: "/image/sinhalachatbot.png",
    category: ["ai"],
    description: "RAG-based AI chatbot providing context-aware responses to Sinhala queries about pension services.",
    type: "Individual Project",
    overview: "A modular, Retrieval-Augmented Generation (RAG) based AI Chatbot System designed to assist citizens with inquiries related to the Sri Lanka Department of Pensions in the Sinhala language.",
    role: [
      "RAG System Architecture Design and Implementation",
      "Data Ingestion and Indexing Pipeline Setup",
      "Integration of Multilingual Sentence Embedding Model",
      "Local LLM Setup and Prompt Engineering (gemma4:e2b via Ollama)",
      "Streamlit Web Application UI/UX Development"
    ],
    technologies: ["Python", "Streamlit", "Ollama", "Sentence-Transformers", "ChromaDB", "Pandas"],
    features: [
      "Semantic Understanding using multilingual embeddings",
      "Context-Aware Response Generation via local LLM",
      "Domain Restriction to prevent hallucinations",
      "User-Friendly, responsive Streamlit interface",
      "Full Sinhala language support"
    ],
    github: "https://github.com/bahasuru-naya/Sinhala-Chatbot-for-Sri-Lanka-Department-of-Pensions"
  },
  {
    id: 3,
    title: "Face Recognition Attendance System",
    image: "/image/attendance_system.png",
    category: ["ai", "desktop"],
    description: "AI-powered attendance tracking using VGG16 and MediaPipe for accurate real-time face recognition.",
    type: "Individual Project",
    overview: "A cutting-edge Face Recognition Attendance System that leverages AI and deep learning to simplify and automate attendance tracking with highly accurate real-time recognition.",
    role: [
      "Deep Learning Model Implementation Using VGG16",
      "Face Detection and Recognition Pipeline Development",
      "Integration of MediaPipe for Multi-Angle Face Detection",
      "Training System Design (Automatic & Manual)",
      "Enterprise System Integration"
    ],
    technologies: ["Python", "VGG16", "MediaPipe", "TensorFlow/Keras", "OpenCV"],
    features: [
      "🔍 Real-time Face Recognition with VGG16",
      "📸 MediaPipe Integration for multi-angle detection",
      "⚙️ Automatic Training when users are added/removed",
      "🛠️ Manual Training option for administrators",
      "🔗 Seamless Integration with HR databases"
    ],
    github: "https://github.com/bahasuru-naya/Face-Recognition-Attendance-System"
  },
  {
    id: 4,
    title: "Swarm Logistics Simulator - Multi-Agent RL",
    image: "/image/swarm_logistics.png",
    category: ["ai"],
    description: "Multi-agent reinforcement learning system with 5 robots learning to coordinate warehouse operations.",
    type: "Individual Project",
    overview: "An advanced multi-agent AI system where autonomous robots learn to navigate and coordinate warehouse operations from scratch using Reinforcement Learning.",
    role: [
      "Reinforcement Learning Architecture Design (Tiered Q-Learning)",
      "Reward Function Engineering & Strategy Optimization",
      "Backend Simulation Engine Development",
      "Full-Stack Integration (Express.js API & React Frontend)",
      "WebGL-based 3D Visualization (Three.js)"
    ],
    technologies: ["Python", "Mesa Framework", "Q-Learning", "React", "Three.js", "Express.js", "NumPy"],
    features: [
      "🤖 5 Autonomous Robot Agents with decentralized decision-making",
      "📦 10 Delivery Boxes with dynamic pickup/target zones",
      "🧠 Tiered Q-Learning for Navigation, Delivery, Return",
      "🌐 Interactive 3D Web Visualization",
      "⚡ Scalable Architecture bridging AI and web"
    ],
    github: "https://github.com/bahasuru-naya/Swarm-Logistics-Simulator"
  },
  {
    id: 5,
    title: "SQL Learning Assistant Chatbot",
    image: "/image/SQL Learning Assistant Chatbot.png",
    category: ["web", "ai"],
    description: "Rasa-based chatbot translating natural language to SQL queries with voice interaction and 90% accuracy.",
    type: "Individual Project",
    overview: "An AI-powered chatbot designed to help students and developers learn SQL through interactive, natural language conversations.",
    role: [
      "Conversational AI Implementation with Rasa",
      "Database Integration with Python and SQLAlchemy",
      "Voice Interaction System Implementation",
      "Frontend Development with dark mode",
      "Quality Assurance with automated testing"
    ],
    technologies: ["Rasa", "Python", "SQLAlchemy", "MySQL", "HTML5", "CSS3", "JavaScript", "Web Speech API"],
    features: [
      "💬 Natural Language to SQL translation",
      "🔄 Real-time Database Interaction",
      "📊 Advanced Data Analysis",
      "🎤 Voice-Enabled Learning",
      "🌙 Modern Dashboard with dark mode",
      "🧪 Automated Testing (90% accuracy)"
    ],
    github: "https://github.com/bahasuru-naya/SQL-learning-chatbot"
  },
  {
    id: 6,
    title: "SmartCV AI - AI Resume Screening",
    image: "/image/smartcv_ai.png",
    category: ["web", "ai"],
    description: "AI-powered resume evaluation tool analyzing resumes against job descriptions with Google Gemini integration.",
    type: "Individual Project",
    overview: "An AI-powered resume evaluation tool designed to help job seekers and recruiters get faster, data-driven insights from resumes.",
    role: [
      "Full-Stack Application Development (React & FastAPI)",
      "AI Integration using Google Gemini",
      "Resume Parsing Engine Implementation",
      "Skill Gap & Keyword Analysis Logic",
      "Compatibility Scoring System Design"
    ],
    technologies: ["React 19", "TypeScript", "Tailwind CSS", "FastAPI", "Google Gemini", "PyPDF2", "python-docx"],
    features: [
      "Smart resume parsing (PDF & Word)",
      "Job–resume compatibility scoring",
      "Skill gap & keyword analysis",
      "AI-driven, context-aware feedback",
      "Clean, modern UI with dark mode"
    ],
    github: "https://github.com/bahasuru-naya/AI-CV-Checker"
  },
  {
    id: 7,
    title: "Lumi – 3D AI Mental Health Companion",
    image: "/image/lumi.png",
    category: ["web", "ai"],
    description: "3D AI companion providing emotional support with Babylon.js avatar, voice interaction, and empathetic responses.",
    type: "Individual Project",
    overview: "A revolutionary 3D AI mental health companion designed to provide emotional support, mindfulness guidance, and a calming presence.",
    role: [
      "Full-Stack Application Development",
      "3D Avatar Integration with Babylon.js and Ready Player Me",
      "AI Model Integration (Groq Cloud - Llama 3.3 70B)",
      "Voice Interaction Implementation (Deepgram TTS)",
      "Interactive 3D Environment Design"
    ],
    technologies: ["Babylon.js", "Ready Player Me", "Node.js", "Express.js", "Groq Cloud", "Deepgram", "WebGL"],
    features: [
      "🧠 Empathetic Intelligence powered by Llama 3.3",
      "🎤 Seamless Voice Interaction with Deepgram",
      "🤖 Interactive 3D Avatar with emotion reactions",
      "💃 Avatar Animation and Dance",
      "🧘 Mindfulness Guidance",
      "🎵 Tranquil Background Music"
    ],
    github: "https://github.com/bahasuru-naya/Lumi-AI-Mental-Health-Companion"
  },
  {
    id: 8,
    title: "Sinhala Colonial History Answer Evaluator",
    image: "/image/Sinhala Colonial History Answer Evaluator.png",
    category: ["web", "ai"],
    description: "AI-powered educational tool for automated grading of Sinhala answers on colonial history using RAG and formal ontologies.",
    type: "Individual Project",
    overview: "A sophisticated educational platform that combines Retrieval-Augmented Generation (RAG) with formal ontologies to provide objective, detailed, and context-aware grading for Sri Lankan colonial history answers.",
    role: [
      "Hybrid architecture design combining RAG and ontologies",
      "RAG pipeline implementation with ChromaDB",
      "Ontology integration using RDFLib",
      "Orchestration layer management with LangGraph",
      "Local LLM optimization with Ollama (Gemma)"
    ],
    technologies: ["Streamlit", "Ollama (Gemma)", "ChromaDB", "RDFLib", "Sentence-Transformers"],
    features: [
      "🎯 Intelligent scoring out of 20 marks",
      "📚 Hybrid RAG + ontology architecture",
      "🗣️ Native Sinhala support",
      "📉 Detailed feedback with strengths and gaps",
      "💎 Premium Streamlit UI",
      "🏛️ Coverage of Portuguese, Dutch, and British colonial eras"
    ],
    github: "https://github.com/bahasuru-naya/Sinhala-Colonial-History-Answer-Evaluator"
  },
  {
    id: 9,
    title: "Fire Detection IoT with TinyML",
    image: "/image/firedetect.png",
    category: ["iot", "ai"],
    badge: "Group Project",
    description: "IoT fire detection system with 96.49% accuracy on NodeMCU ESP32 using custom dataset and TFLite.",
    type: "Group Project",
    overview: "A cutting-edge IoT fire detection system combining a custom dataset with a lightweight neural network optimized for edge deployment on NodeMCU ESP32.",
    role: [
      "Custom Dataset Collection (6,000 records)",
      "Multi-Sensor Integration (ESP32 → Firebase)",
      "Data Preprocessing and Class Imbalance Handling",
      "Compact Neural Network Architecture",
      "TensorFlow Lite Conversion for Edge Deployment"
    ],
    technologies: ["NodeMCU ESP32", "ENS160/AHT21/BMP180", "Python", "TensorFlow/Keras", "TensorFlow Lite", "Firebase"],
    features: [
      "🔥 96.49% detection accuracy",
      "📊 Custom 6,000 record dataset",
      "🧠 0.03 MB lightweight model",
      "⚡ 97% smaller than ensemble methods",
      "🌍 Fully on-device processing",
      "🔬 Advanced 6-sensor suite"
    ],
    github: "https://github.com/bahasuru-naya/Fire-Detection-IOT-with-TinyML"
  },
  {
    id: 10,
    title: "Line Following Robot",
    image: "/image/line_follow.jpeg",
    category: ["iot"],
    description: "Autonomous robot tracking lines using IR sensors, Arduino, and motor drivers with PID-like control logic.",
    type: "Individual Project",
    overview: "A line-following robot capable of tracking and following a line or path on the ground using IR sensors and Arduino.",
    role: [
      "Hardware Design and Integration",
      "Arduino Microcontroller Programming",
      "Sensor Calibration and Testing",
      "PID-like Control Logic Implementation",
      "Motor Driver Integration"
    ],
    technologies: ["Arduino", "IR Sensors", "Motor Drivers", "Breadboard/PCB", "C++ (Arduino IDE)"],
    features: [
      "Precise line-tracking performance",
      "Real-time sensor feedback",
      "Adaptive motor control",
      "Robust sensor calibration",
      "Simple yet effective design"
    ],
    github: "https://github.com/bahasuru-naya/Line-following-robot"
  },
  {
    id: 11,
    title: "Text Encryption Software",
    image: "/image/text_encrypt.png",
    category: ["desktop"],
    description: "Robust text encryption application using AES algorithm with secure interface built in Java.",
    type: "Individual Project",
    overview: "Text encryption software designed to encode text data securely making it unreadable without the proper decryption key.",
    role: [
      "Backend Logic Development in Java",
      "AES Encryption Algorithm Implementation",
      "User Interface Design",
      "Security Best Practices Implementation"
    ],
    technologies: ["Java", "AES Encryption", "NetBeans IDE", "Git"],
    features: [
      "Secure AES encryption",
      "User-friendly interface",
      "Fast encryption/decryption",
      "Data protection for sensitive information"
    ],
    github: "https://github.com/bahasuru-naya/Text-encryption"
  },
  {
    id: 12,
    title: "Smart Elevator System",
    image: "/image/smart_elevator.jpg",
    category: ["iot"],
    badge: "Group Project",
    description: "IoT-based smart elevator system with energy management and mobile app control using Arduino.",
    type: "Group Project",
    overview: "A cutting-edge smart elevator system revolutionizing vertical transportation with advanced IoT technologies.",
    role: [
      "Research and Development",
      "Project Planning",
      "Team Coordination",
      "System Integration",
      "Technical Implementation"
    ],
    technologies: ["Arduino", "IoT Integration", "Energy Management", "RemoteXY", "Mobile App Development"],
    features: [
      "IoT Integration for smart control",
      "Energy Management Systems",
      "Mobile app interface",
      "Real-time monitoring",
      "Optimized elevator scheduling"
    ],
    github: "https://github.com/bahasuru-naya/Smart-Elevator"
  },
  {
    id: 13,
    title: "DIY Gaming Steering Wheel",
    image: "/image/steering_wheel.png",
    category: ["iot"],
    description: "Custom DIY gaming steering wheel using rotary encoder, Arduino Uno, and interrupt-driven programming.",
    type: "Individual Project",
    overview: "A custom DIY gaming steering wheel with pedals powered by Arduino Uno using rotary encoder for precise steering.",
    role: [
      "Hardware Design and Integration",
      "Arduino Programming with Interrupts",
      "Rotary Encoder Implementation",
      "Circuit Configuration",
      "Firmware Development"
    ],
    technologies: ["Arduino Uno", "Rotary Encoder", "Interrupt Handlers", "C/C++ (Arduino)", "FLIP Software"],
    features: [
      "Precise steering control",
      "Clean encoder signal",
      "Superior noise immunity",
      "High durability for gaming",
      "Interrupt-driven efficiency"
    ],
    github: "https://github.com/bahasuru-naya/Gaming-steering-wheel"
  },
  {
    id: 14,
    title: "Beatflare – Modern Music Player",
    image: "/image/beatflare.png",
    category: ["web"],
    description: "Modern music player website with audio visualization, equalizer, themes, and responsive design.",
    type: "Individual Project",
    overview: "A modern, lightweight, and open-source music player website providing smooth listening experience across devices.",
    role: [
      "Full-stack Web Development",
      "UI/UX Design",
      "Audio Processing and Visualization",
      "Theme Customization System",
      "Responsive Design Implementation"
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Web Audio API", "Canvas API"],
    features: [
      "▶️ Play, pause, skip controls",
      "🌙 Light & Dark Mode",
      "🎨 Multiple Color Themes",
      "🎚️ Customizable Equalizer",
      "🔊 Real-time Audio Visualizer",
      "🎉 Party Mode with effects"
    ],
    demo: "https://bahasuru-naya.github.io/Beatflare-Music-Player/",
    github: "https://github.com/bahasuru-naya/Beatflare-Music-Player"
  },
  {
    id: 15,
    title: "To-Do List Android App",
    image: "/image/todoapp.png",
    category: ["mobile"],
    description: "Modern Kotlin Android app with Jetpack Compose, Firebase sync, offline support, and real-time search.",
    type: "Individual Project",
    overview: "A modern and user-friendly To-Do list mobile application built using Kotlin and Jetpack Compose with cloud sync.",
    role: [
      "Full Android Development with Kotlin",
      "UI/UX Design using Jetpack Compose",
      "Local Data Persistence (Room Database)",
      "Cloud Integration (Firebase)",
      "MVVM Architecture Design"
    ],
    technologies: ["Kotlin", "Jetpack Compose", "Room Database", "Firebase", "Material Design 3", "Coroutines"],
    features: [
      "✅ Manage multiple task lists",
      "🌙 Light/Dark mode with auto-detection",
      "🔍 Real-time search across lists",
      "🔐 Google Sign-In",
      "☁️ Cloud backup and restore",
      "🔄 Manual task reordering"
    ],
    github: "https://github.com/bahasuru-naya/ToDoApp_by_Bahasuru"
  },
  {
    id: 16,
    title: "Media Sharing Platform",
    image: "/image/Media Sharing Platform.png",
    category: ["web"],
    badge: "Group Project",
    description: "Event-driven distributed system for media upload with AWS Lambda asynchronous processing.",
    type: "Group Project",
    overview: "A robust, event-driven distributed system designed for efficient media uploading, storage, and async processing.",
    role: [
      "Service-Oriented Architecture Implementation",
      "Data Modeling & Validation",
      "Asynchronous Workflow Design (SQS + Lambda)",
      "Database Orchestration (DynamoDB)",
      "Testing & Reliability"
    ],
    technologies: ["Python (Flask)", "AWS S3", "DynamoDB", "SQS", "Lambda", "Docker", "CloudWatch"],
    features: [
      "🖼️ Media Upload support",
      "⚡ Asynchronous Processing",
      "📊 Metadata Management",
      "🔌 RESTful API",
      "☁️ Cloud Native Architecture",
      "🐳 Fully Containerized"
    ],
    github: "https://github.com/bahasuru-naya/Media-Sharing-Platform-"
  },
  {
    id: 17,
    title: "Computer Store Management System with AI",
    image: "/image/computer_shop_chatbot.png",
    category: ["web", "ai"],
    badge: "Group Project",
    description: "Full inventory management system with Rasa-based AI chatbot for RK Computers customer service.",
    type: "Group Project",
    overview: "A comprehensive Computer Store Management System modernizing operations with AI chatbot integration.",
    role: [
      "AI Chatbot Backend Development (Rasa NLP)",
      "Frontend Chat Interface",
      "System Integration",
      "Voice Support Implementation",
      "Text-to-Speech Services"
    ],
    technologies: ["Rasa", "Python", "HTML5", "CSS3", "JavaScript", "Web Speech API"],
    features: [
      "💬 Natural human-like conversations",
      "❓ Automated FAQ handling",
      "🎯 Personalized product recommendations",
      "🤝 Seamless handover to agents",
      "🔄 Real-Time inventory integration",
      "🎤 Voice support with TTS"
    ],
    github: "https://github.com/bahasuru-naya/AI-chatbot-for-computer-shop-2nd-year-group-project"
  },
  {
    id: 18,
    title: "Text to MP3 Converter",
    image: "/image/text_to_mp3.png",
    category: ["web"],
    description: "Node.js web app converting text to MP3 audio with in-browser player and dark theme.",
    type: "Individual Project",
    overview: "A lightweight web application that converts any text into downloadable MP3 audio files.",
    role: [
      "Backend API Design (Express.js)",
      "Text-to-Speech Integration",
      "Frontend UI Development",
      "Audio Player Implementation",
      "Input Validation & Error Handling"
    ],
    technologies: ["Node.js", "Express.js", "simple-tts-mp3", "HTML5", "CSS3", "Vanilla JavaScript"],
    features: [
      "🎙️ Convert text to speech",
      "▶️ In-browser audio player",
      "⬇️ One-click download",
      "📊 Live character counter",
      "✅ Input validation",
      "🌐 Clean dark UI"
    ],
    github: "https://github.com/bahasuru-naya/Text-to-mp3"
  },
  {
    id: 19,
    title: "Finance Tracker",
    image: "/image/finance_tracker.png",
    category: ["desktop"],
    badge: "Group Project",
    description: "Java Swing personal finance app with MySQL, AES encryption, and JFreeChart visualization.",
    type: "Group Project",
    overview: "A comprehensive personal finance management application built with Java Swing for tracking income and expenses.",
    role: [
      "OOP Architecture Design",
      "Database Design & MySQL Integration",
      "User Authentication with AES Encryption",
      "GUI Development with Java Swing",
      "Financial Visualization (JFreeChart)"
    ],
    technologies: ["Java (JDK 8+)", "Java Swing", "MySQL", "JDBC", "AES Encryption", "JFreeChart", "Apache POI"],
    features: [
      "🔐 Secure login with encrypted passwords",
      "💰 Income tracking with categories",
      "💸 Comprehensive expense management",
      "🔄 Fund transfer monitoring",
      "📊 3D pie chart visualization",
      "📄 PDF & Excel reports"
    ],
    github: "https://github.com/bahasuru-naya/Finance-Tracker"
  },
  {
    id: 20,
    title: "Inventory Management System",
    image: "/image/inventory_management.png",
    category: ["web"],
    badge: "Group Project",
    description: "Full-stack web application with real-time updates, analytics dashboard, and modern responsive UI.",
    type: "Group Project",
    overview: "A full-stack web application for managing inventory with real-time updates and interactive dashboard.",
    role: [
      "Frontend Development",
      "Backend API Design",
      "Database Schema Design",
      "Real-time Dashboard",
      "Analytics Implementation"
    ],
    technologies: ["React 18", "Node.js", "MongoDB", "Socket.io", "Tailwind CSS"],
    features: [
      "Track products and stock levels",
      "Real-time inventory updates",
      "Interactive analytics dashboard",
      "Product categorization",
      "Low stock alerts",
      "Export reports"
    ],
    github: "https://github.com/bahasuru-naya/inventory-management-system"
  },
  {
    id: 21,
    title: "Introvert vs Extrovert Personality Predictor",
    image: "/image/Personality Predictor.png",
    category: ["web", "ai"],
    description: "Machine learning powered system predicting introvert vs extrovert personality based on behavioral features.",
    type: "Individual Project",
    overview: "A Flask-backed personality predictor using a pre-trained Joblib model, modern glassmorphism web UI, and RESTful prediction endpoints.",
    role: [
      "Model training and evaluation in Jupyter Notebook",
      "Flask API server development",
      "Glassmorphism frontend design",
      "Behavioral feature engineering",
      "Deployment-ready health monitoring"
    ],
    technologies: ["Python", "Flask", "Scikit-learn", "Joblib", "Pandas", "HTML5", "CSS3", "JavaScript"],
    features: [
      "🧠 Introvert vs Extrovert prediction from behavioral inputs",
      "💾 Uses serialized personality_model.pkl for fast inference",
      "🌐 RESTful JSON prediction endpoint",
      "📱 Sleek glassmorphism UI for user input",
      "✅ Health check endpoint for deployment monitoring"
    ],
    github: "https://github.com/bahasuru-naya/Introvert_Extrovert"
  },
  {
    id: 22,
    title: "OmniMark - Smart Bookmark Manager",
    image: "/image/smart_bookmark.png",
    category: ["web", "ai"],
    description: "Premium glassmorphism bookmark manager with smart AI auto-tagging, analytics, and bookmark import support.",
    type: "Individual Project",
    overview: "OmniMark is a high-performance web app for organizing bookmarks with nested folders, custom tags, smart search, browser import, and AI-powered metadata extraction.",
    role: [
      "Full-stack application architecture",
      "JWT authentication and secure password handling",
      "AI auto-tagging implementation",
      "Browser bookmark import and metadata scraping",
      "Analytics dashboard and trend visualization"
    ],
    technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT", "Axios", "Cheerio"],
    features: [
      "🔐 Secure JWT login/signup with encrypted passwords",
      "🔖 Automatic metadata fetch for saved links",
      "📂 Nested folder organization and custom tags",
      "🔍 Fast global search across titles, URLs, and tags",
      "📤 HTML bookmark import from browsers",
      "📈 Analytics dashboard with tag usage trends",
      "🤖 AI-driven auto-tagging and categorization"
    ],
    github: "https://github.com/bahasuru-naya/Smart-Bookmark-Manager"
  },
  {
    id: 23,
    title: "LED Collage Studio",
    image: "/image/LED_COLLAGE.png",
    category: ["web"],
    description: "Premium web-based LED collage design studio for building animated light art, text overlays, custom shapes, and glassmorphism layouts.",
    type: "Individual Project",
    overview: "LED Collage Studio is a modern creative workspace for generating dynamic LED-inspired compositions, custom geometric shapes, styled text, and layered visual art. Built with React and Vite, it offers a dark premium UI and real-time manipulation of blocks, colors, and animation patterns.",
    role: [
      "React application architecture and state management",
      "Interactive canvas editor with drag, resize, and layer controls",
      "Procedural LED animation engine and palette generation",
      "Custom shape and typography block system",
      "Standalone HTML export workflow"
    ],
    technologies: ["React 19", "Vite", "JavaScript", "CSS3", "Glassmorphism", "Canvas", "Custom CSS Clip-Path", "Google Fonts"],
    features: [
      "💡 Multiple LED animation patterns and palettes",
      "🧩 Drag-and-resize block editing on a 1200x800 workspace",
      "🖼️ Image, shape, and rich text overlay support",
      "🎨 Premium dark-mode glassmorphism interface",
      "⌨️ Keyboard shortcuts and right-click actions",
      "📦 Single-file HTML export for offline use"
    ],
    demo: "https://bahasuru-naya.github.io/LED-Collage-Studio/",
    github: "https://github.com/bahasuru-naya/LED-Collage-Studio"
  },
  {
    id: 24,
    title: "NotePilot — Agentic AI Knowledge System",
    image: "/image/notepilot.jpg",
    category: ["ai", "web"],
    badge: "Agentic AI",
    description: "Agentic AI-powered knowledge base with LangGraph orchestration, pgvector hybrid search, flashcards, and web research.",
    type: "Individual Project",
    overview: "NotePilot is a production-oriented personal knowledge management system combining React + TypeScript + Vite with a FastAPI, SQLAlchemy 2.0, LangGraph, and PostgreSQL + pgvector backend across 7 implemented platform phases.",
    role: [
      "LangGraph multi-step agent workflow & provider management",
      "PostgreSQL + pgvector hybrid vector & full-text search",
      "Interactive Knowledge Graph, Flashcards & Tasks system",
      "Automated web research agent & markdown import pipeline",
      "Evaluation and security test suite across Phases 1–7"
    ],
    technologies: ["React", "TypeScript", "FastAPI", "LangGraph", "PostgreSQL", "pgvector", "SQLAlchemy 2.0"],
    features: [
      "Agentic LLM routing & multi-provider orchestration",
      "Hybrid semantic + keyword retrieval via pgvector",
      "Interactive Knowledge Graph & spaced-repetition flashcards",
      "Automated web research & citation grounded synthesis"
    ],
    github: "https://github.com/bahasuru-naya/NotePilot"
  },
  {
    id: 25,
    title: "LankaAlpha AI — CSE Quantitative Intelligence",
    image: "/image/cse_lankaalpha.jpg",
    category: ["ai", "web"],
    badge: "Quant ML",
    description: "End-to-end Colombo Stock Exchange quant pipeline with 25+ alpha factors, LightGBM + TreeSHAP, and TimescaleDB.",
    type: "Individual Project",
    overview: "An institutional quantitative trading and ML recommendation engine built for the Colombo Stock Exchange (CSE), featuring a PostgreSQL 16 and TimescaleDB Medallion pipeline, purged chronological evaluation, and explainable LightGBM signals.",
    role: [
      "TimescaleDB Medallion data & market ingestion pipeline",
      "25+ technical & fundamental alpha factor engineering",
      "Purged chronological CV LightGBM training + TreeSHAP XAI",
      "High-performance FastAPI inference & React dashboard"
    ],
    technologies: ["Python", "LightGBM", "TreeSHAP", "PostgreSQL 16", "TimescaleDB", "FastAPI", "React"],
    features: [
      "100% self-hosted local pipeline with zero paid API dependency",
      "25+ engineered technical & fundamental CSE alpha factors",
      "Per-signal TreeSHAP explainability & risk controls",
      "Interactive React quantitative screening dashboard"
    ],
    github: "https://github.com/bahasuru-naya/CSE_recommendation"
  },
  {
    id: 26,
    title: "3D BLE Motion Capture — 5-Node ESP32 IMU",
    image: "/image/mocap_3d.jpg",
    category: ["ai", "iot"],
    badge: "5x ESP32 BLE",
    description: "Synchronized 5-node BLE ESP32 + BMI160 IMU capture and webcam MediaPipe pipeline predicting 3D human body pose.",
    type: "Research & Engineering Project",
    overview: "End-to-end AI motion capture system synchronizing five BLE-connected ESP32/BMI160 IMU nodes with MediaPipe webcam pose ground-truth via clock-offset estimation on a unified 20 Hz timeline to predict 3D body pose.",
    role: [
      "ESP32 + I2C BMI160 BLE firmware & sequence synchronization",
      "Shared clock-offset estimator aligning 5 IMU streams at 20 Hz",
      "Synchronized MediaPipe ground-truth collection utility",
      "Real-time & offline CSV 3D pose inference pipeline"
    ],
    technologies: ["Python", "ESP32 BLE", "BMI160 IMU", "MediaPipe", "Deep Learning", "I2C"],
    features: [
      "5 wireless BLE IMU nodes on wrists, ankles & torso",
      "Precision 20 Hz multi-sensor clock-offset synchronization",
      "Real-time 3D pose estimation from pure wearable IMU streams"
    ],
    github: "https://github.com/bahasuru-naya/Mocap-project"
  },
  {
    id: 27,
    title: "BOC Medallion Data Pipeline Prototype",
    image: "/image/boc_lakehouse.jpg",
    category: ["web", "ai"],
    badge: "Data Eng",
    description: "Synthetic banking simulator and Dockerized Medallion data platform with Keycloak OAuth, Trino, and Kafka UI.",
    type: "Engineering Prototype",
    overview: "A containerized enterprise banking data engineering simulator and Bronze/Silver/Gold Medallion pipeline integrating Kafka streaming, Trino federated SQL with OAuth, Keycloak identity governance, and one-command orchestration.",
    role: [
      "Synthetic banking transaction & event stream generator",
      "Docker Compose Medallion data stack orchestration",
      "Keycloak OAuth SSO & Trino query governance setup",
      "Kafka streaming topic topology & monitoring UI"
    ],
    technologies: ["Python", "Docker", "Apache Kafka", "Trino", "Keycloak", "PowerShell"],
    features: [
      "Full Bronze -> Silver -> Gold Medallion architecture",
      "OAuth-secured federated SQL analytics via Trino + Keycloak",
      "One-command automated cluster lifecycle management"
    ],
    github: "https://github.com/bahasuru-naya/boc-data-lakehouse-prototype"
  },
  {
    id: 28,
    title: "VacBot — Autonomous ESP32-S3 Vacuum Robot",
    image: "/image/vacbot_esp32.jpg",
    category: ["iot", "web"],
    badge: "Live Demo",
    description: "Open-source ESP32-S3 autonomous vacuum robot paired with a React MQTT Mission Control telemetry dashboard.",
    type: "Collaborative Project",
    overview: "VacBot integrates embedded ESP32-S3 robot control firmware with a deployed React MQTT Mission Control dashboard offering live autonomous path tracking, telemetry streaming, and remote manual override.",
    role: [
      "React MQTT Mission Control web dashboard integration",
      "Real-time telemetry & bidirectional robot command channel",
      "Responsive dark HUD for autonomous navigation status"
    ],
    technologies: ["React", "MQTT", "ESP32-S3", "JavaScript", "Embedded C++", "Vercel"],
    features: [
      "Real-time MQTT telemetry & remote manual override",
      "Autonomous ESP32-S3 cleaning mission state tracking",
      "Live web Mission Control deployed on Vercel"
    ],
    demo: "https://vaccum-robot.vercel.app",
    github: "https://github.com/bahasuru-naya/Vaccum-Robot-Project"
  },
  {
    id: 29,
    title: "Concurrent E-Commerce Checkout Engine",
    image: "/image/ecommerce_java.jpg",
    category: ["desktop"],
    badge: "Multithreaded",
    description: "Thread-safe concurrent Java checkout simulation using executor thread pools, inventory locks, and high-load queues.",
    type: "Group Project",
    overview: "A concurrent backend checkout simulation platform built with Java multithreading and ExecutorService scheduling to process parallel order validations, synchronized stock decrements, and simulated payment confirmation safely.",
    role: [
      "Executor thread-pool task scheduler implementation",
      "Thread-safe inventory locking & race condition prevention",
      "Concurrent queue stress simulation & payment pipeline"
    ],
    technologies: ["Java", "Multithreading", "ExecutorService", "Concurrency", "OOP"],
    features: [
      "Multi-threaded checkout request scheduling",
      "Synchronized inventory validation without overselling",
      "High-load request queueing & deterministic order logs"
    ],
    github: "https://github.com/bahasuru-naya/E-commerce_Checkout_System"
  },
  {
    id: 30,
    title: "KDU Library Assistant Chatbot",
    image: "/image/kdu_library.jpg",
    category: ["ai", "web"],
    badge: "Rasa NLU",
    description: "Rasa NLP & MongoDB conversational assistant helping KDU students search catalog holdings and library policies.",
    type: "University Project",
    overview: "Conversational AI library assistant powered by the Rasa framework and MongoDB, indexing structured KDU book catalogs to provide fast book availability search and student policy answers through a clean web interface.",
    role: [
      "Rasa NLU intent training & custom action server",
      "MongoDB book catalog ingestion from CSV datasets",
      "Interactive HTML/CSS/JS chat widget integration"
    ],
    technologies: ["Rasa", "Python", "MongoDB", "HTML5", "CSS3", "JavaScript"],
    features: [
      "Instant catalog lookup backed by MongoDB collections",
      "Custom Rasa actions for book search & availability",
      "Clean web conversational interface for KDU students"
    ],
    github: "https://github.com/bahasuru-naya/KDU-Library-Assistant-Chatbot"
  }
];

export const featuredIds = [1, 24, 25, 26, 9, 2];

export const categories = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & ML" },
  { id: "web", label: "Web & 3D" },
  { id: "iot", label: "IoT & Hardware" },
  { id: "desktop", label: "Desktop" },
  { id: "mobile", label: "Mobile" }
];
