import { useMemo } from 'react';
import { getVisiblePosts } from '../Utils/IssueHelpers';

export default function useVisiblePosts(posts, category, query, activeTab) {
    return useMemo(
        () => getVisiblePosts(posts, category, query, activeTab),
        [posts, category, query, activeTab]
    );
}
