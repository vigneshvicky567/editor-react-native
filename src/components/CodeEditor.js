import React from 'react';
import { StyleSheet, View, TextInput, Platform } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export const CodeEditor = ({ code, setCode }) => {
    const { colors } = useTheme();
    return (
        <View style={[styles.container, { backgroundColor: '#1e1e1e' }]}>
            <TextInput
                style={[styles.input, { color: '#d4d4d4' }]}
                value={code}
                onChangeText={setCode}
                multiline
                autoCapitalize="none"
                autoCorrect={false}
                spellCheck={false}
                placeholder="Write your code here..."
                placeholderTextColor="#555"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    input: {
        flex: 1,
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
        fontSize: 14,
        textAlignVertical: 'top',
        lineHeight: 20,
    },
});
