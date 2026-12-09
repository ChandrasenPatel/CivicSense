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

    const like = async (id) => {
        setPosts(posts =>
            posts.map(post =>
                post.id === id
                    ? { ...post, likes: post.likes + 1 }
                    : post
            )
        );

    };

    return { posts, setPosts, like };
}
