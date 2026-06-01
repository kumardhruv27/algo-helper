function Navbar() {
    return (
        <header className="navbar">
            <input
                type="text"
                placeholder="Search questions, tags, groups..."
                className="search"
            />

            <button className="primary-btn">+ Add Question</button>
        </header>
    );
}

export default Navbar;