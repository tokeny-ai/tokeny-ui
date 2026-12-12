import { type ReactNode } from 'react';
import { type DropdownMenuItem } from './Overlay';
export interface ResourceCardProps {
    title: string;
    subtitle?: string;
    updatedAt?: string;
    badge?: ReactNode;
    thumbnail?: ReactNode;
    starred?: boolean;
    onToggleStar?: () => void;
    onOpen?: () => void;
    menuItems?: DropdownMenuItem[];
    footerExtra?: ReactNode;
    selected?: boolean;
    className?: string;
}
export declare function ResourceCard({ title, subtitle, updatedAt, badge, thumbnail, starred, onToggleStar, onOpen, menuItems, footerExtra, selected, className, }: ResourceCardProps): import("react").JSX.Element;
export interface TemplateGalleryItem {
    id: string;
    name: string;
    category: string;
    description?: string;
    tags?: string[];
    badge?: string;
    preview?: ReactNode;
}
export interface TemplateGalleryProps {
    templates: TemplateGalleryItem[];
    activeId?: string;
    onSelect: (template: TemplateGalleryItem) => void;
    onPreview?: (template: TemplateGalleryItem) => void;
    searchable?: boolean;
    columns?: 2 | 3 | 4;
    emptyText?: string;
    className?: string;
}
export declare function TemplateGallery({ templates, activeId, onSelect, onPreview, searchable, columns, emptyText, className, }: TemplateGalleryProps): import("react").JSX.Element;
export interface KanbanCardItem {
    id: string;
    title: string;
    description?: string;
    tag?: string;
    tagTone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
    dueText?: string;
    assignee?: string;
    meta?: ReactNode;
}
export interface KanbanColumnData<T extends KanbanCardItem = KanbanCardItem> {
    id: string;
    title: string;
    color?: string;
    canAdd?: boolean;
    items: T[];
}
export interface KanbanBoardProps<T extends KanbanCardItem = KanbanCardItem> {
    columns: KanbanColumnData<T>[];
    onMoveCard?: (cardId: string, fromColumnId: string, toColumnId: string) => void;
    onAddCard?: (columnId: string, title: string) => void;
    onCardClick?: (card: T, columnId: string) => void;
    renderCard?: (card: T, columnId: string) => ReactNode;
    className?: string;
}
export declare function KanbanBoard<T extends KanbanCardItem = KanbanCardItem>({ columns, onMoveCard, onAddCard, onCardClick, renderCard, className, }: KanbanBoardProps<T>): import("react").JSX.Element;
