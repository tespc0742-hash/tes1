// Initial Data
let posts = [
    {
        id: '1',
        title: 'The Evolution of 3D Web Experiences',
        category: 'Technology',
        status: 'Published',
        content: 'Discover how WebGL and Spline are changing the landscape of interactive web design forever.'
    },
    {
        id: '2',
        title: 'Mastering Minimalist UI',
        category: 'Design',
        status: 'Published',
        content: 'A deep dive into creating glassmorphism interfaces that complement complex 3D environments.'
    }
];

// Elements
const contentList = document.getElementById('contentList');
const postCount = document.getElementById('postCount');
const cmsForm = document.getElementById('cmsForm');
const navBtns = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.view-section');

// Navigation Logic
navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Update Buttons
        navBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        // Update Views
        const targetView = e.target.getAttribute('data-target');
        views.forEach(view => {
            view.classList.remove('active');
            view.classList.add('hidden');
        });
        document.getElementById(targetView).classList.remove('hidden');
        document.getElementById(targetView).classList.add('active');
    });
});

// Render CMS Content
function renderContent() {
    contentList.innerHTML = '';
    
    if (posts.length === 0) {
        contentList.innerHTML = `
            <div style="grid-column: 1/-1; text-align:center; color: var(--text-dim); padding: 2rem;">
                No posts available. Create one to see it here!
            </div>
        `;
    }

    posts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-header">
                <div>
                    <span class="card-category">${post.category}</span>
                    <h3 class="card-title">${post.title}</h3>
                </div>
                <span class="card-status status-${post.status}">${post.status}</span>
            </div>
            <p class="card-desc">${post.content}</p>
            <button class="delete-btn" onclick="deletePost('${post.id}')">Remove Entry</button>
        `;
        contentList.appendChild(card);
    });

    postCount.textContent = `${posts.length} Items`;
}

// Add New Post
cmsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newPost = {
        id: Date.now().toString(),
        title: document.getElementById('postTitle').value,
        category: document.getElementById('postCategory').value,
        status: document.getElementById('postStatus').value,
        content: document.getElementById('postContent').value
    };
    
    posts.unshift(newPost);
    renderContent();
    cmsForm.reset();
    
    // Switch back to dashboard view automatically
    document.querySelector('[data-target="dashboard"]').click();
});

// Delete Post
window.deletePost = (id) => {
    posts = posts.filter(p => p.id !== id);
    renderContent();
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderContent();
});
