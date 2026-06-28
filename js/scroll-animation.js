// 스크롤 기반 애니메이션

document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
});

/**
 * Intersection Observer를 이용한 스크롤 애니메이션
 */
function initScrollAnimations() {
    // 애니메이션할 요소들
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 지연 애니메이션을 위한 인덱스
                const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-up');
                const index = Array.from(elements).indexOf(entry.target);

                // 각 요소에 지연을 추가
                entry.target.style.animationDelay = `${index * 0.1}s`;
                entry.target.classList.add('visible');

                // 한 번 애니메이션되면 감시 해제
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 모든 애니메이션 요소 감시
    const animatedElements = document.querySelectorAll(
        '.fade-in, .fade-in-left, .fade-in-right, .fade-in-up'
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * 추가 스크롤 효과 (선택사항)
 */
function addScrollProgress() {
    const scrollProgress = document.createElement('div');
    scrollProgress.id = 'scroll-progress';
    scrollProgress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(to right, #3b82f6, #8b5cf6);
        width: 0%;
        z-index: 999;
        transition: width 0.1s ease;
    `;

    document.body.appendChild(scrollProgress);

    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = window.scrollY / windowHeight * 100;
        scrollProgress.style.width = scrolled + '%';
    });
}

// 스크롤 진행 바 활성화 (선택사항 - 주석처리됨)
// addScrollProgress();

console.log('스크롤 애니메이션 로드 완료');
