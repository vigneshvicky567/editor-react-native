import { runCode, submitCode, getSubmission } from './api';

const getLanguageString = (languageId) => {
    const languageMap = {
        71: 'python',
        50: 'c',
        54: 'cpp',
        62: 'java',
        63: 'javascript',
        74: 'typescript',
        60: 'go',
        72: 'ruby',
        73: 'rust',
        78: 'kotlin',
         high: 'swift',
        68: 'php',
        51: 'csharp',
        48: 'bash',
    };
    return languageMap[languageId] || 'plaintext';
};

export const executeCode = async (code, languageId, stdin = '') => {
    const language = getLanguageString(languageId);
    const result = await runCode(language, code, stdin);
    return {
        status: { description: result.status },
        time: result.time_ms,
        memory: result.memory_kb,
        stdout: result.stdout,
        stderr: result.stderr,
        compile_output: result.compile_output,
    };
};

export const submitSolution = async (problemId, code, languageId) => {
    const language = getLanguageString(languageId);
    const initialResponse = await submitCode(problemId, language, code);
    
    // Polling for the result
    let submission = await getSubmission(initialResponse.submission_id);
    while (submission.status === 'queued' || submission.status === 'running') {
        await new Promise(resolve => setTimeout(resolve, 2000));
        submission = await getSubmission(initialResponse.submission_id);
    }

    const success = submission.status === 'accepted';
    const message = success
        ? `Passed all ${submission.test_results.length} testcases.`
        : `Failed on testcase ${submission.test_results.findIndex(r => r.status !== 'accepted') + 1}`;

    return {
        success,
        status: submission.status,
        time: submission.time_ms,
        memory: submission.memory_kb,
        message,
        test_results: submission.test_results,
    };
};
