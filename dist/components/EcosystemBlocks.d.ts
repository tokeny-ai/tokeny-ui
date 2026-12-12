export interface WorkspaceSpaceItem {
    id: string;
    name: string;
    kind: 'personal' | 'team';
    roleLabel?: string;
    memberCount?: number;
    linked?: boolean;
}
export interface SpaceSwitcherProps {
    spaces: WorkspaceSpaceItem[];
    activeId: string;
    onSelect: (id: string) => void;
    onCreateTeam?: () => void;
    compact?: boolean;
    className?: string;
}
export declare function SpaceSwitcher({ spaces, activeId, onSelect, onCreateTeam, compact, className, }: SpaceSwitcherProps): import("react").JSX.Element | null;
export interface QuotaPromptCardProps {
    open: boolean;
    /** CE zero-commercial-noise invariant: when true, the card never renders. */
    communityEdition?: boolean;
    title?: string;
    message: string;
    rechargeUrl?: string;
    onRecharge?: () => void;
    onConfigureByok?: () => void;
    onSwitchOffline?: () => void;
    onClose: () => void;
    testId?: string;
    rechargeTestId?: string;
    className?: string;
}
export declare function QuotaPromptCard({ open, communityEdition, title, message, rechargeUrl, onRecharge, onConfigureByok, onSwitchOffline, onClose, testId, rechargeTestId, className, }: QuotaPromptCardProps): import("react").JSX.Element | null;
export interface SsoLoginGateProps {
    productName: string;
    tagline?: string;
    benefits?: string[];
    ssoEnabled?: boolean;
    providerName?: string;
    onSsoLogin?: () => void;
    onLocalSubmit?: (payload: {
        mode: 'login' | 'register';
        email: string;
        password: string;
        displayName?: string;
    }) => Promise<void> | void;
    onAutoLogin?: () => Promise<void> | void;
    autoLoginLabel?: string;
    onBackHome?: () => void;
    themeMode?: 'light' | 'dark';
    onToggleTheme?: () => void;
    testId?: string;
    className?: string;
}
export declare function SsoLoginGate({ productName, tagline, benefits, ssoEnabled, providerName, onSsoLogin, onLocalSubmit, onAutoLogin, autoLoginLabel, onBackHome, themeMode, onToggleTheme, testId, className, }: SsoLoginGateProps): import("react").JSX.Element;
export interface MemberCandidate {
    id: string;
    name: string;
    email?: string;
    avatarUrl?: string;
    currentRole?: string;
}
export interface MemberPickerProps {
    onSearch: (query: string) => Promise<MemberCandidate[]> | MemberCandidate[];
    onAdd: (member: MemberCandidate, role: string) => Promise<boolean | void> | boolean | void;
    roleOptions?: Array<{
        value: string;
        label: string;
    }>;
    defaultRole?: string;
    title?: string;
    placeholder?: string;
    className?: string;
}
export declare function MemberPicker({ onSearch, onAdd, roleOptions, defaultRole, title, placeholder, className, }: MemberPickerProps): import("react").JSX.Element;
export interface InviteLinkItem {
    id: string;
    url: string;
    roleLabel: string;
    expiresLabel: string;
    usedCount?: number;
    maxUses?: number;
}
export interface InviteLinkPanelProps {
    links: InviteLinkItem[];
    onCreateLink?: (options: {
        role: string;
        expiresInDays: number;
    }) => void;
    onRevokeLink?: (id: string) => void;
    roleOptions?: Array<{
        value: string;
        label: string;
    }>;
    className?: string;
}
export declare function InviteLinkPanel({ links, onCreateLink, onRevokeLink, roleOptions, className, }: InviteLinkPanelProps): import("react").JSX.Element;
export type NotificationCategory = 'system' | 'mention' | 'approval' | 'comment';
export interface NotificationItem {
    id: string;
    title: string;
    description?: string;
    category: NotificationCategory;
    time: string;
    read: boolean;
    actor?: string;
}
export interface NotificationCenterProps {
    items: NotificationItem[];
    onToggleRead?: (id: string, read: boolean) => void;
    onMarkAllRead?: () => void;
    onUndoMarkAllRead?: (ids: string[]) => void;
    onItemClick?: (item: NotificationItem) => void;
    onRefresh?: () => void;
    className?: string;
}
export declare function NotificationCenter({ items, onToggleRead, onMarkAllRead, onUndoMarkAllRead, onItemClick, onRefresh, className, }: NotificationCenterProps): import("react").JSX.Element;
