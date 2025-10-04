import { useState, useEffect } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { KnowledgeEntriesList } from '@/components/KnowledgeEntriesList';
import { EntryFormDialog } from '@/components/EntryFormDialog';
import { ConnectionStatus } from '@/components/ConnectionStatus';
import { QuickActions } from '@/components/QuickActions';
import { knowledgeService } from '@/services/api';
import type { KnowledgeEntry, KnowledgeCategory } from '@/types';
import './App.css';

function App() {
    const [entries, setEntries] = useState<KnowledgeEntry[]>([]);
    const [filteredEntries, setFilteredEntries] = useState<KnowledgeEntry[]>(
        [],
    );
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingEntry, setEditingEntry] = useState<KnowledgeEntry | null>(
        null,
    );
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);

    // Monitor online status
    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    // Load initial data
    useEffect(() => {
        loadEntries();
    }, []);

    // Filter entries based on search and category
    useEffect(() => {
        let filtered = entries;

        if (searchQuery.trim()) {
            filtered = filtered.filter(
                (entry) =>
                    entry.title
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                    entry.description
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                    entry.category
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()),
            );
        }

        if (selectedCategory !== 'All') {
            filtered = filtered.filter(
                (entry) => entry.category === selectedCategory,
            );
        }

        setFilteredEntries(filtered);
    }, [entries, searchQuery, selectedCategory]);

    const loadEntries = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await knowledgeService.getEntries();
            setEntries(data);
            setLastSyncTime(new Date());
        } catch (err) {
            setError(
                'Failed to load knowledge entries. Please check your connection.',
            );
            console.error('Failed to load entries:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateEntry = async (entryData: any) => {
        try {
            const newEntry = await knowledgeService.createEntry(entryData);
            setEntries((prev) => [newEntry, ...prev]);
            setIsFormOpen(false);
            setLastSyncTime(new Date());
        } catch (err) {
            console.error('Failed to create entry:', err);
            throw err;
        }
    };

    const handleUpdateEntry = async (id: string, entryData: any) => {
        try {
            const updatedEntry = await knowledgeService.updateEntry(
                id,
                entryData,
            );
            setEntries((prev) =>
                prev.map((entry) => (entry.id === id ? updatedEntry : entry)),
            );
            setEditingEntry(null);
            setIsFormOpen(false);
            setLastSyncTime(new Date());
        } catch (err) {
            console.error('Failed to update entry:', err);
            throw err;
        }
    };

    const handleDeleteEntry = async (id: string) => {
        try {
            await knowledgeService.deleteEntry(id);
            setEntries((prev) => prev.filter((entry) => entry.id !== id));
            setLastSyncTime(new Date());
        } catch (err) {
            console.error('Failed to delete entry:', err);
            throw err;
        }
    };

    const handleEditEntry = (entry: KnowledgeEntry) => {
        setEditingEntry(entry);
        setIsFormOpen(true);
    };

    const handleQuickAdd = (category: KnowledgeCategory, title: string) => {
        setEditingEntry({
            id: '',
            title,
            description: '',
            category,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
        setIsFormOpen(true);
    };

    const categories: Array<KnowledgeCategory | 'All'> = [
        'All',
        'Safety',
        'Quality',
        'Maintenance',
        'Operations',
        'Training',
        'Other',
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
                <div className="max-w-4xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                            <h1 className="text-xl font-bold text-gray-900">
                                Knowledge Base
                            </h1>
                            <ConnectionStatus
                                isOnline={isOnline}
                                lastSyncTime={lastSyncTime || undefined}
                            />
                        </div>
                        <Button
                            onClick={() => setIsFormOpen(true)}
                            size="sm"
                            className="flex items-center space-x-1"
                        >
                            <Plus className="h-4 w-4" />
                            <span className="hidden sm:inline">Add Entry</span>
                        </Button>
                    </div>

                    {/* Search and Filter Bar */}
                    <div className="flex flex-col sm:flex-row gap-2">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Search entries..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <div className="flex items-center space-x-2">
                            <Filter className="h-4 w-4 text-gray-500" />
                            <Select
                                value={selectedCategory}
                                onValueChange={setSelectedCategory}
                            >
                                <SelectTrigger className="w-full sm:w-32">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((category) => (
                                        <SelectItem
                                            key={category}
                                            value={category}
                                        >
                                            {category}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-4xl mx-auto px-4 py-6">
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-800">{error}</p>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={loadEntries}
                            className="mt-2"
                        >
                            Retry
                        </Button>
                    </div>
                )}

                <KnowledgeEntriesList
                    entries={filteredEntries}
                    loading={loading}
                    onEdit={handleEditEntry}
                    onDelete={handleDeleteEntry}
                    searchQuery={searchQuery}
                />
            </main>

            {/* Entry Form Dialog */}
            <EntryFormDialog
                open={isFormOpen}
                onOpenChange={setIsFormOpen}
                entry={editingEntry}
                onSave={editingEntry ? handleUpdateEntry : handleCreateEntry}
                onCancel={() => {
                    setIsFormOpen(false);
                    setEditingEntry(null);
                }}
            />

            {/* Quick Actions Floating Button */}
            <QuickActions onQuickAdd={handleQuickAdd} />
        </div>
    );
}

export default App;
