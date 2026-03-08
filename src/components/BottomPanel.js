import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export const BottomPanel = ({ output, error, isRunning, customInput, setCustomInput, submissionResult, activeTab, setActiveTab }) => {
    const { colors } = useTheme();

    const tabs = ['Testcases', 'Output', 'Result'];

    return (
        <View style={[styles.container, { backgroundColor: colors.surface }]}>
            <View style={[styles.tabBar, { borderBottomColor: colors.border }]}>
                {tabs.map(tab => (
                    <TouchableOpacity 
                        key={tab} 
                        onPress={() => setActiveTab(tab)}
                        style={[
                            styles.tab, 
                            activeTab === tab && { borderBottomColor: colors.primary, borderBottomWidth: 2 }
                        ]}
                    >
                        <Text style={[
                            styles.tabText, 
                            { color: activeTab === tab ? colors.primary : colors.textSecondary }
                        ]}>{tab}</Text>
                    </TouchableOpacity>
                ))}
            </View>
            <ScrollView style={styles.content}>
                {activeTab === 'Testcases' && (
                    <View style={styles.innerContent}>
                        <Text style={[styles.label, { color: colors.textSecondary }]}>Custom Input</Text>
                        <TextInput 
                            style={[styles.input, { backgroundColor: colors.background, color: colors.text }]}
                            value={customInput}
                            onChangeText={setCustomInput}
                            multiline
                            placeholder="Enter custom input here..."
                            placeholderTextColor={colors.textSecondary}
                        />
                    </View>
                )}
                {activeTab === 'Output' && (
                    <View style={styles.innerContent}>
                        {isRunning ? (
                            <Text style={{ color: colors.textSecondary }}>Running...</Text>
                        ) : (
                            <Text style={[styles.outputText, { color: error ? colors.error : colors.text }]}>
                                {error || output || 'No output yet.'}
                            </Text>
                        )}
                    </View>
                )}
                {activeTab === 'Result' && (
                    <View style={styles.innerContent}>
                        {submissionResult ? (
                            <View>
                                <Text style={[styles.resultStatus, { color: submissionResult.success ? colors.success : colors.error }]}>
                                    {submissionResult.status}
                                </Text>
                                <Text style={{ color: colors.textSecondary }}>Time: {submissionResult.time}ms</Text>
                                <Text style={{ color: colors.textSecondary }}>Memory: {submissionResult.memory}KB</Text>
                            </View>
                        ) : (
                            <Text style={{ color: colors.textSecondary }}>No submission yet.</Text>
                        )}
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    tabBar: {
        flexDirection: 'row',
        borderBottomWidth: 1,
    },
    tab: {
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
    },
    content: {
        flex: 1,
        padding: 16,
    },
    label: {
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    input: {
        width: '100%',
        minHeight: 100,
        padding: 10,
        borderRadius: 4,
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
        textAlignVertical: 'top',
    },
    outputText: {
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
        fontSize: 14,
    },
    resultStatus: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
    }
});
