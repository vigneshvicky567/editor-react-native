import React from 'react';
import { StyleSheet, View, Text, ScrollView, useWindowDimensions, Platform } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export const QuestionPanel = () => {
    const { colors } = useTheme();
    const { width } = useWindowDimensions();
    const isMobile = width < 600;

    return (
        <ScrollView
            style={[styles.container, { backgroundColor: colors.surface }]}
            contentContainerStyle={{ padding: isMobile ? 16 : 24 }}
            showsVerticalScrollIndicator={false}
        >
            {/* Header / Problem Meta */}
            <View style={styles.headerRow}>
                <Text style={[styles.questionNumber, { color: colors.textMuted }]}>Problem 1</Text>
                <View style={[styles.difficultyBadge, { backgroundColor: colors.tagEasyBg }]}>
                    <Text style={[styles.difficultyText, { color: colors.tagEasyText }]}>Easy</Text>
                </View>
            </View>

            <Text style={[styles.title, {
                color: colors.textPrimary,
                fontSize: isMobile ? 22 : 28,
            }]}>
                Two Sum
            </Text>

            {/* Description Section */}
            <View style={styles.contentSection}>
                <Text style={[styles.description, {
                    color: colors.textSecondary,
                    fontSize: isMobile ? 14 : 16,
                    lineHeight: isMobile ? 22 : 26,
                }]}>
                    Given an array of integers <Text style={[styles.codeInline, { backgroundColor: colors.surfaceAlt, color: colors.primary }]}>nums</Text> and
                    an integer <Text style={[styles.codeInline, { backgroundColor: colors.surfaceAlt, color: colors.primary }]}>target</Text>, return
                    indices of the two numbers such that they add up to target.
                </Text>

                <Text style={[styles.description, {
                    color: colors.textSecondary,
                    fontSize: isMobile ? 14 : 16,
                    lineHeight: isMobile ? 22 : 26,
                    marginTop: 12,
                }]}>
                    You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.
                </Text>
            </View>

            {/* Examples Section */}
            <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Examples</Text>
                <View style={[styles.sectionDivider, { backgroundColor: colors.borderLight }]} />
            </View>

            {[1, 2].map((num) => (
                <View key={num} style={styles.exampleContainer}>
                    <Text style={[styles.exampleHeading, { color: colors.textPrimary }]}>Example {num}</Text>
                    <View style={[styles.exampleCard, {
                        backgroundColor: colors.surfaceAlt,
                        borderColor: colors.borderLight,
                        ...Platform.select({ web: { boxShadow: colors.shadowSm } })
                    }]}>
                        <View style={styles.exampleRow}>
                            <Text style={[styles.exampleLabel, { color: colors.textMuted }]}>Input:</Text>
                            <Text style={[styles.exampleValue, { color: colors.textPrimary }]}>
                                {num === 1 ? 'nums = [2,7,11,15], target = 9' : 'nums = [3,2,4], target = 6'}
                            </Text>
                        </View>
                        <View style={styles.exampleRow}>
                            <Text style={[styles.exampleLabel, { color: colors.textMuted }]}>Output:</Text>
                            <Text style={[styles.exampleValue, { color: colors.success, fontWeight: '700' }]}>
                                {num === 1 ? '[0,1]' : '[1,2]'}
                            </Text>
                        </View>
                        {num === 1 && (
                            <View style={[styles.explanationLine, { borderLeftColor: colors.primary }]}>
                                <Text style={[styles.explanationText, { color: colors.textSecondary }]}>
                                    Because nums[0] + nums[1] == 9, we return [0, 1].
                                </Text>
                            </View>
                        )}
                    </View>
                </View>
            ))}

            {/* Constraints Section */}
            <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Constraints</Text>
                <View style={[styles.sectionDivider, { backgroundColor: colors.borderLight }]} />
            </View>

            <View style={styles.constraintsWrapper}>
                {[
                    '2 ≤ nums.length ≤ 10⁴',
                    '-10⁹ ≤ nums[i] ≤ 10⁹',
                    '-10⁹ ≤ target ≤ 10⁹',
                    'Only one valid answer exists.'
                ].map((c, i) => (
                    <View key={i} style={styles.constraintItem}>
                        <View style={[styles.constraintDot, { backgroundColor: colors.borderMedium }]} />
                        <Text style={[styles.constraintText, { color: colors.textSecondary }]}>{c}</Text>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    questionNumber: {
        fontSize: 13,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    difficultyBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    difficultyText: {
        fontSize: 11,
        fontWeight: '800',
        textTransform: 'uppercase',
    },
    title: {
        fontWeight: '900',
        letterSpacing: -0.5,
        marginBottom: 20,
    },
    contentSection: {
        marginBottom: 32,
    },
    description: {
        fontWeight: '400',
    },
    codeInline: {
        fontFamily: 'monospace',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        fontSize: 14,
        fontWeight: '600',
    },

    /* Section Headers */
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
    },
    sectionDivider: {
        flex: 1,
        height: 1,
    },

    /* Examples */
    exampleContainer: {
        marginBottom: 20,
    },
    exampleHeading: {
        fontSize: 14,
        fontWeight: '700',
        marginBottom: 10,
    },
    exampleCard: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        gap: 8,
    },
    exampleRow: {
        flexDirection: 'row',
        gap: 12,
    },
    exampleLabel: {
        fontSize: 13,
        fontWeight: '600',
        width: 50,
    },
    exampleValue: {
        fontSize: 14,
        fontFamily: 'monospace',
        flex: 1,
    },
    explanationLine: {
        marginTop: 8,
        paddingLeft: 12,
        borderLeftWidth: 2,
    },
    explanationText: {
        fontSize: 13,
        fontStyle: 'italic',
        lineHeight: 20,
    },

    /* Constraints */
    constraintsWrapper: {
        gap: 12,
        marginBottom: 40,
    },
    constraintItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    constraintDot: {
        width: 5,
        height: 5,
        borderRadius: 2.5,
    },
    constraintText: {
        fontSize: 14,
        fontFamily: 'monospace',
    },
});
