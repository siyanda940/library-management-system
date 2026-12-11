
import { useState } from 'react';

function SpaceBookingPage() {
  const [space, setSpace] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('Booking form submitted successfully! (Demo only)');
  };

  return (
    <main className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Book a Study Space</h1>
        <p>Choose a space and your preferred booking time.</p>

        {message && <p>{message}</p>}

        <label>Choose a Space</label>
        <select
          value={space}
          onChange={(e) => setSpace(e.target.value)}
          required
        >
          <option value="">Select a space</option>
          <option value="Study Room 1">Study Room 1</option>
          <option value="Study Room 2">Study Room 2</option>
          <option value="Computer Lab">Computer Lab</option>
          <option value="Meeting Room">Meeting Room</option>
        </select>

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          min={new Date().toISOString().split('T')[0]}
          required
        />

        <label>Start Time</label>
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          required
        />

        <label>End Time</label>
        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          min={startTime || undefined}
          required
        />

        <button type="submit" disabled={!startTime || !endTime || endTime <= startTime}>
          Submit Booking Request
        </button>
      </form>
    </main>
  );
}

export default SpaceBookingPage;
