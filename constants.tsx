
import React from 'react';
import { ModuleCategory, LearningModule, Badge } from './types';

export const INITIAL_MODULES: LearningModule[] = [
  {
    id: 'm1',
    title: 'Cognitive Foundations',
    description: 'Learn the core principles of how your brain processes information.',
    category: ModuleCategory.PSYCHOLOGY,
    progress: 65,
    difficulty: 'Beginner',
    icon: 'fa-brain'
  },
  {
    id: 'm2',
    title: 'Quantum Mechanics 101',
    description: 'Exploring the microscopic world of particles and waves.',
    category: ModuleCategory.SCIENCE,
    progress: 30,
    difficulty: 'Advanced',
    icon: 'fa-atom'
  },
  {
    id: 'm3',
    title: 'Strategic Rhetoric',
    description: 'The art of persuasion and effective communication.',
    category: ModuleCategory.LANGUAGE,
    progress: 10,
    difficulty: 'Intermediate',
    icon: 'fa-comment-dots'
  },
  {
    id: 'm4',
    title: 'Ethical Alogrithms',
    description: 'Building moral frameworks for the digital age.',
    category: ModuleCategory.ETHICS,
    progress: 0,
    difficulty: 'Intermediate',
    icon: 'fa-scale-balanced'
  },
  {
    id: 'm5',
    title: 'Neural Pathways',
    description: 'Mapping the biology of learning and habit formation.',
    category: ModuleCategory.PSYCHOLOGY,
    progress: 45,
    difficulty: 'Intermediate',
    icon: 'fa-network-wired'
  },
  {
    id: 'm6',
    title: 'Financial Sovereignty',
    description: 'Developing the skills for independent wealth management.',
    category: ModuleCategory.CAREER,
    progress: 85,
    difficulty: 'Beginner',
    icon: 'fa-coins'
  }
];

export const INITIAL_BADGES: Badge[] = [
  { id: 'b1', name: 'First Contact', icon: 'fa-star', unlocked: true, description: 'Started your first learning module.' },
  { id: 'b2', name: 'Deep Diver', icon: 'fa-water', unlocked: true, description: 'Spent 5 hours focused learning.' },
  { id: 'b3', name: 'Logic Master', icon: 'fa-chess-knight', unlocked: false, description: 'Complete 10 math challenges.' },
  { id: 'b4', name: 'Emotional Intel', icon: 'fa-heart', unlocked: true, description: 'Logged emotions for 7 days straight.' },
  { id: 'b5', name: 'Grand Architect', icon: 'fa-building', unlocked: false, description: 'Mastered a skill tree.' },
];
