#!/usr/bin/env node

/**
 * English Learning Progress Manager
 * Handles user profile, progress tracking, and state management
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

// Configuration
const PROFILE_DIR = path.join(os.homedir(), '.english-learning');
const PROFILE_FILE = path.join(PROFILE_DIR, 'user-profile.json');
const BACKUP_DIR = path.join(PROFILE_DIR, 'backups');

// Ensure directories exist
function ensureDirectories() {
  if (!fs.existsSync(PROFILE_DIR)) {
    fs.mkdirSync(PROFILE_DIR, { recursive: true });
  }
  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }
}

// Default profile structure
function createDefaultProfile(userData = {}) {
  return {
    user: {
      name: userData.name || "Learner",
      native_language: userData.native_language || "Unknown",
      current_level: userData.current_level || "A1",
      target_accent: userData.target_accent || "US",
      learning_goals: userData.learning_goals || [],
      created_at: new Date().toISOString()
    },
    progress: {
      current_lesson: 1,
      lessons_completed: 0,
      vocabulary_learned: 0,
      grammar_topics_completed: [],
      sounds_mastered: [],
      total_study_time: 0,
      streak_days: 0,
      last_session: new Date().toISOString(),
      xp_points: 0
    },
    pronunciation: {
      problem_sounds: userData.problem_sounds || [],
      accuracy_scores: {},
      practice_history: []
    },
    sessions: [],
    achievements: [],
    settings: {
      daily_goal_minutes: 30,
      reminder_time: "09:00",
      difficulty_preference: "adaptive"
    }
  };
}

// Load profile
function loadProfile() {
  ensureDirectories();

  if (!fs.existsSync(PROFILE_FILE)) {
    return null;
  }

  try {
    const data = fs.readFileSync(PROFILE_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading profile:', error.message);
    return null;
  }
}

// Save profile
function saveProfile(profile) {
  ensureDirectories();

  try {
    fs.writeFileSync(PROFILE_FILE, JSON.stringify(profile, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving profile:', error.message);
    return false;
  }
}

// Backup profile
function backupProfile(profile) {
  const date = new Date().toISOString().split('T')[0];
  const backupFile = path.join(BACKUP_DIR, `profile-${date}.json`);

  try {
    fs.writeFileSync(backupFile, JSON.stringify(profile, null, 2));

    // Keep only last 30 days of backups
    const files = fs.readdirSync(BACKUP_DIR);
    if (files.length > 30) {
      files.sort().slice(0, -30).forEach(file => {
        fs.unlinkSync(path.join(BACKUP_DIR, file));
      });
    }

    return true;
  } catch (error) {
    console.error('Error backing up profile:', error.message);
    return false;
  }
}

// Calculate streak
function calculateStreak(profile) {
  const lastSession = new Date(profile.progress.last_session);
  const now = new Date();
  const daysDiff = Math.floor((now - lastSession) / (1000 * 60 * 60 * 24));

  if (daysDiff === 0) {
    // Same day
    return profile.progress.streak_days;
  } else if (daysDiff === 1) {
    // Next day - increment streak
    return profile.progress.streak_days + 1;
  } else {
    // Streak broken
    return 0;
  }
}

// Add session to profile
function addSession(profile, sessionData) {
  const session = {
    date: new Date().toISOString(),
    duration: sessionData.duration || 0,
    activity: sessionData.activity || 'general',
    completed: sessionData.completed !== false,
    xp_earned: sessionData.xp_earned || 0,
    details: sessionData.details || {}
  };

  profile.sessions.push(session);
  profile.progress.last_session = session.date;
  profile.progress.total_study_time += session.duration;
  profile.progress.xp_points += session.xp_earned;
  profile.progress.streak_days = calculateStreak(profile);

  // Limit sessions array to last 100
  if (profile.sessions.length > 100) {
    profile.sessions = profile.sessions.slice(-100);
  }

  return profile;
}

// Get recommended next activity
function getRecommendedActivity(profile) {
  const lastSession = new Date(profile.progress.last_session);
  const now = new Date();
  const hoursSince = (now - lastSession) / (1000 * 60 * 60);

  // If current lesson not completed
  if (profile.progress.current_lesson > profile.progress.lessons_completed) {
    return {
      type: 'lesson',
      name: `Lesson ${profile.progress.current_lesson}`,
      reason: 'Continue your current lesson'
    };
  }

  // If haven't practiced today
  if (hoursSince > 12) {
    return {
      type: 'pronunciation',
      name: 'Accent Practice',
      reason: 'Daily pronunciation keeps skills sharp'
    };
  }

  // Check vocabulary needs
  if (profile.progress.vocabulary_learned < profile.progress.lessons_completed * 20) {
    return {
      type: 'vocabulary',
      name: 'Vocabulary Building',
      reason: 'Expand your word bank'
    };
  }

  // Default to next lesson
  return {
    type: 'lesson',
    name: `Lesson ${profile.progress.current_lesson + 1}`,
    reason: 'Continue your learning path'
  };
}

// CLI Commands
const commands = {
  // Get profile info
  get: () => {
    const profile = loadProfile();
    if (!profile) {
      console.log(JSON.stringify({ exists: false }));
      return;
    }
    console.log(JSON.stringify({ exists: true, profile }));
  },

  // Create new profile
  create: (userData) => {
    const data = userData ? JSON.parse(userData) : {};
    const profile = createDefaultProfile(data);
    saveProfile(profile);
    backupProfile(profile);
    console.log(JSON.stringify({ success: true, profile }));
  },

  // Update profile
  update: (updates) => {
    const profile = loadProfile();
    if (!profile) {
      console.log(JSON.stringify({ error: 'Profile not found' }));
      return;
    }

    const data = JSON.parse(updates);
    Object.assign(profile, data);
    saveProfile(profile);
    console.log(JSON.stringify({ success: true, profile }));
  },

  // Add session
  session: (sessionData) => {
    const profile = loadProfile();
    if (!profile) {
      console.log(JSON.stringify({ error: 'Profile not found' }));
      return;
    }

    const data = JSON.parse(sessionData);
    addSession(profile, data);
    saveProfile(profile);
    backupProfile(profile);
    console.log(JSON.stringify({ success: true, profile }));
  },

  // Get recommendation
  recommend: () => {
    const profile = loadProfile();
    if (!profile) {
      console.log(JSON.stringify({ error: 'Profile not found' }));
      return;
    }

    const recommendation = getRecommendedActivity(profile);
    console.log(JSON.stringify(recommendation));
  },

  // Get stats
  stats: () => {
    const profile = loadProfile();
    if (!profile) {
      console.log(JSON.stringify({ error: 'Profile not found' }));
      return;
    }

    const stats = {
      level: profile.user.current_level,
      streak: profile.progress.streak_days,
      lessons_completed: profile.progress.lessons_completed,
      vocabulary: profile.progress.vocabulary_learned,
      total_time: profile.progress.total_study_time,
      xp: profile.progress.xp_points,
      last_session: profile.progress.last_session,
      sessions_count: profile.sessions.length
    };

    console.log(JSON.stringify(stats));
  },

  // Backup
  backup: () => {
    const profile = loadProfile();
    if (!profile) {
      console.log(JSON.stringify({ error: 'Profile not found' }));
      return;
    }

    const success = backupProfile(profile);
    console.log(JSON.stringify({ success }));
  }
};

// Main execution
const [,, command, ...args] = process.argv;

if (!command || !commands[command]) {
  console.error('Usage: progress-manager.js <command> [args]');
  console.error('Commands: get, create, update, session, recommend, stats, backup');
  process.exit(1);
}

commands[command](...args);
