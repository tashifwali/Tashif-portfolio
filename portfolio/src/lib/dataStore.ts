import { connectDB } from "./db";
import { Project, Skill, Experience, Settings, Message, User } from "./models";

// ==========================================
// SEED DATA FALLBACKS (FROM LOCAL JSON FILES)
// ==========================================
const DEFAULT_SKILLS = [
  { name: "Java", category: "languages", proficiency: 90, iconName: "code", isActive: true },
  { name: "Python", category: "languages", proficiency: 85, iconName: "code", isActive: false },
  { name: "TypeScript", category: "languages", proficiency: 85, iconName: "code", isActive: false },
  { name: "HTML/CSS", category: "languages", proficiency: 95, iconName: "palette", isActive: true },
  { name: "OOP Principles", category: "frontend", proficiency: 90, iconName: "cpu", isActive: true },
  { name: "React / Next.js 15", category: "frontend", proficiency: 85, iconName: "palette", isActive: false },
  { name: "Tailwind CSS", category: "frontend", proficiency: 90, iconName: "palette", isActive: false },
  { name: "Framer Motion", category: "frontend", proficiency: 80, iconName: "palette", isActive: false },
  { name: "Spring Boot", category: "backend", proficiency: 80, iconName: "cpu", isActive: false },
  { name: "Node.js / Express", category: "backend", proficiency: 80, iconName: "cpu", isActive: false },
  { name: "MongoDB / Mongoose", category: "backend", proficiency: 85, iconName: "cpu", isActive: false },
  { name: "Git & GitHub", category: "backend", proficiency: 85, iconName: "cpu", isActive: false },
];

const DEFAULT_PROJECTS = [
  {
    title: "Neural Network Visualizer",
    description: "An interactive, web-based tool built in Next.js and Three.js to visualize neural network layers, nodes, weights, and forward/backpropagation steps in real-time.",
    technologies: ["Next.js", "Three.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    imageUrl: "",
    featured: true,
    order: 1,
    isActive: false
  },
  {
    title: "Scale-Link E-Commerce Backend",
    description: "A robust Java Spring Boot application utilizing OOP design patterns, PostgreSQL database, JWT authentication, Redis caching, and automated Docker build pipelines.",
    technologies: ["Java", "Spring Boot", "Docker", "PostgreSQL"],
    githubUrl: "https://github.com",
    liveUrl: "",
    imageUrl: "",
    featured: true,
    order: 2,
    isActive: false
  },
  {
    title: "Luxury Developer Portfolio",
    description: "This portfolio website, designed with Outfit/Plus Jakarta typography, cosmic glassmorphism themes, custom three.js canvas scenes, and an administrative CMS dashboard.",
    technologies: ["Next.js 15", "React 19", "Three.js", "MongoDB"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    imageUrl: "",
    featured: true,
    order: 3,
    isActive: false
  },
  {
    title: "luxury web portfolio development",
    description: "This is a luxury 3D portofolio web , full stack development ,has admin control panel to make changes and comes fully functional",
    technologies: [],
    githubUrl: "",
    liveUrl: "",
    imageUrl: "/uploads/1782320412384-934066020-Screenshot_2026-06-24_215840.png",
    featured: true,
    order: 1,
    isActive: true
  }
];

const DEFAULT_EXPERIENCES = [
  {
    role: "BS Artificial Intelligence",
    company: "University Enrollment",
    duration: "2024 - PRESENT",
    description: "Enrolled in Bachelor of Science in Artificial Intelligence. Studying machine learning models, neural network layers, computer vision, natural language processing, and advanced algorithm architectures.",
    iconType: "cpu",
    order: 1,
    isActive: true
  },
  {
    role: "Java Developer",
    company: "Systems Engineering Lab",
    duration: "2023 - PRESENT",
    description: "Designing scalable backend microservices, optimizing database queries, and utilizing Object-Oriented design principles (OOP). Profiling memory allocation and refactoring algorithms for performance.",
    iconType: "package",
    order: 2,
    isActive: false
  },
  {
    role: "Freelance Web Designer",
    company: "Creative Design Agency",
    duration: "2022 - PRESENT",
    description: "Crafting beautiful UX layouts, high-fidelity responsive websites, custom WebGL animations, and modern React components. Providing luxury, high-end layouts tailored to user engagement metrics.",
    iconType: "hammer",
    order: 3,
    isActive: true
  }
];

const DEFAULT_SETTINGS = {
  title: "Tashif Wali",
  subtitle: "AI Student | Java Developer | Web Designer | Future Software Engineer",
  bioText: "I am a driven software creator specializing in bridge systems between complex algorithms and immersive UI design. As an AI student, I explore deep-level neural architectures and automation pipelines, while as a web designer and developer, I write interactive, beautiful applications.\n\nMy philosophy centers around clean OOP concepts, structural integrity in backend systems, and modern luxury design principles on the web interface. I aim to merge high-end visual aesthetics with data-driven code logic to design Vercel-level digital platforms.",
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "tashifwali0@gmail.com",
  },
  resumeUrl: "/uploads/1782265042995-637795768-RESUME_TASHIF.pdf",
};

// ==========================================
// 1. SKILLS OPERATIONS
// ==========================================
export async function getSkills() {
  await connectDB();
  let skills = await Skill.find({}).sort({ category: 1, name: 1 }).lean();
  if (skills.length === 0) {
    console.log("Seeding default skills into MongoDB...");
    await Skill.insertMany(DEFAULT_SKILLS);
    skills = await Skill.find({}).sort({ category: 1, name: 1 }).lean();
  }
  return skills;
}

export async function createSkill(data: { name: string; category: string; proficiency?: number; iconName?: string; isActive?: boolean }) {
  await connectDB();
  return await Skill.create({
    name: data.name,
    category: data.category.toLowerCase(),
    proficiency: data.proficiency !== undefined ? Number(data.proficiency) : 80,
    iconName: data.iconName || "",
    isActive: data.isActive !== false,
  });
}

export async function updateSkill(id: string, data: any) {
  await connectDB();
  return await Skill.findByIdAndUpdate(id, data, { new: true }).lean();
}

export async function deleteSkill(id: string) {
  await connectDB();
  return await Skill.findByIdAndDelete(id).lean();
}

// ==========================================
// 2. PROJECTS OPERATIONS
// ==========================================
export async function getProjects() {
  await connectDB();
  let projects = await Project.find({}).sort({ order: 1 }).lean();
  if (projects.length === 0) {
    console.log("Seeding default projects into MongoDB...");
    await Project.insertMany(DEFAULT_PROJECTS);
    projects = await Project.find({}).sort({ order: 1 }).lean();
  }
  return projects;
}

export async function createProject(data: any) {
  await connectDB();
  return await Project.create({
    ...data,
    isActive: data.isActive !== false,
  });
}

export async function updateProject(id: string, data: any) {
  await connectDB();
  return await Project.findByIdAndUpdate(id, data, { new: true }).lean();
}

export async function deleteProject(id: string) {
  await connectDB();
  return await Project.findByIdAndDelete(id).lean();
}

// ==========================================
// 3. EXPERIENCE OPERATIONS
// ==========================================
export async function getExperiences() {
  await connectDB();
  let experiences = await Experience.find({}).sort({ order: 1 }).lean();
  if (experiences.length === 0) {
    console.log("Seeding default experience items into MongoDB...");
    await Experience.insertMany(DEFAULT_EXPERIENCES);
    experiences = await Experience.find({}).sort({ order: 1 }).lean();
  }
  return experiences;
}

export async function createExperience(data: any) {
  await connectDB();
  return await Experience.create({
    ...data,
    isActive: data.isActive !== false,
  });
}

export async function updateExperience(id: string, data: any) {
  await connectDB();
  return await Experience.findByIdAndUpdate(id, data, { new: true }).lean();
}

export async function deleteExperience(id: string) {
  await connectDB();
  return await Experience.findByIdAndDelete(id).lean();
}

// ==========================================
// 4. SETTINGS OPERATIONS
// ==========================================
export async function getSettings() {
  await connectDB();
  let settings = await Settings.findOne({}).lean();
  if (!settings) {
    console.log("Seeding default settings into MongoDB...");
    settings = await Settings.create(DEFAULT_SETTINGS);
  }
  return settings;
}

export async function saveSettings(data: any) {
  await connectDB();
  let settings = await Settings.findOne({});
  if (settings) {
    settings = await Settings.findByIdAndUpdate(settings._id, data, { new: true }).lean();
  } else {
    settings = await Settings.create(data);
  }
  return settings;
}

// ==========================================
// 5. MESSAGES OPERATIONS
// ==========================================
export async function getMessages() {
  await connectDB();
  return await Message.find({}).sort({ createdAt: -1 }).lean();
}

export async function createMessage(data: { name: string; email: string; subject: string; message: string }) {
  await connectDB();
  return await Message.create({
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
    read: false,
  });
}

export async function updateMessage(id: string, data: { read: boolean }) {
  await connectDB();
  return await Message.findByIdAndUpdate(id, data, { new: true }).lean();
}

export async function deleteMessage(id: string) {
  await connectDB();
  return await Message.findByIdAndDelete(id).lean();
}

// ==========================================
// 6. USER OPERATIONS (ADMIN AUTHORIZATION)
// ==========================================
export async function countUsers() {
  await connectDB();
  return await User.countDocuments();
}

export async function createUser(data: { username: string; passwordHash: string; role?: string }) {
  await connectDB();
  return await User.create(data);
}

export async function findUserByUsername(username: string) {
  await connectDB();
  return await User.findOne({ username }).lean();
}

export async function updateUserCredentials(
  userId: string,
  data: { username?: string; passwordHash?: string }
) {
  await connectDB();
  return await User.findByIdAndUpdate(userId, data, { new: true }).lean();
}
