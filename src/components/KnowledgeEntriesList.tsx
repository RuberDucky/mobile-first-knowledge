import { MoreVertical, Edit, Trash2, Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { KnowledgeEntry } from '@/types';
import { formatDistanceToNow } from 'date-fns';

interface KnowledgeEntriesListProps {
    entries: KnowledgeEntry[];
    loading: boolean;
    onEdit: (entry: KnowledgeEntry) => void;
    onDelete: (id: string) => void;
    searchQuery: string;
}

export function KnowledgeEntriesList({
    entries,
    loading,
    onEdit,
    onDelete,
    searchQuery,
}: KnowledgeEntriesListProps) {
    if (loading) {
        return (
            <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                    <Card key={i} className="animate-pulse">
                        <CardHeader className="pb-3">
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        </CardHeader>
                        <CardContent>
                            <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                            <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        );
    }

    if (entries.length === 0) {
        return (
            <div className="text-center py-12">
                <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Tag className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {searchQuery
                        ? 'No entries found'
                        : 'No knowledge entries yet'}
                </h3>
                <p className="text-gray-500 mb-6">
                    {searchQuery
                        ? `No entries match "${searchQuery}". Try a different search term.`
                        : 'Get started by creating your first knowledge entry.'}
                </p>
            </div>
        );
    }

    const handleDelete = (id: string, title: string) => {
        if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
            onDelete(id);
        }
    };

    return (
        <div className="space-y-4">
            {entries.map((entry) => (
                <Card
                    key={entry.id}
                    className="hover:shadow-md transition-shadow duration-200 touch-manipulation"
                    data-testid="knowledge-entry"
                >
                    <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-gray-900 truncate">
                                    {entry.title}
                                </h3>
                                <div className="flex items-center space-x-4 mt-1">
                                    <div className="flex items-center text-sm text-gray-500">
                                        <Tag className="h-3 w-3 mr-1" />
                                        <span>{entry.category}</span>
                                    </div>
                                    <div className="flex items-center text-sm text-gray-500">
                                        <Calendar className="h-3 w-3 mr-1" />
                                        <span>
                                            {formatDistanceToNow(
                                                new Date(entry.createdAt),
                                                { addSuffix: true },
                                            )}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 w-8 p-0 ml-2"
                                    >
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem
                                        onClick={() => onEdit(entry)}
                                        className="cursor-pointer"
                                    >
                                        <Edit className="h-4 w-4 mr-2" />
                                        Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onClick={() =>
                                            handleDelete(entry.id, entry.title)
                                        }
                                        className="cursor-pointer text-red-600 focus:text-red-600"
                                    >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Delete
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <p className="text-gray-600 text-sm leading-relaxed mb-3">
                            {entry.description}
                        </p>

                        {entry.imageUrl && (
                            <div className="mt-3">
                                <img
                                    src={entry.imageUrl}
                                    alt={entry.title}
                                    className="w-full h-48 sm:h-32 object-cover rounded-lg border"
                                    loading="lazy"
                                />
                            </div>
                        )}
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
