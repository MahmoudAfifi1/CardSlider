// Initialize Swiper
let cardSwiper;

// Card Interactions and Animations
document.addEventListener('DOMContentLoaded', function () {
    // Initialize Swiper
    initializeSwiper();

    // Get all cards
    const cards = document.querySelectorAll('.card-item');
    const messageButtons = document.querySelectorAll('.message-button');

    // Add click animation to cards
    cards.forEach(card => {
        card.addEventListener('click', function () {
            // Add pulse animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);

            // Add ripple effect
            createRipple(card, event);
        });
    });

    // Message button functionality
    messageButtons.forEach(button => {
        button.addEventListener('click', function (event) {
            event.stopPropagation(); // Prevent card click

            // Get user name from the card
            const card = this.closest('.card-item');
            const userName = card.querySelector('.user-name').textContent;
            const profession = card.querySelector('.user-profession').textContent;

            // Show message modal or alert
            showMessageModal(userName, profession);

            // Button animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Staggered card appearance animation
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
});

// Initialize Swiper Function
function initializeSwiper() {
    cardSwiper = new Swiper('.card-swiper', {
        // Swiper configuration
        slidesPerView: 1,
        spaceBetween: 30,
        centeredSlides: true,
        grabCursor: true,

        // Responsive breakpoints
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 40,
            },
            1200: {
                slidesPerView: 3,
                spaceBetween: 50,
            }
        },

        // Navigation
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // Pagination
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },

        // Autoplay (optional)
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },

        // Loop
        loop: true,

        // Speed
        speed: 800,

        // Effects
        effect: 'slide',

        // Accessibility
        a11y: {
            prevSlideMessage: 'Previous slide',
            nextSlideMessage: 'Next slide',
            firstSlideMessage: 'This is the first slide',
            lastSlideMessage: 'This is the last slide',
        },

        // Keyboard control
        keyboard: {
            enabled: true,
            onlyInViewport: true,
        },

        // Mouse wheel control
        mousewheel: {
            invert: false,
        },

        // Events
        on: {
            init: function () {
                console.log('Swiper initialized');
                // Trigger card animations when swiper initializes
                triggerCardAnimations();
            },
            slideChange: function () {
                console.log('Slide changed to:', this.activeIndex);
                // Add any slide change logic here
            },
        }
    });
}

// Trigger card animations
function triggerCardAnimations() {
    const activeSlide = document.querySelector('.swiper-slide-active .card-item');
    if (activeSlide) {
        activeSlide.style.transform = 'scale(1.02)';
        activeSlide.style.transition = 'transform 0.3s ease';

        setTimeout(() => {
            activeSlide.style.transform = 'scale(1)';
        }, 200);
    }
}

// Create ripple effect on click
function createRipple(element, event) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';

    ripple.classList.add('ripple');
    element.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Show message modal
function showMessageModal(userName, profession) {
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.innerHTML = `
        <div class="modal-content">
            <h3>Send Message to ${userName}</h3>
            <p><strong>Profession:</strong> ${profession}</p>
            <div class="modal-body">
                <textarea
                    placeholder="Type your message here..."
                    class="message-textarea"
                    rows="4"
                ></textarea>
            </div>
            <div class="modal-buttons">
                <button class="btn-cancel">Cancel</button>
                <button class="btn-send">Send Message</button>
            </div>
        </div>
    `;

    // Add modal styles
    const modalStyles = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
            display: flex;
        }
        
        .modal-overlay.show {
            opacity: 1;
        }
        
        .modal-content {
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 15px;
            padding: 30px;
            max-width: 400px;
            width: 90%;
            backdrop-filter: blur(20px);
            transform: scale(0.7);
            transition: transform 0.3s ease;
        }
        
        .modal-overlay.show .modal-content {
            transform: scale(1);
        }
        
        .modal-content h3 {
            color: #fff;
            margin-bottom: 10px;
            font-size: 1.3rem;
            font-weight: 600;
        }
        
        .modal-content p {
            color: rgba(255, 255, 255, 0.8);
            margin-bottom: 20px;
            font-size: 0.9rem;
        }
        
        .message-textarea {
            width: 100%;
            padding: 15px;
            border: 2px solid rgba(255, 255, 255, 0.2);
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.1);
            color: #fff;
            font-size: 1rem;
            resize: vertical;
            outline: none;
            transition: border-color 0.3s ease;
        }
        
        .message-textarea:focus {
            border-color: rgba(255, 255, 255, 0.5);
        }
        
        .message-textarea::placeholder {
            color: rgba(255, 255, 255, 0.5);
        }
        
        .modal-buttons {
            display: flex;
            gap: 15px;
            margin-top: 20px;
            justify-content: flex-end;
        }
        
        .btn-cancel, .btn-send {
            padding: 12px 20px;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        
        .btn-cancel {
            background: rgba(255, 255, 255, 0.1);
            color: rgba(255, 255, 255, 0.8);
            border: 2px solid rgba(255, 255, 255, 0.2);
        }
        
        .btn-cancel:hover {
            background: rgba(255, 255, 255, 0.2);
            color: #fff;
        }
        
        .btn-send {
            background: rgba(255, 255, 255, 0.9);
            color: #030728;
            border: 2px solid transparent;
        }
        
        .btn-send:hover {
            background: transparent;
            border-color: rgba(255, 255, 255, 0.8);
            color: #fff;
            transform: translateY(-2px);
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;

    // Add modal styles to head
    if (!document.querySelector('#modal-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'modal-styles';
        styleSheet.textContent = modalStyles;
        document.head.appendChild(styleSheet);

        // Add the missing align-items and justify-content to modal-overlay
        styleSheet.textContent = modalStyles.replace(
            'display: flex;',
            'display: flex;\n            align-items: center;\n            justify-content: center;\n            z-index: 1000;\n            opacity: 0;\n            transition: opacity 0.3s ease;'
        );
    }

    // Add modal to body
    document.body.appendChild(modalOverlay);

    // Show modal
    setTimeout(() => {
        modalOverlay.classList.add('show');
    }, 10);

    // Handle modal interactions
    const cancelBtn = modalOverlay.querySelector('.btn-cancel');
    const sendBtn = modalOverlay.querySelector('.btn-send');
    const textarea = modalOverlay.querySelector('.message-textarea');

    cancelBtn.addEventListener('click', closeModal);
    sendBtn.addEventListener('click', sendMessage);
    modalOverlay.addEventListener('click', function (event) {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });

    function closeModal() {
        modalOverlay.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(modalOverlay);
        }, 300);
    }

    function sendMessage() {
        const message = textarea.value.trim();
        if (message) {
            alert(`Message sent to ${userName}:\n\n"${message}"`);
            closeModal();
        } else {
            alert('Please enter a message');
        }
    }
}