import QuestionCard from "../components/QuestionCard";
import { questions } from "../data";

function Explore() {
    return (
        <section>
            <div className="page-title">
                <h1>Explore</h1>
                <p>Discover public groups, questions, and popular approaches.</p>
            </div>

            <h2 className="section-title">Trending Groups</h2>

            <div className="grid">
                <div className="card">
                    <h3>Dynamic Programming Master Sheet</h3>
                    <p>120 questions · 3.2k saves</p>
                    <button>Save Group</button>
                </div>

                <div className="card">
                    <h3>Graph Interview Patterns</h3>
                    <p>80 questions · 1.7k saves</p>
                    <button>Fork Group</button>
                </div>
            </div>

            <h2 className="section-title">Recently Added Questions</h2>

            <div className="grid">
                {questions.map((q) => (
                    <QuestionCard key={q.id} question={q} />
                ))}
            </div>
        </section>
    );
}

export default Explore;