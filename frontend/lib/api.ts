const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const fetchCandidates = async () => {
    try {
        const response = await fetch(`${API_URL}/candidates`);
        if (!response.ok) {
            throw new Error('Failed to fetch candidates');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching candidates:', error);
        throw error;
    }
};

export const addCandidate = async (candidateData: any) => {
    try {
        const response = await fetch(`${API_URL}/candidates`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(candidateData),
        });
        if (!response.ok) {
            throw new Error('Failed to add candidate');
        }
        return await response.json();
    } catch (error) {
        console.error('Error adding candidate:', error);
        throw error;
    }
};

export const uploadResumeMeta = async (file: File) => {
    // Upload the actual file to the backend for real ATS analysis
    const formData = new FormData();
    formData.append('resume', file);

    try {
        const response = await fetch(`${API_URL}/upload/resume`, {
            method: 'POST',
            body: formData,
            // Note: Do NOT set Content-Type header — browser sets it with boundary for FormData
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || 'Failed to analyze resume');
        }

        return await response.json();
    } catch (error) {
        console.error('Error uploading resume:', error);
        throw error;
    }
};
export const fetchRecommendedJobs = async (skills: string[] = []) => {
    try {
        const response = await fetch(`${API_URL}/jobs/recommend`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ skills }),
        });
        if (!response.ok) {
            throw new Error('Failed to fetch recommended jobs');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching jobs:', error);
        throw error;
    }
};
