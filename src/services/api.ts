import axios from 'axios';
import type {
    KnowledgeEntry,
    CreateKnowledgeEntryRequest,
    UpdateKnowledgeEntryRequest,
} from '../types';

const API_BASE_URL = 'http://localhost:3001';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add request interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
    },
);

export const knowledgeService = {
    // Get all knowledge entries
    async getEntries(): Promise<KnowledgeEntry[]> {
        try {
            const response = await api.get('/knowledge-entries');
            return response.data;
        } catch (error) {
            throw new Error('Failed to fetch knowledge entries');
        }
    },

    // Get a single knowledge entry by ID
    async getEntry(id: string): Promise<KnowledgeEntry> {
        try {
            const response = await api.get(`/knowledge-entries/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(`Failed to fetch knowledge entry with id: ${id}`);
        }
    },

    // Create a new knowledge entry
    async createEntry(
        entryData: CreateKnowledgeEntryRequest,
    ): Promise<KnowledgeEntry> {
        try {
            const newEntry = {
                ...entryData,
                id: Date.now().toString(), // Simple ID generation for demo
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            const response = await api.post('/knowledge-entries', newEntry);
            return response.data;
        } catch (error) {
            throw new Error('Failed to create knowledge entry');
        }
    },

    // Update an existing knowledge entry
    async updateEntry(
        id: string,
        entryData: UpdateKnowledgeEntryRequest,
    ): Promise<KnowledgeEntry> {
        try {
            const updateData = {
                ...entryData,
                updatedAt: new Date().toISOString(),
            };

            const response = await api.patch(
                `/knowledge-entries/${id}`,
                updateData,
            );
            return response.data;
        } catch (error) {
            throw new Error(`Failed to update knowledge entry with id: ${id}`);
        }
    },

    // Delete a knowledge entry
    async deleteEntry(id: string): Promise<void> {
        try {
            await api.delete(`/knowledge-entries/${id}`);
        } catch (error) {
            throw new Error(`Failed to delete knowledge entry with id: ${id}`);
        }
    },

    // Search entries by title or description
    async searchEntries(query: string): Promise<KnowledgeEntry[]> {
        try {
            const response = await api.get('/knowledge-entries');
            const entries: KnowledgeEntry[] = response.data;

            if (!query.trim()) return entries;

            return entries.filter(
                (entry) =>
                    entry.title.toLowerCase().includes(query.toLowerCase()) ||
                    entry.description
                        .toLowerCase()
                        .includes(query.toLowerCase()) ||
                    entry.category.toLowerCase().includes(query.toLowerCase()),
            );
        } catch (error) {
            throw new Error('Failed to search knowledge entries');
        }
    },

    // Filter entries by category
    async getEntriesByCategory(category: string): Promise<KnowledgeEntry[]> {
        try {
            const response = await api.get('/knowledge-entries');
            const entries: KnowledgeEntry[] = response.data;

            if (!category || category === 'All') return entries;

            return entries.filter(
                (entry) =>
                    entry.category.toLowerCase() === category.toLowerCase(),
            );
        } catch (error) {
            throw new Error('Failed to filter knowledge entries by category');
        }
    },
};

// Utility function to simulate image upload (for demo purposes)
export const uploadImage = async (file: File): Promise<string> => {
    // In a real application, you would upload to a cloud service like AWS S3, Cloudinary, etc.
    // For demo purposes, we'll return a placeholder URL based on file name
    console.log('Uploading file:', file.name);
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(
                `https://images.unsplash.com/photo-${Date.now()}?w=400&h=300&fit=crop`,
            );
        }, 1000);
    });
};

export default api;
