export interface KnowledgeEntry {
    id: string;
    title: string;
    description: string;
    imageUrl?: string;
    category: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateKnowledgeEntryRequest {
    title: string;
    description: string;
    imageUrl?: string;
    category: string;
}

export interface UpdateKnowledgeEntryRequest {
    title?: string;
    description?: string;
    imageUrl?: string;
    category?: string;
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
}

export type KnowledgeCategory =
    | 'Safety'
    | 'Quality'
    | 'Maintenance'
    | 'Operations'
    | 'Training'
    | 'Other';

export interface FormData {
    title: string;
    description: string;
    category: KnowledgeCategory;
    image?: FileList;
}
