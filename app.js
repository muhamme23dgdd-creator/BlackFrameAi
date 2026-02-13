// Prompts page functionality
if (document.getElementById('promptsGrid')) {
    let allPrompts = [];
    let displayedPrompts = 0;
    const promptsPerPage = 12;

    // Load prompts from JSON
    fetch('prompts-data.json')
        .then(response => response.json())
        .then(data => {
            allPrompts = data;
            displayPrompts(allPrompts.slice(0, promptsPerPage));
            displayedPrompts = promptsPerPage;
        })
        .catch(error => console.error('Error loading prompts:', error));

    function displayPrompts(prompts) {
        const grid = document.getElementById('promptsGrid');
        
        prompts.forEach((prompt, index) => {
            const card = document.createElement('div');
            card.className = 'prompt-card';
            card.style.animationDelay = `${index * 0.05}s`;
            
            card.innerHTML = `
                <span class="prompt-category">${prompt.category}</span>
                <h3 class="prompt-title">${prompt.title}</h3>
                <p class="prompt-description">${prompt.description}</p>
                <button class="copy-button" data-prompt="${prompt.prompt}">Copy Prompt</button>
            `;
            
            grid.appendChild(card);
        });

        // Add copy functionality
        document.querySelectorAll('.copy-button').forEach(button => {
            button.addEventListener('click', function() {
                const promptText = this.getAttribute('data-prompt');
                navigator.clipboard.writeText(promptText).then(() => {
                    this.textContent = 'Copied!';
                    this.classList.add('copied');
                    setTimeout(() => {
                        this.textContent = 'Copy Prompt';
                        this.classList.remove('copied');
                    }, 2000);
                });
            });
        });
    }

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');

    function filterPrompts() {
        const searchTerm = searchInput.value.toLowerCase();
        const category = categoryFilter.value;

        const filtered = allPrompts.filter(prompt => {
            const matchesSearch = prompt.title.toLowerCase().includes(searchTerm) ||
                                prompt.description.toLowerCase().includes(searchTerm) ||
                                prompt.prompt.toLowerCase().includes(searchTerm);
            const matchesCategory = category === 'all' || prompt.category === category;
            return matchesSearch && matchesCategory;
        });

        const grid = document.getElementById('promptsGrid');
        grid.innerHTML = '';
        displayPrompts(filtered.slice(0, promptsPerPage));
        displayedPrompts = Math.min(promptsPerPage, filtered.length);

        // Update load more button
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (filtered.length <= displayedPrompts) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
        }
    }

    if (searchInput) {
        searchInput.addEventListener('input', filterPrompts);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterPrompts);
    }

    // Load more functionality
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const searchTerm = searchInput.value.toLowerCase();
            const category = categoryFilter.value;

            const filtered = allPrompts.filter(prompt => {
                const matchesSearch = prompt.title.toLowerCase().includes(searchTerm) ||
                                    prompt.description.toLowerCase().includes(searchTerm);
                const matchesCategory = category === 'all' || prompt.category === category;
                return matchesSearch && matchesCategory;
            });

            const nextBatch = filtered.slice(displayedPrompts, displayedPrompts + promptsPerPage);
            displayPrompts(nextBatch);
            displayedPrompts += nextBatch.length;

            if (displayedPrompts >= filtered.length) {
                this.style.display = 'none';
            }
        });
    }
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const steps = document.querySelectorAll(".guide-step");

    steps.forEach(step => {
        // создаём кнопку открытия
        const header = document.createElement("div");
        header.classList.add("step-header");
        header.innerHTML = `<h3>${step.querySelector("h3").innerText}</h3>`;
        const originalTitle = step.querySelector("h3");
        originalTitle.style.display = "none";
        step.prepend(header);

        header.addEventListener("click", () => {
            step.classList.toggle("active");
        });
    });
});