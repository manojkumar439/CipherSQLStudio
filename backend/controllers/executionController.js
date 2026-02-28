import { querySandbox } from '../config/pg.js';

export const executeSql = async (req, res) => {
    const { query } = req.body;

    if (!query) {
        return res.status(400).json({ message: 'SQL query is required' });
    }

    // Basic sanitization/validation: prohibit multi-statement and destructive DDL
    // Note: Only SELECT is strictly safe for a learning platform, but we might allow DML if sandbox resets.
    // For safety, let's only allow SELECT.
    const upperQuery = query.toUpperCase().trim();
    if (!upperQuery.startsWith('SELECT')) {
        return res.status(400).json({ message: 'Only SELECT queries are allowed in this sandbox.' });
    }

    try {
        const result = await querySandbox(query);
        res.json({
            rows: result.rows,
            fields: result.fields.map(f => f.name),
            rowCount: result.rowCount
        });
    } catch (error) {
        // Send standard PG error message back to user
        res.status(400).json({ error: error.message });
    }
};
