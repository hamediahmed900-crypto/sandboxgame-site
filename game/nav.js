// Add navigation bar to game page
(function() {
    const nav = document.createElement('div');
    nav.id = 'sandboxgame-nav';
    nav.innerHTML = `
        <style>
            #sandboxgame-nav {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                background: rgba(20, 20, 40, 0.95);
                backdrop-filter: blur(10px);
                padding: 0.75rem 1.5rem;
                display: flex;
                justify-content: space-between;
                align-items: center;
                z-index: 999999;
                box-shadow: 0 2px 10px rgba(0,0,0,0.3);
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            }
            #sandboxgame-nav-brand {
                font-size: 1.1rem;
                font-weight: bold;
                color: #ffd700;
                text-decoration: none;
                margin-right: 2rem;
            }
            #sandboxgame-nav-links {
                display: flex;
                gap: 1.5rem;
                flex-wrap: wrap;
            }
            #sandboxgame-nav a {
                color: #fff;
                text-decoration: none;
                font-size: 0.95rem;
                transition: color 0.2s;
            }
            #sandboxgame-nav a:hover {
                color: #ffd700;
            }
            @media (max-width: 768px) {
                #sandboxgame-nav {
                    padding: 0.5rem 1rem;
                }
                #sandboxgame-nav-links {
                    gap: 0.75rem;
                    font-size: 0.85rem;
                }
            }
        </style>
        <a href="/about.html" id="sandboxgame-nav-brand">🎮 SandboxGame.fun</a>
        <div id="sandboxgame-nav-links">
            <a href="/how-to-play.html">Guide</a>
            <a href="/elements.html">Elements</a>
            <a href="/tips.html">Tips</a>
            <a href="/blog.html">Blog</a>
            <a href="/community.html">Community</a>
        </div>
    `;
    document.body.prepend(nav);
})();
