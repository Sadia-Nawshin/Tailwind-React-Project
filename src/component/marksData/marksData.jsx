import React from 'react';
import { use } from 'react';
import { BarChart } from 'recharts';

const MarksData = ({ marksPromise }) => {
    
    const marksDataRes = use(marksPromise);
    const marksData = marksDataRes.data;

    const marksChartData = marksData.map(studentData => {
        const student = {
            id: studentData.id,
            name: studentData.student.name,
            age: studentData.student.age
        }
        return student;
    })
    
    return (
        <div>
            <BarChart></BarChart>
            
        </div>
    );
};

export default MarksData;