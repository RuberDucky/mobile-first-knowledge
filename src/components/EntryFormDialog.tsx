import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { KnowledgeEntry, KnowledgeCategory } from '@/types';

const formSchema = z.object({
    title: z
        .string()
        .min(1, 'Title is required')
        .max(100, 'Title must be less than 100 characters'),
    description: z
        .string()
        .min(1, 'Description is required')
        .max(500, 'Description must be less than 500 characters'),
    category: z.enum([
        'Safety',
        'Quality',
        'Maintenance',
        'Operations',
        'Training',
        'Other',
    ]),
    imageUrl: z
        .string()
        .optional()
        .refine((val) => {
            if (!val || val === '') return true;
            try {
                new URL(val);
                return true;
            } catch {
                return false;
            }
        }, 'Please enter a valid URL'),
});

type FormData = z.infer<typeof formSchema>;

interface EntryFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    entry?: KnowledgeEntry | null;
    onSave: (
        id: string,
        data: any,
    ) => Promise<void> | ((data: any) => Promise<void>);
    onCancel: () => void;
}

export function EntryFormDialog({
    open,
    onOpenChange,
    entry,
    onSave,
    onCancel,
}: EntryFormDialogProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: '',
            description: '',
            category: 'Other',
            imageUrl: '',
        },
    });

    // Reset form when entry changes or dialog opens/closes
    useEffect(() => {
        if (open) {
            if (entry) {
                form.reset({
                    title: entry.title,
                    description: entry.description,
                    category: entry.category as KnowledgeCategory,
                    imageUrl: entry.imageUrl || '',
                });
            } else {
                form.reset({
                    title: '',
                    description: '',
                    category: 'Other',
                    imageUrl: '',
                });
            }
        }
    }, [open, entry, form]);

    const onSubmit = async (data: FormData) => {
        try {
            setIsSubmitting(true);

            const submitData = {
                title: data.title,
                description: data.description,
                category: data.category,
                imageUrl: data.imageUrl || undefined,
            };

            if (entry) {
                await (onSave as (id: string, data: any) => Promise<void>)(
                    entry.id,
                    submitData,
                );
            } else {
                await (onSave as (data: any) => Promise<void>)(submitData);
            }
        } catch (error) {
            console.error('Failed to save entry:', error);
            alert('Failed to save entry. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        form.reset();
        onCancel();
    };

    const categories: KnowledgeCategory[] = [
        'Safety',
        'Quality',
        'Maintenance',
        'Operations',
        'Training',
        'Other',
    ];

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center justify-between">
                        {entry ? 'Edit Knowledge Entry' : 'Add Knowledge Entry'}
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleCancel}
                            className="h-6 w-6 p-0"
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-4"
                    >
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Title</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter title..."
                                            {...field}
                                            className="text-base"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Category</FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        value={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a category" />
                                            </SelectTrigger>
                                        </FormControl>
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
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Enter description..."
                                            className="min-h-[100px] text-base resize-none"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="imageUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image URL (optional)</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="https://example.com/image.jpg"
                                            {...field}
                                            className="text-base"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                    {field.value && (
                                        <div className="mt-2">
                                            <img
                                                src={field.value}
                                                alt="Preview"
                                                className="w-full h-32 object-cover rounded-lg border"
                                                onError={(e) => {
                                                    e.currentTarget.style.display =
                                                        'none';
                                                }}
                                            />
                                        </div>
                                    )}
                                </FormItem>
                            )}
                        />

                        <div className="flex flex-col sm:flex-row gap-2 pt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleCancel}
                                className="flex-1"
                                disabled={isSubmitting}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="flex-1"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                        Saving...
                                    </>
                                ) : entry ? (
                                    'Update Entry'
                                ) : (
                                    'Create Entry'
                                )}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
