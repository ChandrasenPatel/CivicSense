const initialPosts = [
    {
        id: 'c1', title: 'Overflowing waste near the community park', area: 'Sector 62', city: 'Noida', state: 'Uttar Pradesh',
        category: 'Waste', severity: 'High', confidence: .94, status: 'Open', time: '12 min ago', likes: 128, comments: 18, shares: 24,
        image: 'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?auto=format&fit=crop&w=900&q=80',
        description: 'Garbage has been piling up beside the entrance for a few days. It is attracting stray animals.',
        lat: 28.627, lng: 77.372
    },
    {
        id: 'c2', title: 'Waterlogged crossing after overnight rain', area: 'Indirapuram', city: 'Ghaziabad', state: 'Uttar Pradesh',
        category: 'Waterlogging', severity: 'High', confidence: .89, status: 'In progress', time: '38 min ago', likes: 96,
        comments: 31, shares: 18, image: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=900&q=80',
        description: 'The underpass is difficult to cross and traffic is backing up.',
        lat: 28.646, lng: 77.369
    },
    {
        id: 'c3', title: 'Broken streetlight on the main road', area: 'Mayur Vihar', city: 'Delhi', state: 'Delhi',
        category: 'Infrastructure', severity: 'Medium', confidence: .91, status: 'Open', time: '1 hr ago', likes: 74, comments: 12, shares: 9,
        image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80',
        description: 'The light has been out for a week, leaving the crossing very dark at night.',
        lat: 28.605, lng: 77.298
    },
    {
        id: 'c4', title: 'Smoke from open burning behind the market', area: 'Sector 18', city: 'Noida', state: 'Uttar Pradesh',
        category: 'Air & smoke', severity: 'Critical', confidence: .96, status: 'Open', time: '2 hrs ago', likes: 62, comments: 27, shares: 33,
        image: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=900&q=80',
        description: 'Waste is being burned in the vacant lot. Smoke is reaching nearby homes.',
        lat: 28.570, lng: 77.325
    },
    {
        id: 'c5', title: 'Pothole causing dangerous traffic merge', area: 'Vasundhara', city: 'Ghaziabad', state: 'Uttar Pradesh',
        category: 'Roads', severity: 'Medium', confidence: .87, status: 'Resolved', time: 'Yesterday', likes: 53, comments: 8, shares: 7,
        image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80',
        description: 'Large pothole near the turn. Two-wheelers are swerving into traffic.',
        lat: 28.658, lng: 77.356
    },
    {
        id: 'c6', title: 'Blocked storm drain on residential lane', area: 'Sector 50', city: 'Noida', state: 'Uttar Pradesh',
        category: 'Waterlogging', severity: 'Low', confidence: .83, status: 'Open', time: 'Yesterday', likes: 41, comments: 6, shares: 5,
        image: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=900&q=80',
        description: 'Leaves and plastic are blocking the drain before the next rainfall.',
        lat: 28.570, lng: 77.365
    }
];

export default initialPosts;