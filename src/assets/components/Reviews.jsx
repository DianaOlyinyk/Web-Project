import { useState } from 'react';

function Reviews({ reviews = [], onAddReview }) {
    const [comment, setComment] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        const text = comment.trim();
        if (!text) return;
        onAddReview(text);
        setComment('');
    }

    return (
        <section className="dress-reviews" aria-labelledby="dress-reviews-title">
            <div className="reviews-heading">
                <h3 id="dress-reviews-title">Відгуки</h3>
                <span>{reviews.length}</span>
            </div>
            {reviews.length > 0 ? (
                <ul className="reviews-list">
                    {reviews.map((review, index) => (
                        <li key={`${index}-${review}`}>
                            <span className="review-mark" aria-hidden="true">“</span>
                            <p>{review}</p>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="reviews-empty">Поки немає відгуків. Будьте першими!</p>
            )}
            <form className="review-form" onSubmit={handleSubmit}>
                <label htmlFor="dress-review-input">Залишити відгук</label>
                <textarea
                    id="dress-review-input"
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    placeholder="Поділіться враженнями про сукню..."
                    maxLength={500}
                    rows={3}
                    required
                />
                <div className="review-form-footer">
                    <span>{comment.length}/500</span>
                    <button type="submit" disabled={!comment.trim()}>Опублікувати</button>
                </div>
            </form>
        </section>
    );
}

export default Reviews;
