import { type ReactNode } from 'react';
import type { Size, Tone } from '../lib/types';
export interface CalendarDateMeta {
    badge?: string;
    tone?: Tone;
    tooltip?: string;
}
export interface CalendarPreset {
    label: string;
    value: [string, string];
}
export declare function formatIsoDate(date: Date): string;
export declare function formatDisplayDate(iso: string | null | undefined): string;
export declare function parseFlexibleDate(raw: string): string | null;
export interface CalendarProps {
    value?: string | null;
    rangeStart?: string | null;
    rangeEnd?: string | null;
    hoverDate?: string | null;
    onHoverDate?: (iso: string | null) => void;
    onSelect: (iso: string) => void;
    monthCursor?: Date;
    onMonthCursorChange?: (next: Date) => void;
    minDate?: string;
    maxDate?: string;
    disabledDate?: (iso: string) => boolean;
    dateMeta?: (iso: string) => CalendarDateMeta | undefined;
    weekStartsOn?: 0 | 1;
    className?: string;
}
/**
 * 精致日历核心：
 * - 点击头部年份切换到 12 年面板（带翻十年按钮）
 * - 点击头部月份切换到 12 月面板
 * - 独立支持范围首尾高亮 + 悬停预览 + 节假日/补班角标 dateMeta
 */
export declare function Calendar({ value, rangeStart, rangeEnd, hoverDate, onHoverDate, onSelect, monthCursor, onMonthCursorChange, minDate, maxDate, disabledDate, dateMeta, weekStartsOn, className, }: CalendarProps): import("react").JSX.Element;
export interface DatePickerProps {
    label?: ReactNode;
    value?: string | null;
    defaultValue?: string | null;
    onChange?: (value: string | null) => void;
    placeholder?: string;
    size?: Size;
    clearable?: boolean;
    disabled?: boolean;
    hint?: ReactNode;
    error?: ReactNode;
    minDate?: string;
    maxDate?: string;
    disabledDate?: (iso: string) => boolean;
    dateMeta?: (iso: string) => CalendarDateMeta | undefined;
    weekStartsOn?: 0 | 1;
    ariaLabel?: string;
    className?: string;
}
/**
 * 日期选择器：支持直接输入日期（如 2026-12-12 或 2026/12/12）+ Portal 精致日历浮层。
 */
export declare function DatePicker({ label, value, defaultValue, onChange, placeholder, size, clearable, disabled, hint, error, minDate, maxDate, disabledDate, dateMeta, weekStartsOn, ariaLabel, className, }: DatePickerProps): import("react").JSX.Element;
export interface DateRangePickerProps {
    label?: ReactNode;
    value?: [string | null, string | null];
    defaultValue?: [string | null, string | null];
    onChange?: (range: [string | null, string | null]) => void;
    startPlaceholder?: string;
    endPlaceholder?: string;
    size?: Size;
    clearable?: boolean;
    disabled?: boolean;
    hint?: ReactNode;
    error?: ReactNode;
    minDate?: string;
    maxDate?: string;
    disabledDate?: (iso: string) => boolean;
    dateMeta?: (iso: string) => CalendarDateMeta | undefined;
    presets?: CalendarPreset[];
    weekStartsOn?: 0 | 1;
    className?: string;
}
/**
 * 日期范围选择器：支持直接输入起止日期 + 快捷预设 + 双月/悬停范围预览 + Portal 防裁切。
 */
export declare function DateRangePicker({ label, value, defaultValue, onChange, startPlaceholder, endPlaceholder, size, clearable, disabled, hint, error, minDate, maxDate, disabledDate, dateMeta, presets, weekStartsOn, className, }: DateRangePickerProps): import("react").JSX.Element;
export interface TimePickerProps {
    label?: ReactNode;
    value?: string | null;
    defaultValue?: string | null;
    onChange?: (value: string | null) => void;
    minuteStep?: number;
    size?: Size;
    clearable?: boolean;
    disabled?: boolean;
    hint?: ReactNode;
    error?: ReactNode;
    placeholder?: string;
    className?: string;
}
export declare function TimePicker({ label, value, defaultValue, onChange, minuteStep, size, clearable, disabled, hint, error, placeholder, className, }: TimePickerProps): import("react").JSX.Element;
