import mongoose, { Schema, Document, models, model } from "mongoose";

// ==========================================
// 1. USER SCHEMA (ADMIN)
// ==========================================
export interface IUser extends Document {
  username: string;
  passwordHash: string;
  role: string;
}

const UserSchema = new Schema<IUser>({
  username: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, default: "admin" },
});

export const User = models.User || model<IUser>("User", UserSchema);

// ==========================================
// 2. PROJECT SCHEMA
// ==========================================
export interface IProject extends Document {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  featured: boolean;
  order: number;
  isActive: boolean;
}

const ProjectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [{ type: String }],
  githubUrl: { type: String, default: "" },
  liveUrl: { type: String, default: "" },
  imageUrl: { type: String, default: "" },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
});

export const Project = models.Project || model<IProject>("Project", ProjectSchema);

// ==========================================
// 3. SKILL SCHEMA
// ==========================================
export interface ISkill extends Document {
  name: string;
  category: string; // e.g., 'Languages', 'Frontend', 'Backend', 'Tools', 'AI'
  proficiency: number; // 0 to 100
  iconName: string; // Lucide icon component name or custom path
  isActive: boolean;
}

const SkillSchema = new Schema<ISkill>({
  name: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  proficiency: { type: Number, default: 80 },
  iconName: { type: String, default: "" },
  isActive: { type: Boolean, default: true },
});

export const Skill = models.Skill || model<ISkill>("Skill", SkillSchema);

// ==========================================
// 4. RESUME SCHEMA
// ==========================================
export interface IResume extends Document {
  fileName: string;
  fileUrl: string;
  uploadedAt: Date;
  isActive: boolean;
}

const ResumeSchema = new Schema<IResume>({
  fileName: { type: String, required: true },
  fileUrl: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true },
});

export const Resume = models.Resume || model<IResume>("Resume", ResumeSchema);

// ==========================================
// 5. MESSAGE SCHEMA (CONTACT SUBMISSIONS)
// ==========================================
export interface IMessage extends Document {
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

const MessageSchema = new Schema<IMessage>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export const Message = models.Message || model<IMessage>("Message", MessageSchema);

// ==========================================
// 6. SETTINGS SCHEMA (GLOBAL VARIABLES)
// ==========================================
export interface ISettings extends Document {
  title: string;
  subtitle: string;
  bioText: string;
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
  resumeUrl: string;
}

const SettingsSchema = new Schema<ISettings>({
  title: { type: String, default: "Tashif Wali" },
  subtitle: { type: String, default: "AI Student | Java Developer | Web Designer" },
  bioText: { type: String, default: "" },
  socialLinks: {
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    twitter: { type: String, default: "" },
    email: { type: String, default: "" },
  },
  resumeUrl: { type: String, default: "" },
});

export const Settings = models.Settings || model<ISettings>("Settings", SettingsSchema);

// ==========================================
// 7. EXPERIENCE SCHEMA (EDITABLE TIMELINE)
// ==========================================
export interface IExperience extends Document {
  role: string;
  company: string;
  duration: string;
  description: string;
  iconType: string; // 'cpu' | 'package' | 'shopping-cart' | 'hammer'
  order: number;
  isActive: boolean;
}

const ExperienceSchema = new Schema<IExperience>({
  role: { type: String, required: true },
  company: { type: String, required: true },
  duration: { type: String, required: true },
  description: { type: String, required: true },
  iconType: { type: String, default: "cpu" },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
});

export const Experience = models.Experience || model<IExperience>("Experience", ExperienceSchema);

// ==========================================
// 8. UPLOAD SCHEMA (DATABASE-BACKED STORAGE)
// ==========================================
export interface IUpload extends Document {
  filename: string;
  data: string; // Base64 encoded file content
  mimeType: string;
  uploadedAt: Date;
}

const UploadSchema = new Schema<IUpload>({
  filename: { type: String, required: true, unique: true },
  data: { type: String, required: true },
  mimeType: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
});

export const Upload = models.Upload || model<IUpload>("Upload", UploadSchema);

