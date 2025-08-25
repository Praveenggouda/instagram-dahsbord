  // Theme toggle functionality
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = themeToggle.querySelector('i');
        
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        });

        // Mock data for posts
        const mockPosts = [
            { id: 1, image: 'img/sunset.png', likes: 245, comments: 32, caption: 'Beautiful sunset views #sunset' },
            { id: 2, image: 'img/new.jpg', likes: 512, comments: 45, caption: 'New office setup! #workspace' },
            { id: 3, image: 'img/coffee.webp', likes: 128, comments: 12, caption: 'Coffee break ☕ #coffee' },
            { id: 4, image: 'img/trip.jpeg', likes: 867, comments: 93, caption: 'Weekend getaway #travel' },
            { id: 5, image: 'img/product.jpg', likes: 432, comments: 28, caption: 'Product launch day! #newproduct' },
            { id: 6, image: 'img/lounch.avif', likes: 321, comments: 17, caption: 'Team lunch #worklife' }
        ];

        // Load posts
        const postsGrid = document.getElementById('postsGrid');
        mockPosts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = 'post-card';
            postElement.innerHTML = `
                <img src="${post.image}" alt="Post ${post.id}" class="post-image">
                <div class="post-content">
                    <p>${post.caption}</p>
                    <div class="post-stats">
                        <span><i class="fas fa-heart"></i> ${post.likes}</span>
                        <span><i class="fas fa-comment"></i> ${post.comments}</span>
                    </div>
                </div>
            `;
            postsGrid.appendChild(postElement);
        });

        // Initialize charts
        const engagementCtx = document.getElementById('engagementChart').getContext('2d');
        const engagementChart = new Chart(engagementCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Engagement Rate (%)',
                    data: [12, 19, 15, 17, 22, 25],
                    borderColor: '#0095f6',
                    tension: 0.3,
                    fill: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });

        const followerCtx = document.getElementById('followerChart').getContext('2d');
        const followerChart = new Chart(followerCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'New Followers',
                    data: [120, 190, 150, 170, 220, 250],
                    backgroundColor: '#0095f6',
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });

        const performanceCtx = document.getElementById('performanceChart').getContext('2d');
        const performanceChart = new Chart(performanceCtx, {
            type: 'pie',
            data: {
                labels: ['High', 'Medium', 'Low'],
                datasets: [{
                    data: [45, 35, 20],
                    backgroundColor: [
                        '#0095f6',
                        '#6c757d',
                        '#dc3545'
                    ],
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        const demographicsCtx = document.getElementById('demographicsChart').getContext('2d');
        const demographicsChart = new Chart(demographicsCtx, {
            type: 'doughnut',
            data: {
                labels: ['18-24', '25-34', '35-44', '45+'],
                datasets: [{
                    data: [30, 40, 20, 10],
                    backgroundColor: [
                        '#0095f6',
                        '#6c757d',
                        '#20c997',
                        '#ffc107'
                    ],
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        // Drag and drop functionality
        const widgets = document.querySelectorAll('.widget');
        const container = document.getElementById('widgetsContainer');

        widgets.forEach(widget => {
            widget.addEventListener('dragstart', () => {
                widget.classList.add('dragging');
            });

            widget.addEventListener('dragend', () => {
                widget.classList.remove('dragging');
            });
        });

        container.addEventListener('dragover', e => {
            e.preventDefault();
            const afterElement = getDragAfterElement(container, e.clientY);
            const draggable = document.querySelector('.dragging');
            if (afterElement == null) {
                container.appendChild(draggable);
            } else {
                container.insertBefore(draggable, afterElement);
            }
        });

        function getDragAfterElement(container, y) {
            const draggableElements = [...container.querySelectorAll('.widget:not(.dragging)')];

            return draggableElements.reduce((closest, child) => {
                const box = child.getBoundingClientRect();
                const offset = y - box.top - box.height / 2;
                if (offset < 0 && offset > closest.offset) {
                    return { offset: offset, element: child };
                } else {
                    return closest;
                }
            }, { offset: Number.NEGATIVE_INFINITY }).element;
        }

        // Handle window resize for chart responsiveness
        window.addEventListener('resize', function() {
            engagementChart.resize();
            followerChart.resize();
            performanceChart.resize();
            demographicsChart.resize();
        });