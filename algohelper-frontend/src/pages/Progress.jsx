function Progress() {
    return (
        <section>
            <div className="page-title">
                <h1>Progress Tracking</h1>
                <p>Track solved problems, weak areas, and revision performance.</p>
            </div>

            <div className="stats">
                <div>
                    <h2>23</h2>
                    <p>Total Added</p>
                </div>
                <div>
                    <h2>14</h2>
                    <p>Understood</p>
                </div>
                <div>
                    <h2>9</h2>
                    <p>Needs Practice</p>
                </div>
            </div>

            <div className="card">
                <h2>Weak Areas</h2>
                <p>#dp — 45% needs practice</p>
                <p>#graph — 38% needs practice</p>
                <p>#binary-search — 30% needs practice</p>
            </div>
        </section>
    );
}

export default Progress;