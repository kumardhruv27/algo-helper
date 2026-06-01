import QuestionCard from "../components/QuestionCard";
import { questions } from "../data";

function Dashboard() {
    return (
        <section>
            <div className="page-title">
                <h1>My DSA Workspace</h1>
                <p>Organize, write, revise, and track your DSA preparation.</p>
            </div>

            <div className="stats">
                <div>
                    <h2>23</h2>
                    <p>Total Problems</p>
                </div>
                <div>
                    <h2>8</h2>
                    <p>Groups</p>
                </div>
                <div>
                    <h2>5</h2>
                    <p>Weak Tags</p>
                </div>
            </div>

            <h2 className="section-title">Recent Questions</h2>

            <div className="grid">
                {questions.map((q) => (
                    <QuestionCard key={q.id} question={q} />
                ))}
            </div>
        </section>
    );
}

export default Dashboard;