import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [question, setQuestion] = useState('');
  const [markingScheme, setMarkingScheme] = useState('');
  const [additionalPoints, setAdditionalPoints] = useState('');
  const [studentResponse, setStudentResponse] = useState('');
  const [score, setScore] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Parse marking scheme and additional points
    const parseScheme = (text) => {
      return text.split('\n').map(line => {
        const [point, marks] = line.split('|').map(s => s.trim());
        return { point, marks: parseFloat(marks) };
      }).filter(item => item.point && !isNaN(item.marks));
    };
    const payload = {
      question,
      marking_scheme: parseScheme(markingScheme),
      additional_points: additionalPoints ? parseScheme(additionalPoints) : undefined,
      student_response: studentResponse
    };
    const res = await axios.post('/score', payload);
    setScore(res.data);
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto' }}>
      <h2>Marking Scheme Input</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Question:</label><br />
          <textarea value={question} onChange={e => setQuestion(e.target.value)} rows={2} style={{ width: '100%' }} />
        </div>
        <div>
          <label>Marking Scheme (point | marks per line):</label><br />
          <textarea value={markingScheme} onChange={e => setMarkingScheme(e.target.value)} rows={4} style={{ width: '100%' }} />
        </div>
        <div>
          <label>Additional Points (optional):</label><br />
          <textarea value={additionalPoints} onChange={e => setAdditionalPoints(e.target.value)} rows={2} style={{ width: '100%' }} />
        </div>
        <div>
          <label>Student Response:</label><br />
          <textarea value={studentResponse} onChange={e => setStudentResponse(e.target.value)} rows={4} style={{ width: '100%' }} />
        </div>
        <button type="submit">Calculate Score</button>
      </form>
      {score && (
        <div>
          <h3>Score Breakdown</h3>
          <table border="1" style={{ width: '100%' }}>
            <thead>
              <tr><th>Point</th><th>Matched</th><th>Marks Awarded</th></tr>
            </thead>
            <tbody>
              {score.breakdown.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.point}</td>
                  <td>{item.matched ? 'Yes' : 'No'}</td>
                  <td>{item.marks_awarded}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h4>Overall Score: {score.total_score}</h4>
        </div>
      )}
    </div>
  );
}

export default App;
