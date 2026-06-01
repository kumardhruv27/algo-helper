import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight, Folder } from "lucide-react";
import { groups } from "../data";

function Sidebar() {
    const [openGroups, setOpenGroups] = useState({ 1: true });

    const toggleGroup = (id) => {
        setOpenGroups({ ...openGroups, [id]: !openGroups[id] });
    };

    return (
        <aside className="sidebar">
            <h2 className="logo">AlgoHelper</h2>

            <nav className="nav-links">
                <Link to="/">Dashboard</Link>
                <Link to="/explore">Explore</Link>
                <Link to="/revision">Revision Mode</Link>
                <Link to="/progress">Progress</Link>
            </nav>

            <div className="sidebar-section">
                <h3>My Groups</h3>

                {groups.map((group) => (
                    <div key={group.id} className="group">
                        <button className="group-title" onClick={() => toggleGroup(group.id)}>
                            {openGroups[group.id] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                            <Folder size={16} />
                            <span>{group.name}</span>
                            <small>{group.questions}</small>
                        </button>

                        {openGroups[group.id] && (
                            <div className="subgroups">
                                {group.subgroups.map((sub) => (
                                    <div key={sub.id} className="subgroup">
                                        {sub.name}
                                        <small>{sub.questions}</small>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </aside>
    );
}

export default Sidebar;