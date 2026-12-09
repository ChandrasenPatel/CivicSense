const API_URL = '/api/issues';

export const fetchIssues = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Failed to fetch issues.');
    }

    return response.json();
};

export const likeIssue = async (id) => {
    const response = await fetch(`${API_URL}/${id}/like`, {
        method: 'POST'
    });

    if (!response.ok) {
        throw new Error('Failed to like issue.');
    }

    return response;
};

export const createIssue = async (issueData) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(issueData)
    });

    if (!response.ok) {
        throw new Error('The report could not be saved.');
    }

    return response.json();
};
