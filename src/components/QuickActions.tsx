import { useState } from 'react';
import {
    Camera,
    FileText,
    Wrench,
    Shield,
    AlertTriangle,
    BookOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { KnowledgeCategory } from '@/types';

interface QuickActionsProps {
    onQuickAdd: (category: KnowledgeCategory, title: string) => void;
}

const quickActionTemplates = [
    {
        category: 'Safety' as KnowledgeCategory,
        icon: Shield,
        title: 'Safety Incident',
        description: 'Report safety issue or document procedure',
        color: 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100',
    },
    {
        category: 'Maintenance' as KnowledgeCategory,
        icon: Wrench,
        title: 'Maintenance Log',
        description: 'Document equipment maintenance',
        color: 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100',
    },
    {
        category: 'Quality' as KnowledgeCategory,
        icon: AlertTriangle,
        title: 'Quality Issue',
        description: 'Report quality concern or improvement',
        color: 'bg-yellow-50 border-yellow-200 text-yellow-700 hover:bg-yellow-100',
    },
    {
        category: 'Training' as KnowledgeCategory,
        icon: BookOpen,
        title: 'Training Note',
        description: 'Document learning or procedure',
        color: 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100',
    },
];

export function QuickActions({ onQuickAdd }: QuickActionsProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleQuickAdd = (category: KnowledgeCategory, title: string) => {
        onQuickAdd(category, title);
        setIsExpanded(false);
    };

    if (!isExpanded) {
        return (
            <div className="fixed bottom-4 right-4 z-50">
                <Button
                    onClick={() => setIsExpanded(true)}
                    size="lg"
                    className="rounded-full h-14 w-14 shadow-lg hover:shadow-xl transition-shadow"
                >
                    <Camera className="h-6 w-6" />
                </Button>
            </div>
        );
    }

    return (
        <div className="fixed bottom-4 right-4 z-50">
            <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-4 mb-4 w-80 max-w-[calc(100vw-2rem)]">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-900">Quick Add</h3>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsExpanded(false)}
                        className="h-6 w-6 p-0"
                    >
                        ×
                    </Button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    {quickActionTemplates.map((template) => {
                        const IconComponent = template.icon;
                        return (
                            <Button
                                key={template.category}
                                variant="outline"
                                onClick={() =>
                                    handleQuickAdd(
                                        template.category,
                                        template.title,
                                    )
                                }
                                className={`flex flex-col items-center p-3 h-auto ${template.color}`}
                            >
                                <IconComponent className="h-5 w-5 mb-1" />
                                <span className="text-xs font-medium">
                                    {template.title}
                                </span>
                            </Button>
                        );
                    })}
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200">
                    <Button
                        variant="outline"
                        onClick={() => {
                            onQuickAdd('Other', 'New Entry');
                            setIsExpanded(false);
                        }}
                        className="w-full flex items-center justify-center"
                    >
                        <FileText className="h-4 w-4 mr-2" />
                        Custom Entry
                    </Button>
                </div>
            </div>

            <Button
                onClick={() => setIsExpanded(false)}
                size="lg"
                variant="secondary"
                className="rounded-full h-14 w-14 shadow-lg"
            >
                ×
            </Button>
        </div>
    );
}
