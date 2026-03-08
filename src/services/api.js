const API_URL = 'http://localhost:8000/api/v1';

export const runCode = async (language, source, stdin) => {
  const response = await fetch(`${API_URL}/run`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      user_id: 1,
      language,
      source,
      stdin,
      persist: false,
    }),
  });
  if (!response.ok) throw new Error('Run failed');
  return response.json();
};

export const submitCode = async (problemId, language, source) => {
  const response = await fetch(`${API_URL}/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      user_id: 1,
      problem_id: problemId,
      language,
      source,
    }),
  });
  if (!response.ok) throw new Error('Submission failed');
  return response.json();
};

export const getSubmission = async (submissionId) => {
  const response = await fetch(`${API_URL}/submissions/${submissionId}`);
  if (!response.ok) throw new Error('Failed to fetch submission');
  return response.json();
};
