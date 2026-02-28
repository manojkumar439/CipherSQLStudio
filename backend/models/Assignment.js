import mongoose from 'mongoose';

const schemaDefSchema = new mongoose.Schema({
    tableName: { type: String, required: true },
    columns: { type: String, required: true }, // e.g. "id INT PRIMARY KEY, name VARCHAR(50)"
});

const assignmentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        required: true,
    },
    question: {
        type: String,
        required: true,
    },
    tableSchemas: [schemaDefSchema],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Assignment = mongoose.model('Assignment', assignmentSchema);

export default Assignment;
