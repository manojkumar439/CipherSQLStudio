import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAssignments } from '../services/api';
import '../styles/_assignment-list.scss';

const AssignmentList = () => {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchAssignments();
                setAssignments(data);
            } catch (err) {
                setError('Failed to load assignments.');
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) return <div className="loading-spinner">Loading assignments...</div>;
    if (error) return <div className="error-message">{error}</div>;

    return (
        <div className="assignment-list">
            <h1 className="assignment-list__title">Available Assignments</h1>

            {assignments.length === 0 ? (
                <p>No assignments found. Please seed the database.</p>
            ) : (
                <div className="assignment-list__grid">
                    {assignments.map(a => (
                        <div key={a._id} className="assignment-card">
                            <div className="assignment-card__header">
                                <span className={`difficulty-badge difficulty-badge--${a.difficulty.toLowerCase()}`}>
                                    {a.difficulty}
                                </span>
                                <h2 className="assignment-card__title">{a.title}</h2>
                            </div>
                            <p className="assignment-card__desc">{a.description}</p>
                            <Link to={`/assignment/${a._id}`} className="btn btn--primary assignment-card__btn">
                                Attempt Practice
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AssignmentList;
