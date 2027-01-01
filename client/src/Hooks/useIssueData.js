import { useEffect, useState } from 'react';
import initialPosts from '../Data/initialPosts';

export default function useIssueData() {
    const [posts, setPosts] = useState(() => {
        try {
            const savedPosts = localStorage.getItem('civicsense_posts');

            return savedPosts
                ? JSON.parse(savedPosts)
                : initialPosts;
        } catch {
            return initialPosts;
        }
    });

    useEffect(() => {
        localStorage.setItem(
            'civicsense_posts',
            JSON.stringify(posts)
        );
    }, [posts]);
    useEffect(() => {
        const fetchReports = async () => {
            try {
                const API_URL =
                    import.meta.env.VITE_API_URL ||
                    'http://localhost:5000/api';

                const response = await fetch(`${API_URL}/reports`);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || 'Failed to fetch reports.'
                    );
                }


                const mongoPosts = data.reports.map(report => ({
                    ...report,
                    id: report._id,
                    userId: report.user?.email || report.userId,
                    image: report.imageUrl,
                    time: new Date(report.createdAt).toLocaleDateString(),
                    liked: false,
                }));


                setPosts(mongoPosts);
            } catch (error) {
                console.error('Fetching reports failed:', error.message);
            }
        };

        fetchReports();
    }, []);



    const like = async (id) => {
        if (!/^[0-9a-fA-F]{24}$/.test(String(id))) {
            console.warn('Like requires a valid MongoDB report ID:', id);
            return;
        }

        const token = localStorage.getItem('token');

        if (!token) {
            return;
        }

        try {
            const API_URL =
                import.meta.env.VITE_API_URL ||
                'http://localhost:5000/api';

            const response = await fetch(
                `${API_URL}/reports/${id}/like`,
                {
                    method: 'PATCH',
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Could not update like.');
            }

            setPosts(previousPosts =>
                previousPosts.map(post =>
                    String(post._id || post.id) === String(id)
                        ? {
                            ...post,
                            likes: data.likes,
                            liked: data.liked,
                        }
                        : post
                )
            );
        } catch (error) {
            console.error('Like failed:', error.message);
        }
    };



    return { posts, setPosts, like };
}
