// ASEP Frontend Dashboard Component
function renderDashboard() {
    console.log("Initializing ASEP Dashboard UI...");
    const container = document.getElementById("app");
    if (!container) return;

    // Retrieve stored role (set after successful login)
    const role = sessionStorage.getItem("userRole") || "Employee";

    // Helper to create navigation items based on allowed roles
    const navItems = [
        { label: "Home", href: "#", roles: ["Employee", "Manager", "HR", "Executive"] },
        { label: "Products", href: "#products", roles: ["Employee", "Manager", "Executive"] },
        { label: "Projects", href: "#projects", roles: ["Manager", "HR", "Executive"] },
        { label: "HR Dashboard", href: "#hr", roles: ["HR", "Executive"] },
        { label: "Admin Panel", href: "#admin", roles: ["Executive"] },
    ];

    const navHtml = navItems
        .filter(item => item.roles.includes(role))
        .map(item => `<a href="${item.href}" style="margin-right:1rem;">${item.label}</a>`)
        .join("");

    container.innerHTML = `
        <nav style="padding:1rem; background:#f0f0f0; margin-bottom:1rem;">
            ${navHtml}
            <span style="float:right;">Role: ${role}</span>
        </nav>
        <div class="card">
            <h1>ASEP Control Panel</h1>
            <p>Welcome to your autonomous engineering platform dashboard.</p>
        </div>
    `;
}

// Export for potential external use
export { renderDashboard };        `;
    }
}
