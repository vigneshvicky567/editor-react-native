import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Platform } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export const TopBar = ({ onRun, onSubmit, selectedLanguage, onLanguageChange, onToggleQuestion, isQuestionVisible }) => {
    const { colors } = useTheme();
    return (
        <View style={[styles.container, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
            <View style={styles.leftSection}>
                <TouchableOpacity onPress={onToggleQuestion} style={styles.iconButton}>
                    <Text style={{fontSize: 20}}>{isQuestionVisible ? '📖' : '📕'}</Text>
                </TouchableOpacity>
                <Text style={[styles.logo, { color: colors.primary, marginLeft: 10 }]}>ManusCode</Text>
            </View>
            
            <View style={styles.rightSection}>
                <TouchableOpacity 
                    style={[styles.langButton, { backgroundColor: colors.surfaceAlt }]}
                    onPress={onLanguageChange}
                >
                    <Text style={[styles.buttonText, { color: colors.text }]}>{selectedLanguage?.name || 'Select Language'}</Text>
                    <Text style={{fontSize: 10, marginLeft: 4}}>▼</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.runButton, { backgroundColor: '#e8f5e9' }]}
                    onPress={onRun}
                >
                    <Text style={[styles.runButtonText, { color: '#2e7d32' }]}>▶ Run</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.submitButton, { backgroundColor: colors.primary }]}
                    onPress={onSubmit}
                >
                    <Text style={styles.submitButtonText}>Submit</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        zIndex: 10,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logo: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    rightSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    langButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 4,
        marginRight: 10,
    },
    buttonText: {
        fontSize: 13,
        fontWeight: '500',
    },
    runButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 4,
        marginRight: 10,
    },
    runButtonText: {
        fontSize: 13,
        fontWeight: '600',
    },
    submitButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 4,
    },
    submitButtonText: {
        color: '#FFF',
        fontSize: 13,
        fontWeight: '600',
    },
    iconButton: {
        padding: 4,
    }
});
