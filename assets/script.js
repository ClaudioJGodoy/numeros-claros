        // =========================================================================
        // CONFIGURACIÓN PRINCIPAL: Reemplazá este número por tu WhatsApp real
        // Formato internacional sin "+" ni espacios (Ej: 549 + 2901 + número)
        // =========================================================================
        const WHATSAPP_NUMBER = "5492901000000";

        document.addEventListener('DOMContentLoaded', () => {
            // Inicializar íconos Lucide
            if (window.lucide) {
                lucide.createIcons();
            }

            // Año dinámico en footer
            document.getElementById('year').textContent = new Date().getFullYear();

            // Helper para construir URL de WhatsApp limpia
            function buildWhatsAppUrl(message) {
                return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            }

            // Asignar enlaces dinámicos a todos los botones .wa-link
            document.querySelectorAll('.wa-link').forEach(link => {
                const msg = link.getAttribute('data-wa-message') || "Hola Números Claros, me gustaría hacer una consulta.";
                link.href = buildWhatsAppUrl(msg);
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            });

            // Selector rápido de tema en la sección de contacto
            const topicButtons = document.querySelectorAll('.topic-pill');
            const ctaWhatsappMainBtn = document.getElementById('ctaWhatsappMainBtn');
            let selectedTopic = "Rentabilidad y precios";

            function updateMainCtaLink() {
                const text = `Hola Números Claros, me gustaría conversar sobre "${selectedTopic}" para mi empresa.`;
                ctaWhatsappMainBtn.href = buildWhatsAppUrl(text);
            }

            topicButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    topicButtons.forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    selectedTopic = btn.getAttribute('data-topic');
                    updateMainCtaLink();
                });
            });

            // Inicializar enlace principal
            updateMainCtaLink();

            // Barra superior discreta de progreso de lectura
            const scrollProgress = document.getElementById('scrollProgress');
            window.addEventListener('scroll', () => {
                const scrollTop = window.scrollY || document.documentElement.scrollTop;
                const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
                scrollProgress.style.width = `${scrollPercent}%`;
            }, { passive: true });

            // Animación sutil de aparición al hacer scroll (IntersectionObserver)
            const revealElements = document.querySelectorAll('.reveal');
            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -25px 0px'
            });

            revealElements.forEach(el => revealObserver.observe(el));
        });

                tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Plus Jakarta Sans', 'sans-serif'],
                    },
                    colors: {
                        brand: {
                            dark: '#0D5C26',
                            darker: '#09421B',
                            lime: '#78C234',
                            limeLight: '#8ED448',
                            slateBg: '#F8FAFC',
                            ink: '#0F172A',
                            body: '#334155'
                        }
                    },
                    boxShadow: {
                        'executive': '0 12px 32px -8px rgba(15, 23, 42, 0.06)',
                        'card-hover': '0 16px 36px -10px rgba(13, 92, 38, 0.12)',
                    }
                }
            }
        }
       