import Assignment from '../models/Assignment.js';

export const getAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find().select('-question -tableSchemas');
        res.json(assignments);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

export const getAssignmentById = async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);
        if (assignment) {
            res.json(assignment);
        } else {
            res.status(404).json({ message: 'Assignment not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
