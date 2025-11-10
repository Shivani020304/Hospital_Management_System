import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import useAuth from '../../hooks/UseAuth';

export default function ReviewsRatings() {
  const { currentUser } = useAuth();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    api.get(`/api/doctors/${currentUser.id}/reviews`).then(res => setReviews(res.data)).catch(() => setReviews([]));
  }, [currentUser]);

  return (
    <div>
      <h2>Reviews & Ratings</h2>
      {reviews.length === 0 ? <div>No reviews yet</div> : reviews.map(r => (
        <div key={r.id} style={{ border: '1px solid #eee', padding: 10, marginBottom: 8 }}>
          <div><strong>Rating: </strong>{r.rating}/5</div>
          <div>{r.comment}</div>
          <div style={{ fontSize: 12, color: '#666' }}>By {r.patientName}</div>
        </div>
      ))}
    </div>
  );
}
