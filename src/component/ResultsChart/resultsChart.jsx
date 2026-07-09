import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resultsData = [
  {
    "id": 1,
    "name": "Sadia Nawshin",
    "math": 85,
    "english": 78,
    "science": 90,
    "history": 72,
    "total": 325,
    "grade": "A"
  },
  {
    "id": 2,
    "name": "Rafiul Islam",
    "math": 92,
    "english": 88,
    "science": 95,
    "history": 80,
    "total": 355,
    "grade": "A+"
  },
  {
    "id": 3,
    "name": "Nusrat Jahan",
    "math": 70,
    "english": 65,
    "science": 75,
    "history": 68,
    "total": 278,
    "grade": "B"
  },
  {
    "id": 4,
    "name": "Tanvir Ahmed",
    "math": 55,
    "english": 60,
    "science": 58,
    "history": 62,
    "total": 235,
    "grade": "C"
  },
  {
    "id": 5,
    "name": "Fahmida Akter",
    "math": 98,
    "english": 95,
    "science": 97,
    "history": 93,
    "total": 383,
    "grade": "A+"
  },
  {
    "id": 6,
    "name": "Mahmudul Hasan",
    "math": 45,
    "english": 50,
    "science": 48,
    "history": 55,
    "total": 198,
    "grade": "D"
  },
  {
    "id": 7,
    "name": "Sumaiya Khanam",
    "math": 78,
    "english": 82,
    "science": 80,
    "history": 76,
    "total": 316,
    "grade": "A"
  },
  {
    "id": 8,
    "name": "Ariful Hoque",
    "math": 63,
    "english": 70,
    "science": 65,
    "history": 60,
    "total": 258,
    "grade": "B"
  },
  {
    "id": 9,
    "name": "Tasnim Sultana",
    "math": 88,
    "english": 91,
    "science": 86,
    "history": 84,
    "total": 349,
    "grade": "A+"
  },
  {
    "id": 10,
    "name": "Imran Hossain",
    "math": 33,
    "english": 40,
    "science": 38,
    "history": 42,
    "total": 153,
    "grade": "F"
  }
]

const ResultsChart = () => {
    return (
        <div>
            <LineChart width={600} height={400} data={resultsData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>

                <Line dataKey="english" stroke="#8884d8"/>
                <Line dataKey="math" stroke="red"/>
                <XAxis dataKey="name" interval={0} angle={-45} textAnchor="end"/>
                <YAxis />

            </LineChart>
        </div>
    );
};

export default ResultsChart;