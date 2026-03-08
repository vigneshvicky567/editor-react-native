import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useWindowDimensions, Platform, Animated } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

const LANGUAGES = [
    { id: 71, name: 'Python 3.8.1', short: 'Python' },
    { id: 50, name: 'C (GCC 9.2.0)', short: 'C' },
    { id: 54, name: 'C++ (GCC 9.2.0)', short: 'C++' },
    { id: 62, name: 'Java (OpenJDK 13)', short: 'Java' },
];

export const TopBar = ({
    selectedLanguageItem,
    setSelectedLanguageItem,
    onRun,
    onSubmit,
    onToggleQuestion,
    isQuestionVisible
}) => {
    const { isDark, colors, toggleTheme } = useTheme();
    const { width } = useWindowDimensions();
    const [showDropdown, setShowDropdown] = useState(false);
    const dropAnim = useRef(new Animated.Value(0)).current;

    const isMobile = width < 500;

    const currentLang = LANGUAGES.find(l => l.id === selectedLanguageItem.id) || LANGUAGES[0];

    useEffect(() => {
        Animated.spring(dropAnim, {
            toValue: showDropdown ? 1 : 0,
            useNativeDriver: true,
            tension: 40,
            friction: 7
        }).start();
    }, [showDropdown]);

    return (
        <View style={[styles.container, {
            backgroundColor: colors.topBarBg,
            borderBottomColor: colors.topBarBorder,
            height: isMobile ? 54 : 60,
            paddingHorizontal: isMobile ? 12 : 20,
            ...Platform.select({
                web: { boxShadow: colors.shadowSm },
                default: { elevation: 2 }
            })
        }]}>
            {/* Left: Logo & Context */}
            <View style={[styles.leftActions, { gap: isMobile ? 8 : 12 }]}>
                <View style={[styles.logoBadge, { backgroundColor: colors.primary }]}>
                    <Text style={styles.logoIcon}>⟨/⟩</Text>
                </View>
                {!isMobile && (
                    <>
                        <View style={styles.logoTextContainer}>
                            <Text style={[styles.logoText, { color: colors.textPrimary }]}>CodeLab</Text>
                            <View style={styles.statusBadge}>
                                <View style={[styles.statusDot, { backgroundColor: '#10B981' }]} />
                                <Text style={[styles.statusText, { color: colors.textMuted }]}>Auto-saved</Text>
                            </View>
                        </View>
                        <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
                    </>
                )}

                <TouchableOpacity
                    style={[styles.navBtn, {
                        backgroundColor: isQuestionVisible ? colors.surfaceAlt : 'transparent',
                        paddingHorizontal: isMobile ? 8 : 12,
                    }]}
                    onPress={onToggleQuestion}
                    activeOpacity={0.7}
                >
                    <Text style={[styles.navBtnText, {
                        color: isQuestionVisible ? colors.primary : colors.textSecondary,
                        fontSize: isMobile ? 12 : 13,
                    }]}>
                        Problem
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Center: Language Selector */}
            <View style={[styles.centerArea, {
                justifyContent: 'center',
                flexDirection: 'row',
                gap: isMobile ? 8 : 12,
                paddingHorizontal: isMobile ? 4 : 0
            }]}>
                <View style={styles.dropdownContainer}>
                    <TouchableOpacity
                        style={[styles.langBtn, {
                            backgroundColor: colors.surfaceAlt,
                            borderColor: colors.borderLight,
                            paddingHorizontal: isMobile ? 8 : 12,
                        }]}
                        onPress={() => setShowDropdown(!showDropdown)}
                        activeOpacity={0.7}
                    >
                        <Text style={[styles.langBtnText, {
                            color: colors.textPrimary,
                            fontSize: isMobile ? 12 : 13,
                        }]}>
                            {currentLang.short}
                        </Text>
                        <Text style={[styles.chevron, { color: colors.textMuted }]}>▾</Text>
                    </TouchableOpacity>

                    {showDropdown && (
                        <Animated.View style={[styles.dropdownMenu, {
                            backgroundColor: colors.surface,
                            borderColor: colors.borderMedium,
                            shadowColor: colors.shadowLg,
                            opacity: dropAnim,
                            transform: [{
                                translateY: dropAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [-10, 0]
                                })
                            }, {
                                scale: dropAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [0.95, 1]
                                })
                            }]
                        }]}>
                            {LANGUAGES.map((lang, index) => {
                                const isSelected = selectedLanguageItem.id === lang.id;
                                return (
                                    <TouchableOpacity
                                        key={lang.id}
                                        style={[styles.dropdownItem, {
                                            borderBottomWidth: index < LANGUAGES.length - 1 ? 1 : 0,
                                            borderBottomColor: colors.borderLight,
                                            backgroundColor: isSelected ? colors.surfaceAlt : 'transparent',
                                        }]}
                                        onPress={() => {
                                            setSelectedLanguageItem(lang);
                                            setShowDropdown(false);
                                        }}
                                        activeOpacity={0.7}
                                    >
                                        <View style={styles.dropdownItemLeft}>
                                            <View>
                                                <Text style={[styles.dropdownItemName, {
                                                    color: isSelected ? colors.primary : colors.textPrimary,
                                                    fontWeight: isSelected ? '700' : '500',
                                                }]}>
                                                    {lang.short}
                                                </Text>
                                                <Text style={[styles.dropdownItemVersion, { color: colors.textMuted }]}>
                                                    {lang.name}
                                                </Text>
                                            </View>
                                        </View>
                                        {isSelected && (
                                            <Text style={{ color: colors.primary, fontSize: 13 }}>✓</Text>
                                        )}
                                    </TouchableOpacity>
                                );
                            })}
                        </Animated.View>
                    )}
                </View>

                {isMobile && (
                    <TouchableOpacity
                        style={[styles.runBtnMobile, { backgroundColor: colors.success + '15', borderColor: colors.success }]}
                        onPress={onRun}
                        activeOpacity={0.7}
                    >
                        <Text style={[styles.runBtnTextMobile, { color: colors.success }]}>▶ Run</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Right: Actions & Profile */}
            <View style={[styles.rightActions, { gap: isMobile ? 8 : 12 }]}>
                <TouchableOpacity
                    style={[styles.themeToggle, { borderColor: colors.borderLight }]}
                    onPress={toggleTheme}
                    activeOpacity={0.7}
                >
                    <Text style={styles.themeEmoji}>{isDark ? '☀️' : '🌙'}</Text>
                </TouchableOpacity>

                {!isMobile && (
                    <TouchableOpacity
                        style={[styles.actionBtn, { backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.borderLight }]}
                        onPress={onRun}
                    >
                        <Text style={[styles.actionBtnText, { color: colors.textPrimary }]}>Run</Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity
                    style={[styles.actionBtn, {
                        backgroundColor: colors.primary,
                        paddingHorizontal: isMobile ? 12 : 16,
                    }]}
                    onPress={onSubmit}
                    activeOpacity={0.8}
                >
                    <Text style={[styles.actionBtnText, {
                        color: '#FFFFFF',
                        fontSize: isMobile ? 12 : 13,
                    }]}>
                        {isMobile ? 'Submit' : 'Submit Solution'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        zIndex: 1000,
    },
    leftActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    logoBadge: {
        width: 32,
        height: 32,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoIcon: {
        fontSize: 14,
        color: '#FFFFFF',
        fontWeight: '900',
    },
    logoTextContainer: {
        gap: 2,
    },
    logoText: {
        fontSize: 16,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    statusText: {
        fontSize: 10,
        fontWeight: '500',
    },
    divider: {
        width: 1,
        height: 24,
        marginHorizontal: 8,
    },
    navBtn: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    navBtnText: {
        fontSize: 13,
        fontWeight: '600',
    },

    /* Center area */
    centerArea: {
        flex: 1,
        alignItems: 'center',
        flexDirection: 'row',
    },
    langBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 7,
        paddingHorizontal: 12,
        borderRadius: 8,
        borderWidth: 1,
    },
    langBtnText: {
        fontSize: 13,
        fontWeight: '600',
    },
    chevron: {
        fontSize: 12,
    },
    dropdownMenu: {
        position: 'absolute',
        top: 44,
        left: '50%',
        marginLeft: -100,
        width: 200,
        borderWidth: 1,
        borderRadius: 12,
        overflow: 'hidden',
        elevation: 10,
    },
    dropdownItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    dropdownItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    dropdownItemName: {
        fontSize: 14,
    },
    dropdownItemVersion: {
        fontSize: 11,
        marginTop: 2,
    },

    /* Right actions */
    rightActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    themeToggle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    themeEmoji: {
        fontSize: 16,
    },
    actionBtn: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionBtnText: {
        fontSize: 13,
        fontWeight: '700',
    },
    runBtnMobile: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 7,
        paddingHorizontal: 12,
        borderRadius: 8,
        borderWidth: 1,
    },
    runBtnTextMobile: {
        fontSize: 12,
        fontWeight: '800',
    },
});
