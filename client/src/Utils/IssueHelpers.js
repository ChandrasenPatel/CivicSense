export const getVisiblePosts = (posts, category, query, activeTab) => {
    let list = posts.filter(p => p.isPublic !== false);

    if (category !== 'All issues') {
        list = list.filter(p => p.category === category);
    }

    if (query.trim()) {
        const q = query.toLowerCase();

        list = list.filter(p =>
            `${p.title || ''} ${p.area || ''} ${p.city || ''} ${p.category || ''}`
                .toLowerCase()
                .includes(q)
        );
    }

    if (activeTab === 'Critical') {
        return list
            .filter(p => ['Critical', 'High'].includes(p.severity))
            .sort(
                (a, b) =>
                    ['Critical', 'High'].indexOf(a.severity) -
                    ['Critical', 'High'].indexOf(b.severity)
            );
    }

    return list.sort(
        (a, b) =>
            (b.likes + b.comments * 2 + b.shares * 2) -
            (a.likes + a.comments * 2 + a.shares * 2)
    );
};


export const getStats = (posts, categories) => {
    const openCount = posts.filter(
        p => p.status !== 'Resolved'
    ).length;

    const highRisk = posts.filter(
        p => ['Critical', 'High'].includes(p.severity)
    ).length;

    const resolvedCount = posts.filter(
        p => p.status === 'Resolved'
    ).length;

    const topCategory = categories
        .slice(1)
        .map(c => [
            c,
            posts.filter(p => p.category === c).length
        ])
        .sort((a, b) => b[1] - a[1])[0]?.[0] || 'Waste';

    return { openCount, highRisk, resolvedCount, topCategory };
};

export const getAllFeedPosts = (posts, category, query) => {
    let list = posts.filter(post => post.isPublic !== false);

    // Filter by category
    if (category !== 'All issues') {
        list = list.filter(post => post.category === category);
    }

    // Search by title, area, city or category
    if (query.trim()) {
        const searchText = query.trim().toLowerCase();

        list = list.filter(post => {
            const searchableText = `
                ${post.title || ''}
                ${post.area || ''}
                ${post.city || ''}
                ${post.location || ''}
                ${post.category || ''}
                ${post.description || ''}
            `.toLowerCase();

            return searchableText.includes(searchText);
        });
    }

    return list;
};