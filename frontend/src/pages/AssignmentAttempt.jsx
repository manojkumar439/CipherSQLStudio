import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { fetchAssignmentById, executeQuery, getHint } from '../services/api';
import '../styles/_assignment-attempt.scss';

const AssignmentAttempt = () => {
    const { id } = useParams();
    const [assignment, setAssignment] = useState(null);
    const [query, setQuery] = useState('');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(true);
    const [executing, setExecuting] = useState(false);
    const [hint, setHint] = useState('');
    const [hintLoading, setHintLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const init = async () => {
            try {
                const data = await fetchAssignmentById(id);
                setAssignment(data);
            } catch (err) {
                setError('Failed to load assignment details.');
            } finally {
                setLoading(false);
            }
        };
        init();
    }, [id]);

    const handleEditorChange = (value) => {
        setQuery(value);
    };

    const handleExecute = async () => {
        if (!query.trim()) return;
        setExecuting(true);
        setResults(null);
        try {
            const data = await executeQuery(query);
            setResults(data);
        } catch (err) {
            setResults({ error: err.response?.data?.error || err.message || 'Execution failed' });
        } finally {
            setExecuting(false);
        }
    };

    const handleGetHint = async () => {
        setHintLoading(true);
        try {
            const data = await getHint(assignment.question, query, assignment.tableSchemas);
            setHint(data.hint);
        } catch (err) {
            setHint('Could not fetch hint. Please try again later.');
        } finally {
            setHintLoading(false);
        }
    };

    if (loading) return <div className="loading-spinner">Loading...</div>;
    if (error) return <div className="error-message">{error}</div>;
    if (!assignment) return <div className="error-message">Assignment not found.</div>;

    return (
        <div className="attempt-layout">
            {/* Sidebar: Context */}
            <aside className="attempt-sidebar">
                <Link to="/" className="back-link">&larr; Back to Assignments</Link>

                <div className="panel question-panel">
                    <h2>{assignment.title}</h2>
                    <span className={`difficulty-badge difficulty-badge--${assignment.difficulty.toLowerCase()}`}>
                        {assignment.difficulty}
                    </span>
                    <div className="question-content">
                        <p><strong>Scenario:</strong> {assignment.description}</p>
                        <p><strong>Goal:</strong> {assignment.question}</p>
                    </div>
                </div>

                <div className="panel schema-panel">
                    <h3>Database Schema Context</h3>
                    {assignment.tableSchemas.map((table, idx) => (
                        <div key={idx} className="schema-table">
                            <h4>{table.tableName}</h4>
                            <code>{table.columns}</code>
                        </div>
                    ))}
                </div>
            </aside>

            {/* Main Workspace: Editor and Results */}
            <main className="attempt-workspace">
                <div className="panel editor-panel">
                    <div className="editor-header">
                        <h3>SQL Editor</h3>
                        <div className="editor-actions">
                            <button
                                className="btn btn--secondary"
                                onClick={handleGetHint}
                                disabled={hintLoading}
                            >
                                {hintLoading ? 'Thinking...' : 'Get Hint'}
                            </button>
                            <button
                                className="btn btn--primary"
                                onClick={handleExecute}
                                disabled={executing || !query.trim()}
                            >
                                {executing ? 'Executing...' : 'Run Query'}
                            </button>
                        </div>
                    </div>

                    <div className="editor-container">
                        <Editor
                            height="100%"
                            defaultLanguage="sql"
                            theme="vs-dark"
                            value={query}
                            onChange={handleEditorChange}
                            options={{ minimap: { enabled: false }, fontSize: 14 }}
                        />
                    </div>

                    {hint && (
                        <div className="hint-box">
                            <strong>AI Hint:</strong>
                            <p>{hint}</p>
                        </div>
                    )}
                </div>

                <div className="panel results-panel">
                    <h3>Query Results</h3>
                    {executing && <div className="loading-spinner">Executing...</div>}

                    {results && results.error && (
                        <div className="results-error">
                            <strong>Error:</strong> {results.error}
                        </div>
                    )}

                    {results && !results.error && results.rows && (
                        <div className="results-table-wrapper">
                            {results.rows.length === 0 ? (
                                <p>Query executed successfully but returned 0 rows.</p>
                            ) : (
                                <table className="results-table">
                                    <thead>
                                        <tr>
                                            {results.fields.map(f => (
                                                <th key={f}>{f}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {results.rows.map((row, idx) => (
                                            <tr key={idx}>
                                                {results.fields.map(f => (
                                                    <td key={f}>{row[f] !== null ? row[f].toString() : 'NULL'}</td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AssignmentAttempt;
