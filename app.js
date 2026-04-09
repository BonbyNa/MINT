/**
 * app.js - MINT 사회인지평가 SPA 로직
 */

document.addEventListener("DOMContentLoaded", () => {
    // Front Page Event Listeners
    const btnStartFront = document.getElementById('btnStartFront');
    if (btnStartFront) {
        btnStartFront.addEventListener('click', () => {
            navigateTo('page-info');
        });
    }

    const btnExit = document.getElementById('btnExit');
    if (btnExit) {
        btnExit.addEventListener('click', () => {
            // 종료 버튼 클릭 시 처리 (예: 알람창 또는 창 닫기 시도)
            if(confirm("검사를 종료하시겠습니까?")) {
                window.close(); // 브라우저 보안 정책에 따라 동작하지 않을 수 있음
            }
        });
    }
});

/**
 * 페이지 전환 함수
 * @param {string} targetPageId 활성화할 페이지의 ID
 */
function navigateTo(targetPageId) {
    const pages = document.querySelectorAll('.page');
    const target = document.getElementById(targetPageId);

    if (!target) return;

    // 모든 페이지 숨기기
    pages.forEach(page => {
        if (page.classList.contains('active')) {
            page.classList.remove('active');
            
            // CSS 애니메이션 시간에 맞춰 display:none 변경
            setTimeout(() => {
                // 아직도 active 클래스가 없다면 처리 (빠른 클릭 방지)
                if (!page.classList.contains('active')) {
                    page.classList.add('hidden');
                }
            }, 400); 
        }
    });

    // 다음 페이지 보이기
    // 디스플레이 none 제거 후 reflow를 발생시켜 애니메이션 트리거
    target.classList.remove('hidden');
    
    // 강제 리플로우 (브라우저가 렌더링하도록 함)
    void target.offsetWidth; 
    
    target.classList.add('active');
}
