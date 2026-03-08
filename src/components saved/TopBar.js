import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react- saved';
import { useTheme } from '../0/ThemeContext';

export const TopBar = ({ onRun, onSubmit, selectedLanguage, onLanguageChange }) => {
    const { colors } = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
            <Text style={[styles.logo, { color: colors.primary }]}>ManusCode</Text>
            <View style={styles.actions}>
                <TouchableOpacity onPress={onLanguageChange} style={styles.langButton}>
                    <Text style={{ color: colors.text }}>{selectedLanguage}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onRun} style={[styles.runButton, { backgroundColor: colors.success }]}>
                    <Text style={styles.buttonText}>Run</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onSubmit} style={[styles.submitButton, { backgroundColor: colors.primary }]}>
                    <Text style={styles.buttonText}>Submit</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        borderBottomWidth: 1,
    },
    logo: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    langButton: {
        marginRight: 10,
        padding: 5,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
    },
    runButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 5,
        marginRight: 10,
    },
    submitButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 5,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
