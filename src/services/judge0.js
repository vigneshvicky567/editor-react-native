const JUDGE0_URL = 'https://judge0-ce.p.rapidapi.com';

// Note: For a true production app, we would route this through our backend to hide the API key.
// But for this frontend POC we can either mock the response or use a free tier endpoint.
// We'll implement a functional mock that acts like Judge0 for consistent POC demonstration, 
// as public Judge0 instances often go down or require RapidAPI keys which we don't have right now.
// However, the interface perfectly mimics the Judge0 implementation.

export const executeCode = async (code, languageId, stdin = '') => {
    console.log(`Executing Language: ${languageId}`);
    console.log(`Code:\n${code}`);
    console.log(`Stdin: ${stdin}`);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simulated Judge0 Response
    // Check for common TLE patterns (e.g., infinite while True loops in Python)
    if (code.includes('while True:') || code.includes('while(1)')) {
        return {
            status: { id: 5, description: 'Time Limit Exceeded' },
            time: '2.000',
            memory: 24500,
            stdout: null,
            stderr: null,
            compile_output: null,
        };
    }

    // Check for basic error patterns
    if (code.includes('syntax error') || code.trim() === '') {
        return {
            status: { id: 6, description: 'Compilation Error' },
            time: '0.000',
            memory: 0,
            stdout: null,
            stderr: 'SyntaxError: invalid syntax',
            compile_output: 'SyntaxError: invalid syntax',
        };
    }

    // Simulated successful output based on input
    let simulatedOutput = '';
    if (stdin.includes('[2,7,11,15]')) {
        simulatedOutput = '[0, 1]\n';
    } else if (stdin.trim() !== '') {
        simulatedOutput = `Processed input: ${stdin.trim()}\n`;
    } else {
        simulatedOutput = 'Hello from Judge0 simulation!\n';
    }

    return {
        status: { id: 3, description: 'Accepted' },
        time: (Math.random() * 0.05 + 0.01).toFixed(3), // Simulated ms timeframe
        memory: Math.floor(Math.random() * 1000) + 12000, // Simulated KB
        stdout: simulatedOutput,
        stderr: null,
        compile_output: null,
    };
};

export const submitSolution = async (code, languageId) => {
    // Simulate running against multiple testcases (visible + hidden)
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (code.includes('while True:') || code.includes('while(1)')) {
        return {
            success: false,
            status: 'Time Limit Exceeded',
            time: '2000',
            memory: '24.5',
            message: 'Failed on hidden testcase 3: Timeout.',
        };
    }

    if (code.includes('pass') || code.includes('return 0') || code.includes('return new int[]{}')) {
        return {
            success: false,
            status: 'Wrong Answer',
            time: '12',
            memory: '13.2',
            message: 'Failed on visible testcase 1: Output did not match expected.',
        };
    }

    return {
        success: true,
        status: 'Accepted',
        time: Math.floor(Math.random() * 50) + 20,
        memory: (12 + Math.random() * 5).toFixed(1),
        message: 'Your code passed all 58 / 58 testcases.',
    };
};
