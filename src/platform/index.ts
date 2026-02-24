/**
 * Platform Detection and Utilities
 * Central module for all platform-specific code.
 */

import * as path from 'path';

export const PLATFORM = process.platform;

export function isWindows(): boolean {
  return PLATFORM === 'win32';
}

export function isMacOS(): boolean {
  return PLATFORM === 'darwin';
}

export function isLinux(): boolean {
  return PLATFORM === 'linux';
}

export function isUnix(): boolean {
  return isMacOS() || isLinux();
}

/**
 * Check if a path is the filesystem root
 * Works on both Unix (/) and Windows (C:\)
 */
export function isPathRoot(filepath: string): boolean {
  const parsed = path.parse(filepath);
  return parsed.root === filepath;
}

/**
 * Print a warning if running on native Windows (win32).
 * OMC requires tmux which is unavailable on native Windows.
 * Returns true if on win32.
 */
export function warnIfWin32(): boolean {
  if (PLATFORM !== 'win32') return false;

  console.warn(
    '\n' +
    '================================================================\n' +
    '  WARNING: oh-my-claudecode is not supported on native Windows\n' +
    '================================================================\n' +
    '\n' +
    '  OMC requires tmux, which is not available on Windows.\n' +
    '  Native win32 support issues will not be accepted.\n' +
    '\n' +
    '  Supported platforms:\n' +
    '    - Linux (recommended)\n' +
    '    - macOS\n' +
    '    - WSL2 (Windows Subsystem for Linux)\n' +
    '\n' +
    '================================================================\n'
  );
  return true;
}

// Re-exports
export * from './process-utils.js';
