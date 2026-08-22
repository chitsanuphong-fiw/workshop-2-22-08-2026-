const express = require('express');
const app = express();
const PORT = 3000;

// Enable CORS so the frontend can interact with this API later
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

// Parse JSON request bodies
app.use(express.json());

// Pre-seeded ideas database in program memory
let ideas = [
    {
        id: 'sample-1',
        title: 'Natural Language Search & Filtering',
        status: 'Considering',
        description: 'Allow users to search across their records using natural conversational queries rather than rigid exact keyword matches.',
        createdAt: 1718000000000
    },
    {
        id: 'sample-2',
        title: 'Dark Mode & Theme Customization',
        status: 'Selected',
        description: 'Provide an eye-friendly dark mode option with customizable accent colors to enhance working in low light environments.',
        createdAt: 1718100000000
    },
    {
        id: 'sample-3',
        title: 'Weekly Automated Progress Digest',
        status: 'New',
        description: 'Send a concise summary email every Monday morning showing top accomplishments and upcoming milestone dates.',
        createdAt: 1718200000000
    }
];

// GET /api/ideas - Retrieve all ideas
app.get('/api/ideas', (req, res) => {
    res.json(ideas);
});

// GET /api/ideas/:id - Retrieve a single idea by ID
app.get('/api/ideas/:id', (req, res) => {
    const idea = ideas.find(item => item.id === req.params.id);
    if (!idea) {
        return res.status(404).json({ error: 'Idea not found' });
    }
    res.json(idea);
});

// POST /api/ideas - Create a new idea
app.post('/api/ideas', (req, res) => {
    const { title, status, description } = req.body;
    if (!title || !description) {
        return res.status(400).json({ error: 'Title and description are required' });
    }

    const newIdea = {
        id: 'idea-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
        title,
        status: status || 'New',
        description,
        createdAt: Date.now()
    };

    ideas.unshift(newIdea);
    res.status(201).json(newIdea);
});

// PUT /api/ideas/:id - Update an existing idea
app.put('/api/ideas/:id', (req, res) => {
    const index = ideas.findIndex(item => item.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: 'Idea not found' });
    }

    const { title, status, description } = req.body;
    const existing = ideas[index];

    const updatedIdea = {
        ...existing,
        title: title !== undefined ? title : existing.title,
        status: status !== undefined ? status : existing.status,
        description: description !== undefined ? description : existing.description
    };

    ideas[index] = updatedIdea;
    res.json(updatedIdea);
});

// DELETE /api/ideas/:id - Delete an idea
app.delete('/api/ideas/:id', (req, res) => {
    const initialLength = ideas.length;
    ideas = ideas.filter(item => item.id !== req.params.id);

    if (ideas.length === initialLength) {
        return res.status(404).json({ error: 'Idea not found' });
    }

    res.json({ success: true });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Backend server running at http://localhost:${PORT}`);
});
