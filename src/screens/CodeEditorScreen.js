import React, { useState, useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions, LayoutAnimation, Platform, UIManager } from 'react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}
import { TopBar } from './../components/TopBar';
import { QuestionPanel } from './../components/QuestionPanel';
import { CodeEditor } from './../components/CodeEditor';
import { BottomPanel } from './../components/BottomPanel';
import { useTheme } from '../theme/ThemeContext';
import { executeCode, submitSolution } from '../services/judge0';

// Language ID = Judge0 Compiler ID — changing language automatically changes the compiler
const LANGUAGES = [
    { id: 71, name: 'Python 3.8.1', short: 'Python', icon: '🐍', defaultCode: 'def twoSum(nums, target):\n    pass\n' },
    { id: 50, name: 'C (GCC 9.2.0)', short: 'C', icon: '🔧', defaultCode: '#include <stdio.h>\n\nint main() {\n    return 0;\n}\n' },
    { id: 54, name: 'C++ (GCC 9.2.0)', short: 'C++', icon: '⚙️', defaultCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello World";\n    return 0;\n}\n' },
    { id: 62, name: 'Java (OpenJDK 13)', short: 'Java', icon: '☕', defaultCode: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{};\n    }\n}\n' },
];

export const CodeEditorScreen = () => {
    const { colors } = useTheme();
    const { width, height } = useWindowDimensions();

    const isMobile = width < 600;
    const isTablet = width >= 600 && width < 1024;
    const isLandscape = width > height;

    const [selectedLanguage, setSelectedLanguage] = useState(LANGUAGES[0]);
    const [code, setCode] = useState(LANGUAGES[0].defaultCode);
    // Auto-hide question panel on mobile
    const [isQuestionVisible, setIsQuestionVisible] = useState(!isMobile);

    // Console state
    const [output, setOutput] = useState('');
    const [error, setError] = useState(null);
    const [isRunning, setIsRunning] = useState(false);
    const [customInput, setCustomInput] = useState('[2,7,11,15]\n9');
    const [submissionResult, setSubmissionResult] = useState(null);
    const [history, setHistory] = useState([]);
    const [activeTab, setActiveTab] = useState('Testcases');
    const [loading, setLoading] = useState(true);
    const [question, setQuestion] = useState(null);

    useEffect(() => {
        // Simulate fetching question data
        setTimeout(() => {
            setQuestion({
                id: 1,
                title: 'Two Sum',
                difficulty: 'Easy',
                description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
                examples: [
                    {
                        input: 'nums = [2,7,11,15], target = 9',
                        output: '[0,1]',
                        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
                    }
                ],
                constraints: [
                    '2 <= nums.length <= 10^4',
                    '-10^9 <= nums[i] <= 10^9',
                    '-10^9 <= target <= 10^9'
                ]
            });
            setLoading(false);
        }, 2000);
    }, []);

    const handleLanguageChange = (selectedLang) => {
        const fullLang = LANGUAGES.find(l => l.id === selectedLang.id);
        setSelectedLanguage(fullLang);
        setCode(fullLang.defaultCode);
        setOutput('');
        setError(null);
        setSubmissionResult(null);
    };

    const handleRun = async () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setActiveTab('Output');
        setIsRunning(true);
        setError(null);
        setOutput('');

        try {
            const result = await executeCode(code, selectedLanguage.id, customInput);
            if (result.stderr) {
                setError(result.stderr);
            } else if (result.compile_output) {
                setError(result.compile_output);
            } else if (result.status.id === 5) {
                setError("Error: Time Limit Exceeded");
            } else {
                setOutput(result.stdout || 'Program exited with no output.');
            }
        } catch (e) {
            setError('Failed to connect to execution server.');
        } finally {
            setIsRunning(false);
        }
    };

    const handleSubmit = async () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setActiveTab('Result');
        setIsRunning(true);
        setSubmissionResult(null);

        try {
            const result = await submitSolution(code, selectedLanguage.id);
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setSubmissionResult(result);

            setHistory(prev => [{
                status: result.status,
                success: result.success,
                time: result.time,
                language: selectedLanguage.name,
                date: new Date().toLocaleTimeString()
            }, ...prev]);

        } catch (e) {
            setSubmissionResult({
                success: false,
                status: 'Internal Error',
                time: '0',
                memory: '0',
                message: 'Failed to connect to evaluation server.',
            });
        } finally {
            setIsRunning(false);
        }
    };

    // Layout logic
    const isVerticalLayout = isMobile || (isTablet && !isLandscape);

    // Flex ratios for question pane vs work area
    const questionFlex = isMobile ? 1 : (isTablet ? 0.8 : 1);
    const workAreaFlex = isMobile ? 1 : (isTablet ? 1.2 : 1.5);

    // Editor-to-console ratio adapts to screen height
    const editorFlex = isMobile ? 1.2 : 2;
    const consoleFlex = isMobile ? 1 : 1;

    // On mobile portrait, question pane gets fixed height
    const mobileQuestionHeight = isQuestionVisible && isMobile ? { maxHeight: height * 0.35 } : {};

    const toggleQuestion = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setIsQuestionVisible(!isQuestionVisible);
    };

    const animateTabs = (tab) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setActiveTab(tab);
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <TopBar
                selectedLanguageItem={selectedLanguage}
                setSelectedLanguageItem={handleLanguageChange}
                onRun={handleRun}
                onSubmit={handleSubmit}
                onToggleQuestion={toggleQuestion}
                isQuestionVisible={isQuestionVisible}
            />

            <View style={[styles.mainContent, {
                flexDirection: isVerticalLayout ? 'column' : 'row',
            }]}>
                {/* Question Pane */}
                {isQuestionVisible && (
                    <View style={[
                        {
                            flex: isVerticalLayout ? undefined : questionFlex,
                            borderRightWidth: isVerticalLayout ? 0 : 1,
                            borderBottomWidth: isVerticalLayout ? 1 : 0,
                            borderRightColor: colors.borderLight,
                            borderBottomColor: colors.borderLight,
                        },
                        isVerticalLayout && mobileQuestionHeight,
                        isVerticalLayout && !isMobile && { flex: 0.8 },
                    ]}>
                        <QuestionPanel question={question} loading={loading} />
                    </View>
                )}

                {/* Work Area: Editor + Console */}
                <View style={{ flex: isVerticalLayout ? 1 : workAreaFlex, flexDirection: 'column' }}>
                    <View style={{ flex: editorFlex }}>
                        <CodeEditor code={code} setCode={setCode} languageId={selectedLanguage.id} />
                    </View>
                    <View style={{ flex: consoleFlex, borderTopWidth: 1, borderTopColor: colors.borderDark }}>
                        <BottomPanel
                            output={output}
                            error={error}
                            isRunning={isRunning}
                            customInput={customInput}
                            setCustomInput={setCustomInput}
                            submissionResult={submissionResult}
                            activeTab={activeTab}
                            setActiveTab={animateTabs}
                            history={history}
                        />
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    mainContent: {
        flex: 1,
    },
});
