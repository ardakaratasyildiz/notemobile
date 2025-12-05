import AsyncStorage from '@react-native-async-storage/async-storage';
import {Note} from '../types';

const NOTES_KEY = '@notes';

export const storageService = {
  async getNotes(): Promise<Note[]> {
    try {
      const notesJson = await AsyncStorage.getItem(NOTES_KEY);
      if (notesJson) {
        const notes = JSON.parse(notesJson);
        return notes.map((note: any) => ({
          ...note,
          createdAt: new Date(note.createdAt),
          updatedAt: new Date(note.updatedAt),
        }));
      }
      return [];
    } catch (error) {
      console.error('Error loading notes:', error);
      return [];
    }
  },

  async saveNote(note: Note): Promise<void> {
    try {
      const notes = await this.getNotes();
      const existingIndex = notes.findIndex(n => n.id === note.id);

      if (existingIndex >= 0) {
        notes[existingIndex] = note;
      } else {
        notes.unshift(note);
      }

      await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch (error) {
      console.error('Error saving note:', error);
      throw error;
    }
  },

  async deleteNote(noteId: string): Promise<void> {
    try {
      const notes = await this.getNotes();
      const filteredNotes = notes.filter(n => n.id !== noteId);
      await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(filteredNotes));
    } catch (error) {
      console.error('Error deleting note:', error);
      throw error;
    }
  },

  async togglePin(noteId: string): Promise<void> {
    try {
      const notes = await this.getNotes();
      const note = notes.find(n => n.id === noteId);
      if (note) {
        note.isPinned = !note.isPinned;
        note.updatedAt = new Date();
        await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
      }
    } catch (error) {
      console.error('Error toggling pin:', error);
      throw error;
    }
  },

  async searchNotes(query: string): Promise<Note[]> {
    try {
      const notes = await this.getNotes();
      const lowercaseQuery = query.toLowerCase();
      return notes.filter(
        note =>
          note.title.toLowerCase().includes(lowercaseQuery) ||
          note.content.toLowerCase().includes(lowercaseQuery) ||
          note.tags?.some(tag => tag.toLowerCase().includes(lowercaseQuery)),
      );
    } catch (error) {
      console.error('Error searching notes:', error);
      return [];
    }
  },

  async getNotesByCategory(category: string): Promise<Note[]> {
    try {
      const notes = await this.getNotes();
      return notes.filter(note => note.category === category);
    } catch (error) {
      console.error('Error getting notes by category:', error);
      return [];
    }
  },

  async getCategories(): Promise<string[]> {
    try {
      const notes = await this.getNotes();
      const categories = new Set<string>();
      notes.forEach(note => {
        if (note.category) {
          categories.add(note.category);
        }
      });
      return Array.from(categories);
    } catch (error) {
      console.error('Error getting categories:', error);
      return [];
    }
  },
};
