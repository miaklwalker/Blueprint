import React from "react";
import {useViewportSize} from "@mantine/hooks";
import {ActionIcon, AppShell, Box, Burger, Button, Center, Container, CopyButton, Group, NativeSelect, Title, Tooltip, useMantineColorScheme} from "@mantine/core";
import {IconMoon, IconSun} from "@tabler/icons-react";
import {useCardStore} from "../../../modules/state/store.ts";
import SearchSeedInput from "../../searchInput.tsx";
import {GaEvent} from "../../../modules/useGA.ts";
import {themeNames, useBlueprintTheme} from "../../../modules/state/themeProvider.tsx";
import DeprecationBanner from "./deprecationBanner.tsx";

export default function Header() {
    const { width } = useViewportSize();
    const start = useCardStore(state => state.applicationState.start)
    const settingsOpened = useCardStore(state => state.applicationState.settingsOpen);
    const toggleSettings = useCardStore(state => state.toggleSettings);

    const outputOpened = useCardStore(state => state.applicationState.asideOpen);
    const toggleOutput = useCardStore(state => state.toggleOutput);
    const { colorScheme, toggleColorScheme } = useMantineColorScheme();
    const { theme: blueprintTheme, setTheme } = useBlueprintTheme();
    return (
        <AppShell.Header style={{ display: 'flex', flexDirection: 'column' }}>
            <DeprecationBanner />
            <Container fluid w={'100%'} style={{ flex: 1, minHeight: 0 }}>
                <Group h={'100%'} justify={'space-between'}>
                    <Group flex={1}>
                        <Burger opened={settingsOpened} onClick={toggleSettings} hiddenFrom={'md'} size="sm" />
                        <Center h={'100%'}>
                            <Group grow>
                                <Box flex={1}>
                                    <Title > Blueprint </Title>
                                </Box>
                            </Group>
                        </Center>
                    </Group>

                    <Group align={'center'}>
                        {width > 600 && start && <Box id="search-input-header"><SearchSeedInput /></Box>}
                        {width > 700 && start && (
                            <CopyButton value={new URL(window.location.href).toString()}>
                                {({ copied, copy }) => (
                                    <Button color={copied ? 'teal' : 'blue'} onClick={copy}>
                                        {copied ? 'Copied url' : 'Copy url'}
                                    </Button>
                                )}
                            </CopyButton>
                        )}
                        <NativeSelect
                            id="theme-select"
                            aria-label="Theme"
                            size="xs"
                            value={blueprintTheme}
                            onChange={(e) => setTheme(e.currentTarget.value as typeof blueprintTheme)}
                            data={themeNames}
                        />
                        <Tooltip label={colorScheme === 'dark' ? 'Light mode' : 'Dark mode'}>
                            <ActionIcon
                                id="color-scheme-toggle"
                                aria-label="Toggle color scheme"
                                size="sm"
                                variant="default"
                                onClick={() => toggleColorScheme()}
                            >
                                {colorScheme === 'dark' ? <IconSun size={14} /> : <IconMoon size={14} />}
                            </ActionIcon>
                        </Tooltip>
                        <Burger id="side-panel-toggle" opened={outputOpened} onClick={() => {
                            GaEvent('side_panel_toggled')
                            toggleOutput()
                        }} size="sm" />
                    </Group>
                </Group>
            </Container>
        </AppShell.Header>
    )
}
