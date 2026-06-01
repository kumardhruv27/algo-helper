import { useState } from "react";
import { questions } from "../data";

function Revision() {
    const [current, setCurrent] = useState(questions[0]);
    const [show, setShow] = useState(false);

    const nextQuestion = () => {
        const random = questions[Math.floor(Math.random() * questions.length)];
        setCurrent(random);
        setShow(false);
    };

    return (
        <section>
            <div className="page-title">
                <h1>Revision Mode</h1>
                <p>Try solving first, then reveal your saved approach.</p>
            </div>

            <div className="revision-card">
                <h2>{current.title}</h2>

                <div className="tags">
                    {current.tags.map((tag) => (
                        <span key={tag}>#{tag}</span>
                    ))}
                </div>

                <a href={current.link} target="_blank">Open Problem</a>

                {!show ? (
                    <button className="primary-btn" onClick={() => setShow(true)}>
                        Reveal Approach
                    </button>
                ) : (
                    <pre className="notes">{current.notes}</pre>
                )}

                <div className="revision-actions">
                    <button onClick={nextQuestion}>Understood</button>
                    <button onClick={nextQuestion}>Needs Practice</button>
                </div>
            </div>
        </section>
    );
}

export default Revision;