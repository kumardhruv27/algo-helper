function QuestionCard({ question }) {
    return (
        <div className="card">
            <div className="card-header">
                <h3>{question.title}</h3>
                <span className={`badge ${question.difficulty.toLowerCase()}`}>
                    {question.difficulty}
                </span>
            </div>

            <div className="tags">
                {question.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                ))}
            </div>

            <p className="updated">Last updated: {question.updated}</p>

            <div className="card-actions">
                <button>View Approach</button>
                <button>Edit Approach</button>
            </div>
        </div>
    );
}

export default QuestionCard;