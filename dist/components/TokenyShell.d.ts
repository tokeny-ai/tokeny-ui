import { type ReactNode } from 'react';
export declare function TokenyLogoMark({ size, className }: {
    size?: number;
    className?: string;
}): import("react").JSX.Element;
export declare const TOKENY_MEMBERSHIP_URL = "https://tokeny-ai.com/membership";
export declare const TOKENY_SITE_URL = "https://tokeny-ai.com";
export declare const TOKENY_SSO_URL = "https://tokeny-ai.com/auth/sso";
export declare const DEFAULT_POINTS_PER_CREDIT = 100;
/** 脱敏内部合成 SSO 邮箱（*@sso.tokeny.local），防止内部标识泄露到前端 */
export declare function formatDisplayEmail(email?: string | null, fallback?: string): string;
/** Tokeny 账本内部以 points 存储（100 points = 1 credit），UI 统一换算展示 */
export declare function formatTokenyCredits(points: number | undefined | null, pointsPerCredit?: number | undefined): string;
export interface TokenyAppItem {
    id: string;
    name: string;
    nameEn?: string;
    description: string;
    href?: string;
}
export declare const TOKENY_ECOSYSTEM_APPS: TokenyAppItem[];
export declare function AppSwitcher({ current, apps, align, className, onSelect, }: {
    current?: string;
    apps?: TokenyAppItem[];
    align?: 'start' | 'end';
    className?: string;
    onSelect?: (app: TokenyAppItem) => void;
}): import("react").JSX.Element;
export interface CreditsPillProps {
    points?: number | null;
    /** 若为 1 则按原始值展示；默认 1（若传入账本 points 可传 100 换算为 credits） */
    pointsPerCredit?: number;
    lowThreshold?: number;
    href?: string;
    onClick?: () => void;
    testId?: string;
    className?: string;
}
export declare function CreditsPill({ points, pointsPerCredit, lowThreshold, href, onClick, testId, className, }: CreditsPillProps): import("react").JSX.Element;
export interface TokenyUserMenuProps {
    user?: {
        displayName?: string | null;
        email?: string | null;
        avatarUrl?: string | null;
        role?: string | null;
    } | null;
    isGuest?: boolean;
    loginHref?: string;
    membershipUrl?: string;
    onLogin?: () => void;
    onOpenAdmin?: () => void;
    onLogout?: () => Promise<void> | void;
    extraItems?: Array<{
        key: string;
        label: string;
        icon?: ReactNode;
        onClick: () => void;
    }>;
    testId?: string;
    className?: string;
}
/** 全矩阵统一账号下拉菜单（自动脱敏 *@sso.tokeny.local，支持访客登录态与企业管理入口） */
export declare function TokenyUserMenu({ user, isGuest, loginHref, membershipUrl, onLogin, onOpenAdmin, onLogout, extraItems, testId, className, }: TokenyUserMenuProps): import("react").JSX.Element;
export declare function UserPill({ name, email, avatarSrc, onClick, }: {
    name: string;
    email?: string;
    avatarSrc?: string;
    onClick?: () => void;
}): import("react").JSX.Element;
export declare function LandingHeader({ productName, productNameEn, currentApp, nav, onLogin, onPrimaryAction, primaryLabel, }: {
    productName: string;
    productNameEn?: string;
    currentApp?: string;
    nav?: Array<{
        label: string;
        href: string;
    }>;
    onLogin?: () => void;
    onPrimaryAction?: () => void;
    primaryLabel?: string;
}): import("react").JSX.Element;
export interface WorkspaceNavItem {
    id: string;
    label: string;
    icon?: ReactNode;
    badge?: ReactNode;
    disabled?: boolean;
}
export declare function WorkspaceShell({ productName, currentApp, createLabel, onCreate, nav, activeNavId, onNavChange, topbarLeft, topbarRight, railFooter, children, className, }: {
    productName: string;
    currentApp?: string;
    createLabel?: string;
    onCreate?: () => void;
    nav: WorkspaceNavItem[];
    activeNavId: string;
    onNavChange?: (id: string) => void;
    topbarLeft?: ReactNode;
    topbarRight?: ReactNode;
    railFooter?: ReactNode;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function EditorShell({ documentTitle, onBack, toolbar, aiOpen, onToggleAi, aiPanel, points, userName, statusLeft, statusRight, canvasDark, children, className, }: {
    documentTitle: ReactNode;
    onBack?: () => void;
    toolbar?: ReactNode;
    aiOpen?: boolean;
    onToggleAi?: () => void;
    aiPanel?: ReactNode;
    points?: number;
    userName?: string;
    statusLeft?: ReactNode;
    statusRight?: ReactNode;
    canvasDark?: boolean;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
