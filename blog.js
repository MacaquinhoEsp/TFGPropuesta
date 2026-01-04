// Blog JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Blog Filter Functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const blogPosts = document.querySelectorAll('.blog-post');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter posts
            let visiblePosts = 0;
            
            blogPosts.forEach(post => {
                if (category === 'todos' || post.dataset.category === category) {
                    post.style.display = 'flex';
                    post.style.opacity = '0';
                    post.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        post.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        post.style.opacity = '1';
                        post.style.transform = 'translateY(0)';
                    }, 50);
                    
                    visiblePosts++;
                } else {
                    post.style.display = 'none';
                }
            });
            
            // Show message if no posts
            const noPostsMsg = document.getElementById('no-posts-message');
            if (visiblePosts === 0) {
                if (!noPostsMsg) {
                    const message = document.createElement('div');
                    message.id = 'no-posts-message';
                    message.className = 'no-results';
                    message.innerHTML = `
                        <i class="fas fa-newspaper"></i>
                        <h3>No hay artículos en esta categoría</h3>
                        <p>Prueba con otra categoría o vuelve pronto para nuevos contenidos</p>
                    `;
                    document.querySelector('.blog-grid').parentNode.insertBefore(message, document.querySelector('.blog-grid').nextSibling);
                } else {
                    noPostsMsg.style.display = 'block';
                }
            } else if (noPostsMsg) {
                noPostsMsg.style.display = 'none';
            }
            
            // Reset pagination
            currentPage = 1;
            updatePagination();
        });
    });
    
    // Pagination
    const postsPerPage = 6;
    let currentPage = 1;
    
    function updatePagination() {
        const visiblePosts = Array.from(blogPosts).filter(post => 
            post.style.display !== 'none'
        );
        
        const totalPages = Math.ceil(visiblePosts.length / postsPerPage);
        
        // Update page info
        document.getElementById('page-info').textContent = `Página ${currentPage} de ${totalPages}`;
        
        // Show/hide posts based on current page
        const startIndex = (currentPage - 1) * postsPerPage;
        const endIndex = startIndex + postsPerPage;
        
        let postIndex = 0;
        visiblePosts.forEach((post, index) => {
            if (postIndex >= startIndex && postIndex < endIndex) {
                post.style.display = 'flex';
                post.style.opacity = '0';
                post.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    post.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    post.style.opacity = '1';
                    post.style.transform = 'translateY(0)';
                }, index * 100);
                
                postIndex++;
            } else {
                post.style.display = 'none';
            }
        });
        
        // Enable/disable buttons
        document.getElementById('prev-page').disabled = currentPage === 1;
        document.getElementById('next-page').disabled = currentPage === totalPages;
    }
    
    // Pagination button events
    document.getElementById('prev-page').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            updatePagination();
        }
    });
    
    document.getElementById('next-page').addEventListener('click', () => {
        const visiblePosts = Array.from(blogPosts).filter(post => 
            post.style.display !== 'none'
        );
        const totalPages = Math.ceil(visiblePosts.length / postsPerPage);
        
        if (currentPage < totalPages) {
            currentPage++;
            updatePagination();
        }
    });
    
    // Newsletter Form
    const newsletterForm = document.getElementById('newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            // Simple validation
            if (!validateEmail(email)) {
                showNewsletterMessage('Por favor, introduce un email válido', 'error');
                return;
            }
            
            // Simulate subscription
            showNewsletterMessage('¡Gracias por suscribirte! Te hemos enviado un email de confirmación.', 'success');
            
            // Reset form
            this.reset();
            
            // In a real application, you would send the data to your server
            // fetch('/api/newsletter/subscribe', {
            //     method: 'POST',
            //     headers: {'Content-Type': 'application/json'},
            //     body: JSON.stringify({ email: email })
            // })
            // .then(response => response.json())
            // .then(data => {
            //     showNewsletterMessage(data.message, data.success ? 'success' : 'error');
            // });
        });
    }
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    function showNewsletterMessage(message, type) {
        // Remove existing message
        const existingMessage = document.querySelector('.newsletter-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `newsletter-message ${type}`;
        messageDiv.textContent = message;
        messageDiv.style.padding = '15px';
        messageDiv.style.marginTop = '20px';
        messageDiv.style.borderRadius = 'var(--border-radius-sm)';
        messageDiv.style.textAlign = 'center';
        messageDiv.style.fontWeight = '600';
        
        if (type === 'success') {
            messageDiv.style.backgroundColor = 'rgba(40, 167, 69, 0.1)';
            messageDiv.style.color = 'var(--success)';
            messageDiv.style.border = '1px solid rgba(40, 167, 69, 0.3)';
        } else {
            messageDiv.style.backgroundColor = 'rgba(220, 53, 69, 0.1)';
            messageDiv.style.color = 'var(--danger)';
            messageDiv.style.border = '1px solid rgba(220, 53, 69, 0.3)';
        }
        
        newsletterForm.parentNode.insertBefore(messageDiv, newsletterForm.nextSibling);
        
        // Remove message after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
    
    // Set current year in footer
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // Initialize pagination
    updatePagination();
});