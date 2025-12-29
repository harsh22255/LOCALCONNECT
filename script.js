// Three.js Background
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('three-canvas').appendChild(renderer.domElement);

const geometry = new THREE.IcosahedronGeometry(15, 1);
const material = new THREE.MeshBasicMaterial({ 
    color: 0x6366f1, 
    wireframe: true, 
    transparent: true, 
    opacity: 0.15 
});
const globe = new THREE.Mesh(geometry, material);
scene.add(globe);

const particles = new THREE.BufferGeometry();
const particleCount = 1000;
const positions = new Float32Array(particleCount * 3);

for(let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 100;
}

particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particleMaterial = new THREE.PointsMaterial({ 
    color: 0x6366f1, 
    size: 0.1,
    transparent: true,
    opacity: 0.6
});
const particleSystem = new THREE.Points(particles, particleMaterial);
scene.add(particleSystem);

camera.position.z = 40;

function animate() {
    requestAnimationFrame(animate);
    globe.rotation.y += 0.002;
    globe.rotation.x += 0.001;
    particleSystem.rotation.y += 0.0005;
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Main App Logic
window.App = {
    currentUser: null,
    jobs: [
        { 
            id: 1, 
            title: "Piano Lessons for Beginners", 
            cat: "Music", 
            user: "Alice Kumar", 
            userId: "alice",
            dist: "0.4km", 
            price: 800,
            desc: "Professional piano teacher with 10 years experience. Suitable for all ages.",
            rating: 4.9,
            reviews: 24
        },
        { 
            id: 2, 
            title: "Website Development & Fixes", 
            cat: "Technology", 
            user: "Bob Singh", 
            userId: "bob",
            dist: "1.2km", 
            price: 1500,
            desc: "Full-stack developer specializing in React and Node.js. Quick turnaround.",
            rating: 5.0,
            reviews: 18
        },
        { 
            id: 3, 
            title: "Home Plumbing Repair", 
            cat: "Home Repair", 
            user: "Charlie Patel", 
            userId: "charlie",
            dist: "0.8km", 
            price: 600,
            desc: "Licensed plumber available for all types of repairs and installations.",
            rating: 4.8,
            reviews: 31
        },
        { 
            id: 4, 
            title: "Mathematics Tutoring", 
            cat: "Education", 
            user: "Diana Sharma", 
            userId: "diana",
            dist: "2.1km", 
            price: 700,
            desc: "IIT graduate offering math tutoring for grades 9-12 and competitive exams.",
            rating: 5.0,
            reviews: 42
        },
        { 
            id: 5, 
            title: "Yoga & Fitness Training", 
            cat: "Fitness", 
            user: "Eva Reddy", 
            userId: "eva",
            dist: "1.5km", 
            price: 900,
            desc: "Certified yoga instructor and personal trainer. Home sessions available.",
            rating: 4.9,
            reviews: 27
        }
    ],

    init() {
        const savedUser = JSON.parse(localStorage.getItem('lcUser') || 'null');
        if (savedUser) {
            this.currentUser = savedUser;
            this.showDashboard();
        }
    },

    showLogin() {
        document.getElementById('login-page').classList.remove('hidden');
        document.getElementById('signup-page').classList.add('hidden');
    },

    showSignup() {
        document.getElementById('signup-page').classList.remove('hidden');
        document.getElementById('login-page').classList.add('hidden');
    },

    login(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        // Simple demo auth
        if (email && password) {
            this.currentUser = {
                id: 'user_' + Date.now(),
                name: email.split('@')[0],
                email: email,
                location: 'Your City',
                posts: []
            };
            localStorage.setItem('lcUser', JSON.stringify(this.currentUser));
            this.showDashboard();
        }
    },

    signup(e) {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const location = document.getElementById('signup-location').value;

        this.currentUser = {
            id: 'user_' + Date.now(),
            name: name,
            email: email,
            location: location,
            posts: []
        };
        localStorage.setItem('lcUser', JSON.stringify(this.currentUser));
        this.showDashboard();
    },

    showDashboard() {
        document.getElementById('login-page').classList.add('hidden');
        document.getElementById('signup-page').classList.add('hidden');
        document.getElementById('dashboard').classList.remove('hidden');

        const initial = this.currentUser.name.charAt(0).toUpperCase();
        document.getElementById('user-avatar').textContent = initial;
        document.getElementById('user-name-display').textContent = this.currentUser.name;

        this.updateStats();
        this.renderJobs(this.jobs);
    },

    logout() {
        localStorage.removeItem('lcUser');
        this.currentUser = null;
        document.getElementById('dashboard').classList.add('hidden');
        document.getElementById('login-page').classList.remove('hidden');
    },

    updateStats() {
        const userPosts = this.jobs.filter(j => j.userId === this.currentUser.id);
        document.getElementById('stat-posts').textContent = userPosts.length;
        document.getElementById('stat-connections').textContent = Math.floor(Math.random() * 10);
    },

    renderJobs(data) {
        const feed = document.getElementById('job-feed');
        if (data.length === 0) {
            feed.innerHTML = `
                <div class="empty-state">
                    <p>No skills found. Try adjusting your filters.</p>
                </div>
            `;
            return;
        }

        feed.innerHTML = data.map(j => `
            <div class="job-card glass" onclick="App.showJobDetails(${j.id})">
                <div class="job-header">
                    <span class="job-category">${j.cat}</span>
                </div>
                <h4>${j.title}</h4>
                <div class="job-meta">
                    <span>👤 ${j.user}</span>
                    <span>📍 ${j.dist}</span>
                </div>
                <div class="job-price">₹${j.price}/hr</div>
                <p style="color: #888; font-size: 0.9rem; margin-bottom: 15px;">${j.desc.substring(0, 80)}...</p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="color: #f59e0b;">⭐ ${j.rating} (${j.reviews})</span>
                    <button class="btn btn-primary btn-small" onclick="event.stopPropagation(); App.connectWith(${j.id})">
                        Connect
                    </button>
                </div>
            </div>
        `).join('');
    },

    filterJobs() {
        const search = document.getElementById('search-bar').value.toLowerCase();
        const category = document.getElementById('category-filter').value;

        let filtered = this.jobs.filter(j => {
            const matchesSearch = j.title.toLowerCase().includes(search) || 
                                j.desc.toLowerCase().includes(search);
            const matchesCategory = !category || j.cat === category;
            return matchesSearch && matchesCategory;
        });

        this.renderJobs(filtered);
    },

    addJob() {
        const title = document.getElementById('skill-title').value;
        const cat = document.getElementById('skill-cat').value;
        const desc = document.getElementById('skill-desc').value;
        const price = document.getElementById('skill-price').value;

        if (!title || !desc || !price) {
            alert('Please fill in all fields');
            return;
        }

        const newJob = {
            id: Date.now(),
            title: title,
            cat: cat,
            user: this.currentUser.name,
            userId: this.currentUser.id,
            dist: '0km',
            price: parseInt(price),
            desc: desc,
            rating: 5.0,
            reviews: 0
        };

        this.jobs.unshift(newJob);
        this.currentUser.posts.push(newJob.id);
        localStorage.setItem('lcUser', JSON.stringify(this.currentUser));

        document.getElementById('skill-title').value = '';
        document.getElementById('skill-desc').value = '';
        document.getElementById('skill-price').value = '';

        this.updateStats();
        this.renderJobs(this.jobs);
        this.renderMyPosts();
        alert('Skill posted successfully!');
    },

    showJobDetails(jobId) {
        const job = this.jobs.find(j => j.id === jobId);
        if (!job) return;

        const modal = document.getElementById('job-modal');
        document.getElementById('modal-title').textContent = job.title;
        document.getElementById('modal-body').innerHTML = `
            <div style="margin-bottom: 20px;">
                <span class="job-category">${job.cat}</span>
            </div>
            <div class="job-price" style="margin-bottom: 20px;">₹${job.price}/hour</div>
            <div style="margin-bottom: 20px;">
                <h3 style="margin-bottom: 10px;">Description</h3>
                <p style="color: #ccc; line-height: 1.6;">${job.desc}</p>
            </div>
            <div style="margin-bottom: 20px;">
                <h3 style="margin-bottom: 10px;">Provider Details</h3>
                <p style="color: #ccc;">👤 ${job.user}</p>
                <p style="color: #ccc;">📍 ${job.dist} away</p>
                <p style="color: #f59e0b;">⭐ ${job.rating} (${job.reviews} reviews)</p>
            </div>
            <button class="btn btn-primary" onclick="App.connectWith(${job.id})">
                Connect with ${job.user}
            </button>
        `;
        modal.classList.add('active');
    },

    closeModal() {
        document.getElementById('job-modal').classList.remove('active');
    },

    connectWith(jobId) {
        const job = this.jobs.find(j => j.id === jobId);
        if (job) {
            alert(`Connection request sent to ${job.user}! They will contact you soon.`);
            this.closeModal();
        }
    },

    showTab(tab) {
        const tabs = document.querySelectorAll('.tab-btn');
        tabs.forEach(t => t.classList.remove('active'));
        event.target.classList.add('active');

        if (tab === 'all') {
            document.getElementById('all-tab').classList.remove('hidden');
            document.getElementById('my-posts-tab').classList.add('hidden');
        } else {
            document.getElementById('all-tab').classList.add('hidden');
            document.getElementById('my-posts-tab').classList.remove('hidden');
            this.renderMyPosts();
        }
    },

    renderMyPosts() {
        const container = document.getElementById('my-posts-list');
        const myPosts = this.jobs.filter(j => j.userId === this.currentUser.id);

        if (myPosts.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <p>You haven't posted any skills yet.</p>
                    <p style="margin-top: 10px; color: #888;">Use the form on the left to post your first skill!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = myPosts.map(post => `
            <div class="my-post-item">
                <div class="post-info">
                    <h4>${post.title}</h4>
                    <p>${post.cat} • ₹${post.price}/hr • ${post.reviews} reviews</p>
                </div>
                <button class="btn btn-secondary btn-small" onclick="App.deletePost(${post.id})">
                    Delete
                </button>
            </div>
        `).join('');
    },

    deletePost(postId) {
        if (confirm('Are you sure you want to delete this post?')) {
            this.jobs = this.jobs.filter(j => j.id !== postId);
            this.currentUser.posts = this.currentUser.posts.filter(id => id !== postId);
            localStorage.setItem('lcUser', JSON.stringify(this.currentUser));
            this.updateStats();
            this.renderMyPosts();
            this.renderJobs(this.jobs);
        }
    }
};

// Initialize app
App.init();

// Close modal on outside click
document.getElementById('job-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        App.closeModal();
    }
});