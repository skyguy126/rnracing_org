export const RN_MODE_COOKIE = 'rnracing-rn-mode';
export const RN_MODE_EVENT = 'rn-mode-change';

export type RnModeChangeDetail = { enabled: boolean };

export function isRnModeEnabled(cookieString = typeof document !== 'undefined' ? document.cookie : ''): boolean {
	const match = cookieString.match(new RegExp(`(?:^|; )${RN_MODE_COOKIE}=([^;]*)`));
	return match ? decodeURIComponent(match[1]) === '1' : false;
}
