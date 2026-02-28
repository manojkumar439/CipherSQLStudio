import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { connectMongoDB } from './config/db.js';
import { querySandbox } from './config/pg.js';
import Assignment from './models/Assignment.js';

dotenv.config();

const seedData = async () => {
    try {
        await connectMongoDB();

        // Clear existing DBs
        await Assignment.deleteMany();
        console.log('MongoDB Assignments Cleared.');

        // Drop all tables in public schema in PG
        await querySandbox(`
      DO $$ DECLARE
          r RECORD;
      BEGIN
          FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = current_schema()) LOOP
              EXECUTE 'DROP TABLE IF EXISTS ' || quote_ident(r.tablename) || ' CASCADE';
          END LOOP;
      END $$;
    `);
        console.log('PostgreSQL Sandbox Cleared.');

        // Create a dummy assignment
        const sampleAssignment = new Assignment({
            title: 'Employees in IT Department',
            description: 'Find all employees who work in the IT department.',
            difficulty: 'Easy',
            question: 'Write a query to retrieve the id, name, and salary of all employees working in the "IT" department.',
            tableSchemas: [
                {
                    tableName: 'departments',
                    columns: 'id SERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL'
                },
                {
                    tableName: 'employees',
                    columns: 'id SERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL, salary NUMERIC, department_id INT REFERENCES departments(id)'
                }
            ]
        });

        await sampleAssignment.save();
        console.log('Assignment seeded in MongoDB.');

        // Seed PG sandbox
        await querySandbox(`
      CREATE TABLE departments (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL
      );
      
      CREATE TABLE employees (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        salary NUMERIC,
        department_id INT REFERENCES departments(id)
      );
      
      INSERT INTO departments (name) VALUES ('IT'), ('HR'), ('Sales');
      
      INSERT INTO employees (name, salary, department_id) VALUES
      ('Alice', 75000, 1),
      ('Bob', 60000, 2),
      ('Charlie', 80000, 1),
      ('Dave', 55000, 3);
    `);
        console.log('PostgreSQL seeded with departments and employees tables.');

        process.exit();
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
}

seedData();
