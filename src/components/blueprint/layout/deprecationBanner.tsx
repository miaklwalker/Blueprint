import React, { useSyncExternalStore } from "react";
import { Anchor, Box, CloseButton, Text } from "@mantine/core";

export const DEPRECATION_BANNER_HEIGHT = 28;
const NEW_APP_URL = "https://blueprintseedanalyzer.app";
const STORAGE_KEY = "blueprint-deprecation-banner-dismissed";

const listeners = new Set<() => void>();
let dismissedFallback = false;

function readDismissed() {
    try {
        return sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
        return false;
    }
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

function dismissBanner() {
    try {
        sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
        // storage unavailable: still hide for this page view
    }
    dismissedFallback = true;
    listeners.forEach(listener => listener());
}

const getSnapshot = () => dismissedFallback || readDismissed();

/** Whether the deprecation banner is visible (not dismissed this session). */
export function useDeprecationBannerVisible() {
    return !useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/** Header height to add for the banner: 0 once dismissed. */
export function useDeprecationBannerHeight() {
    return useDeprecationBannerVisible() ? DEPRECATION_BANNER_HEIGHT : 0;
}

export default function DeprecationBanner() {
    const visible = useDeprecationBannerVisible();
    if (!visible) return null;

    const link = (
        <Anchor href={NEW_APP_URL} target="_blank" rel="noopener" c="white" fw={700} underline="always" inherit>
            blueprintseedanalyzer.app
        </Anchor>
    );

    return (
        <Box
            role="status"
            h={DEPRECATION_BANNER_HEIGHT}
            bg="red.8"
            c="white"
            pl="sm"
            pr={36}
            pos="relative"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
        >
            <Text size="xs" ta="center" truncate visibleFrom="lg">
                This version of Blueprint will no longer receive updates, but it's not going anywhere, so feel free to keep using it. Try the new version of Blueprint: {link}
            </Text>
            <Text size="xs" ta="center" truncate visibleFrom="sm" hiddenFrom="lg">
                No more updates here, but it's not going anywhere. Try the new version: {link}
            </Text>
            <Text size="xs" ta="center" truncate hiddenFrom="sm">
                Still usable, no updates. Try {link}
            </Text>
            <CloseButton
                aria-label="Dismiss banner"
                size="sm"
                variant="transparent"
                c="white"
                onClick={dismissBanner}
                pos="absolute"
                right={8}
                top="50%"
                style={{ transform: 'translateY(-50%)' }}
            />
        </Box>
    );
}
