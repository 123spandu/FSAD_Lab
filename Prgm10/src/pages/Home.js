import React from 'react';

function Home() {
    return (
        <div>
            <h1>Welcome to FSAD Lab</h1>
            <p>
                This is a small single page application built with React and React Router.
                Use the menu above to move between pages without reloading the browser.
            </p>

            <h2>What you will find here</h2>
            <div className="cards">
                <div className="card">
                    <h3>Frontend</h3>
                    <p>React components, state, props and forms.</p>
                </div>
                <div className="card">
                    <h3>Backend</h3>
                    <p>REST APIs built with Node.js and Express.</p>
                </div>
                <div className="card">
                    <h3>Database</h3>
                    <p>MongoDB queries, indexes and aggregation.</p>
                </div>
            </div>
        </div>
    );
}
export default Home;
