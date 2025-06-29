// utils/cn.js

// ✅ Import clsx — a tiny utility for constructing className strings conditionally
import { clsx } from 'clsx';

/**
 * cn — A simple helper to build className strings
 *
 * Usage:
 *  cn('base', condition && 'conditional', ['array', 'of', 'classes'])
 *
 * It ignores false, undefined, null — only includes truthy values.
 * Cleaner than manual template strings.
 */
export const cn = (...args) => clsx(...args);
