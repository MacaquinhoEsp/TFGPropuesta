// Privacy Policy JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // Back to top button
    const backToTopButton = document.createElement('button');
    backToTopButton.className = 'back-to-top';
    backToTopButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTopButton.setAttribute('aria-label', 'Volver arriba');
    document.body.appendChild(backToTopButton);
    
    // Show/hide back to top button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    // Scroll to top functionality
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const header = document.getElementById('main-header');
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Create table of contents if there are many sections
    const policySections = document.querySelectorAll('.policy-section');
    
    if (policySections.length >= 5) {
        const tocContainer = document.createElement('div');
        tocContainer.className = 'toc-container';
        tocContainer.innerHTML = `
            <h3><i class="fas fa-list"></i> Índice de contenidos</h3>
            <ul class="toc-list"></ul>
        `;
        
        const tocList = tocContainer.querySelector('.toc-list');
        
        policySections.forEach((section, index) => {
            const heading = section.querySelector('h2');
            if (heading) {
                const headingText = heading.textContent;
                const headingId = `section-${index + 1}`;
                
                // Add ID to heading for linking
                heading.id = headingId;
                
                // Add to table of contents
                const listItem = document.createElement('li');
                const link = document.createElement('a');
                link.href = `#${headingId}`;
                link.textContent = headingText;
                listItem.appendChild(link);
                tocList.appendChild(listItem);
            }
        });
        
        // Insert table of contents after the first paragraph
        const policyContent = document.querySelector('.policy-content');
        const policyUpdate = document.querySelector('.policy-update');
        
        if (policyContent && policyUpdate) {
            policyContent.insertBefore(tocContainer, policyUpdate.nextSibling);
        }
    }
    
    // Highlight current section in table of contents
    if (document.querySelector('.toc-container')) {
        const tocLinks = document.querySelectorAll('.toc-list a');
        const sections = document.querySelectorAll('.policy-section');
        
        window.addEventListener('scroll', () => {
            let currentSection = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (window.scrollY >= (sectionTop - 200)) {
                    const heading = section.querySelector('h2');
                    if (heading) {
                        currentSection = heading.id;
                    }
                }
            });
            
            tocLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');
                    link.style.color = 'var(--primary-blue)';
                    link.style.fontWeight = '600';
                } else {
                    link.style.color = '';
                    link.style.fontWeight = '';
                }
            });
        });
    }
    
    // Print policy button
    const printButton = document.createElement('button');
    printButton.className = 'btn btn-primary';
    printButton.innerHTML = '<i class="fas fa-print"></i> Imprimir política';
    printButton.style.marginTop = '30px';
    printButton.style.display = 'block';
    printButton.style.marginLeft = 'auto';
    printButton.style.marginRight = 'auto';
    
    printButton.addEventListener('click', () => {
        window.print();
    });
    
    // Add print button at the end of the policy content
    const policySectionsContainer = document.querySelector('.policy-content');
    if (policySectionsContainer) {
        policySectionsContainer.appendChild(printButton);
    }
    
    // Print styles
    const style = document.createElement('style');
    style.textContent = `
        @media print {
            header, footer, .back-to-top, .btn, .toc-container {
                display: none !important;
            }
            
            .policy-content {
                max-width: 100% !important;
                padding: 0 !important;
            }
            
            .policy-section {
                page-break-inside: avoid;
                border-bottom: 1px solid #ddd !important;
            }
            
            body {
                font-size: 12pt !important;
                line-height: 1.5 !important;
                color: #000 !important;
                background: white !important;
            }
        }
    `;
    document.head.appendChild(style);
});