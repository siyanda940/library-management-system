
import { useEffect, useState } from 'react';

function SpaceBookingPage() {
  const [space, setSpace] = useState('');
  const [spaces, setSpaces] = useState([]);
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingSpaces, setLoadingSpaces] = useState(true);

  useEffect(() => {
    const fetchSpaces = async () => {
      const token = localStorage.getItem('token');

      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/bookings/spaces`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Could not load study spaces.');
        }

        setSpaces(data);
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoadingSpaces(false);
      }
    };

    fetchSpaces();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');

    if (!token) {
      setMessage('Please log in before booking a study space.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/bookings`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            spaceId: space,
            startAt: new Date(`${date}T${startTime}`).toISOString(),
            endAt: new Date(`${date}T${endTime}`).toISOString(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not submit booking.');
      }

      setMessage('Your booking request was submitted successfully!');
      setSpace('');
      setDate('');
      setStartTime('');
      setEndTime('');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Book a Study Space</h1>
        <p>Choose a space and your preferred booking time.</p>

        {message && <p role="status">{message}</p>}

        <label>Choose a Space</label>
        <select
          value={space}
          onChange={(e) => setSpace(e.target.value)}
          required
          disabled={loadingSpaces}
        >
          <option value="">
            {loadingSpaces ? 'Loading spaces...' : 'Select a space'}
          </option>

          {spaces.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} (Capacity: {item.capacity})
            </option>
          ))}
        </select>

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          min={new Date().toLocaleDateString('en-CA')}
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

        <button
          type="submit"
          disabled={
            loading ||
            loadingSpaces ||
            !spaces.length ||
            !space ||
            !date ||
            !startTime ||
            !endTime ||
            endTime <= startTime
          }
        >
          {loading ? 'Submitting...' : 'Submit Booking Request'}
        </button>
      </form>
    </main>
  );
}

export default SpaceBookingPage;
