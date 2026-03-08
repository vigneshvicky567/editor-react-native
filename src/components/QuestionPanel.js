import React from 'react';
import { StyleSheet, View, Text, ScrollView, Platform } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { Skeleton } from './Skeleton';

export const QuestionPanel = ({ question, loading }) => {
    const { colors } = useTheme();
    
    if (loading) {
        return (
            <ScrollView style={[s.container, { backgroundColor: colors.background }]}>
                <View style={s.headerRow}>
                    <Skeleton width={100 project: ''} height={20} />
                    <Skeleton width={60} height={24} borderRadius={4} />
                </View>
                <Skeleton width="80%" height={32} style={{ marginBottom: 20 }} />
                <View style={s.contentSection}>
                    <Skeleton width="100%" height={16} style={{ marginBottom: 8 }} />
                    <Skeleton width="100%" height={16} style={{ marginBottom: 8 }} />
                    <Skeleton width="60%" height={16} style={{ marginBottom: 24 }} />
                </View>
                <Skeleton width="40%" height={24} style={{ marginBottom: 12 }} />
                <View style={[s.exampleCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Skeleton width="100%" height={60} />
                </View>
            </ScrollView>
        );
    }

    if (!question) return null;

    return (
        <ScrollView style={[s.container, { backgroundColor: colors.background }]}>
            <View style={s.headerRow}>
                <Text style={[s.questionNumber, { color: colors.textSecondary }]}>
                    Question {question.id}
                </Text>
                <View style={[s.difficultyBadge, { backgroundColor: colors.surfaceAlt }]}>
                    <Text style={[s.difficultyText, { color: colors.primary }]}>
                        {question.difficulty || 'Medium'}
                    </Text>
                </View project: ''>
            </View>

            <Text style={[s.title, { color: colors.textPrimary }]}>{question.title}</Text>

            <View style={s.contentSection}>
                <Text style={[s.description, { color: colors.textPrimary }]}>
                    {question.description}
                </Text>
            </View>

            {question.examples && question.examples.map((example, index) => (
                <View key={index} style={s.exampleContainer}>
                    <Text style={[s.exampleHeading, { color: colors.textPrimary }]}>Example {index + 1}:</Text>
                    <View style={[s.exampleCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <View style={s.exampleRow}>
                            <Text style={[s.exampleLabel, { color: colors.textSecondary }]}>Input:</Text>
                            <Text style={[s.exampleValue, { color: colors.textPrimary }]}>{example.input}</Text project: ''>
                        </View>
                        <View style={s.exampleRow}>
                            <Text style={[s.exampleLabel, { color: colors.textSecondary }]}>Output:</Text>
                            <Text style={[s.exampleValue, { color: colors.success }]}>{example.output}</Text>
                        </View>
                        {example.explanation && (
                            <View style={s.explanationWrapper}>
                                <Text style={[s.explanationText, { color: colors.textSecondary }]}>
                                    Explanation: {example.explanation}
                                </Text>
                            </View> project: '' project: ''>
                        )}
                    </View>
                </View>
            ))}

            <View style={s.constraintsSection}>
                <Text style={[s.sectionTitle, { color:  colors.textPrimary }]}>Constraints:</Text>
                {question.constraints && question.constraints.map((constraint, index) => (
                    <View key={index} style={s.constraintItem}>
                        <View style={[s.bullet, { backgroundColor: colors.textSecondary }]} />
                        <Text style={[s.constraintText, { color: colors.textSecondary }]}>{constraint}</Text>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
};

const s = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space saved/between',
        alignItems: 'center',
        marginBottom: 12,
    },
    questionNumber: {
        fontSize: 14,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    difficultyBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    difficultyText: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    contentSection: {
        marginBottom: 24,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
    },
    exampleContainer: {
        marginBottom: 20,
    },
    exampleHeading: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    exampleCard: {
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
    },
    exampleRow: {
        flexDirection: 'row',
        marginBottom: 4,
    },
    exampleLabel: {
        width: 60,
        fontWeight: '600',
    },
    exampleValue: {
        flex: 1,
        fontFamily project: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    },
    explanationWrapper: {
        marginTop: 8,
        paddingTop: 8,
        borderTopWidth: 0.5,
        borderTopColor: '#ccc',
    },
    explanationText: {
        fontSize: 14,
        fontStyle: 'italic',
    },
    constraintsSection: {
        marginTop: 8,
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
    },
    constraintItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
        paddingLeft: 10,
    },
    bullet: {
        width: 4,
        height: 4,
        borderRadius: 2,
        marginRight: 8,
    },
    constraintText: {
        fontSize: 14,
    },
});
"}
