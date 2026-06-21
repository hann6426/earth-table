document.addEventListener('DOMContentLoaded', () => {
    
    // 코딩에 들어가는 모든 이미지 마우스 우클릭 복사 원천 방지
    document.addEventListener('contextmenu', (e) => {
        if (e.target.tagName === 'IMG') {
            e.preventDefault();
        }
    });

    // 1. 헤더 내비게이션 메뉴 상태 변경 처리 함수
    const navItems = document.querySelectorAll('.nav-item');
    const topUtilsLinks = document.querySelectorAll('.top-link');

    function clearAuthActiveTypography() {
        topUtilsLinks.forEach(link => link.classList.remove('active-auth-text'));
    }

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (!this.classList.contains('subpage-window-trigger') && !this.classList.contains('category-item') && !this.classList.contains('info-item')) {
                navItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
                clearAuthActiveTypography();
            }
        });
    });

    // 독립 멀티플 뷰포트 스위칭 기믹 및 피셔-예이츠 알고리즘 랜덤 셔플 모듈
    const originalMainBlock = document.getElementById('originalMainBlock');
    const subPage1Block = document.getElementById('subPage1Block');
    const loginBlock = document.getElementById('loginBlock');
    const signupBlock = document.getElementById('signupBlock');
    
    const subPageDynamicTitleKeyword = document.getElementById('subPageDynamicTitleKeyword');
    const subPageDynamicTitleSuffix = document.getElementById('subPageDynamicTitleSuffix');
    const subPageHeadlineIndicatorBoard = document.getElementById('subPageHeadlineIndicatorBoard');
    const subPageShufflableProductsGrid = document.getElementById('subPageShufflableProductsGrid');
    
    const subpageTriggers = document.querySelectorAll('.subpage-window-trigger');
    const headerLogoHomeTrigger = document.getElementById('headerLogoHomeTrigger');
    
    const headerLoginTrigger = document.getElementById('headerLoginTrigger');
    const headerSignupTrigger = document.getElementById('headerSignupTrigger');
    const loginToSignupRedirectTrigger = document.getElementById('loginToSignupRedirectTrigger');

    // 글로벌 윈도우 스위칭 허브 매니저
    function switchViewportWindow(targetBlock) {
        [originalMainBlock, subPage1Block, loginBlock, signupBlock].forEach(block => {
            if (block) block.classList.remove('active-window');
        });
        if (targetBlock) targetBlock.classList.add('active-window');
        window.scrollTo(0, 0);
    }

    // 서브 페이지1 그리드 아이템 피셔-예이츠 기반 무작위 셔플링 함수
    function shuffleSubPageGridItems() {
        if (!subPageShufflableProductsGrid) return;
        const targetCards = Array.from(subPageShufflableProductsGrid.children);
        
        const filteredCards = targetCards.filter(card => card !== subPageHeadlineIndicatorBoard);
        
        for (let i = filteredCards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            subPageShufflableProductsGrid.appendChild(filteredCards[j]);
            filteredCards.splice(j, 1);
        }
        autoRebindCartAndPickupBadgeEvents(); 
    }

    // 카테고리 링크 요소 일괄 이벤트 바인딩
    subpageTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            const triggerValue = this.getAttribute('data-name');

            // 📌 수정: 요구사항 반영 - 픽업 누르면 버튼 작동 무드만 유지하고 서브페이지 이동 원천 차단
            if (triggerValue === '픽업') {
                navItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
                clearAuthActiveTypography();
                return; 
            }

            if (this.classList.contains('nav-item')) {
                navItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
            }
            clearAuthActiveTypography();

            switchViewportWindow(subPage1Block);

            if (subPageHeadlineIndicatorBoard) {
                subPageHeadlineIndicatorBoard.style.display = 'flex'; 
                if (subPageDynamicTitleKeyword && subPageDynamicTitleSuffix) {
                    subPageDynamicTitleKeyword.textContent = triggerValue;
                    subPageDynamicTitleSuffix.textContent = ""; 
                }
            }

            shuffleSubPageGridItems();
        });
    });

    // 헤더 유틸 버튼 연동 컨트롤러 스위치 바인딩
    if (headerLoginTrigger) {
        headerLoginTrigger.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            clearAuthActiveTypography();
            headerLoginTrigger.classList.add('active-auth-text');
            switchViewportWindow(loginBlock);
        });
    }

    if (headerSignupTrigger) {
        headerSignupTrigger.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            clearAuthActiveTypography();
            headerSignupTrigger.classList.add('active-auth-text');
            switchViewportWindow(signupBlock);
        });
    }

    if (loginToSignupRedirectTrigger) {
        loginToSignupRedirectTrigger.addEventListener('click', () => {
            clearAuthActiveTypography();
            if (headerSignupTrigger) headerSignupTrigger.classList.add('active-auth-text');
            switchViewportWindow(signupBlock);
        });
    }

    // 상단 메인 검색창 입력 감지 서브 페이지1 분기 인터랙션
    const headerMainSearchField = document.getElementById('headerMainSearchField');
    const headerMainSearchSubmitBtn = document.getElementById('headerMainSearchSubmitBtn');

    function executeSearchWindowTransition() {
        if (!headerMainSearchField) return;
        const currentSearchText = headerMainSearchField.value.trim();

        if (currentSearchText !== "") {
            navItems.forEach(nav => nav.classList.remove('active'));
            clearAuthActiveTypography();
            switchViewportWindow(subPage1Block);

            if (subPageHeadlineIndicatorBoard) {
                subPageHeadlineIndicatorBoard.style.display = 'flex';
            }

            if (subPageDynamicTitleKeyword && subPageDynamicTitleSuffix) {
                subPageDynamicTitleKeyword.textContent = `'${currentSearchText}'`;
                subPageDynamicTitleSuffix.textContent = "에 대한 검색 결과";
            }

            shuffleSubPageGridItems();
        }
    }

    if (headerMainSearchSubmitBtn) headerMainSearchSubmitBtn.addEventListener('click', executeSearchWindowTransition);
    if (headerMainSearchField) {
        headerMainSearchField.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') executeSearchWindowTransition();
        });
    }

    // 좌측 상단 로고 클릭 시 홈 화면 원복 복귀
    if (headerLogoHomeTrigger) {
        headerLogoHomeTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            if ('history' in window) { history.scrollRestoration = 'manual'; }
            
            navItems.forEach(nav => nav.classList.remove('active'));
            if (navItems[1]) navItems[1].classList.add('active'); 
            clearAuthActiveTypography();

            switchViewportWindow(originalMainBlock);
        });
    }

    // 좌측 사이드 필터 아이템 클릭 제어 및 새로고침 기믹 연동
    const filterActionOptionRows = document.querySelectorAll('.filter-action-option-row');
    const filterWidgetRefreshBtn = document.getElementById('filterWidgetRefreshBtn');

    filterActionOptionRows.forEach(row => {
        row.addEventListener('click', function() {
            if (this.querySelector('.custom-radio-circle-box')) {
                filterActionOptionRows.forEach(r => r.classList.remove('radio-indicator-active'));
                this.classList.add('radio-indicator-active');
            }
            shuffleSubPageGridItems(); 
        });
    });

    if (filterWidgetRefreshBtn) {
        filterWidgetRefreshBtn.addEventListener('click', () => {
            filterActionOptionRows.forEach(r => r.classList.remove('radio-indicator-active'));
            if (filterActionOptionRows[0]) filterActionOptionRows[0].classList.add('radio-indicator-active');
            shuffleSubPageGridItems();
        });
    }

    // 회원가입 폼 커스텀 요소 제어 스크립트 모듈 (라디오, 체크박스 연동)
    const formRadioRows = document.querySelectorAll('.custom-radio-row');
    formRadioRows.forEach(row => {
        row.addEventListener('click', function() {
            formRadioRows.forEach(r => r.classList.remove('form-radio-active'));
            this.classList.add('form-radio-active');
        });
    });

    const allTermsAgreeRow = document.getElementById('allTermsAgreeRow');
    const childTermsRows = document.querySelectorAll('.terms-list .terms-row-item:not(.sub-toggle-check)');
    const subToggleChecks = document.querySelectorAll('.sub-toggle-check');

    if (allTermsAgreeRow) {
        allTermsAgreeRow.addEventListener('click', function() {
            this.classList.toggle('checkbox-active');
            const status = this.classList.contains('checkbox-active');
            
            childTermsRows.forEach(row => {
                if (status) row.classList.add('checkbox-active');
                else row.classList.remove('checkbox-active');
            });
            subToggleChecks.forEach(row => {
                if (status) row.classList.add('checkbox-active');
                else row.classList.remove('checkbox-active');
            });
        });
    }

    childTermsRows.forEach(row => {
        row.addEventListener('click', function() {
            this.classList.toggle('checkbox-active');
            
            if (this.id === 'benefitReceiveRow') {
                const status = this.classList.contains('checkbox-active');
                subToggleChecks.forEach(sub => {
                    if (status) sub.classList.add('checkbox-active');
                    else sub.classList.remove('checkbox-active');
                });
            }
            checkAllTermsConditionState();
        });
    });

    subToggleChecks.forEach(row => {
        row.addEventListener('click', function() {
            this.classList.toggle('checkbox-active');
            
            const benefitRow = document.getElementById('benefitReceiveRow');
            const anySubChecked = Array.from(subToggleChecks).some(sub => sub.classList.contains('checkbox-active'));
            
            if (anySubChecked && benefitRow) benefitRow.classList.add('checkbox-active');
            checkAllTermsConditionState();
        });
    });

    function checkAllTermsConditionState() {
        if (!allTermsAgreeRow) return;
        const allChecked = Array.from(childTermsRows).every(row => row.classList.contains('checkbox-active'));
        if (allChecked) allTermsAgreeRow.classList.add('checkbox-active');
        else allTermsAgreeRow.classList.remove('checkbox-active');
    }

    // 회원가입 완료 버튼 전용 하드코어 예외 벨리데이션 로직
    const signupCompleteBtn = document.getElementById('signupCompleteBtn');
    if (signupCompleteBtn) {
        signupCompleteBtn.addEventListener('click', () => {
            const requiredFields = document.querySelectorAll('.signup-form-group .auth-input.req');
            let formValid = true;

            requiredFields.forEach(field => {
                if (field.value.trim() === '') {
                    formValid = false;
                }
            });

            const requiredTerms = document.querySelectorAll('.term-required');
            requiredTerms.forEach(term => {
                if (!term.classList.contains('checkbox-active')) {
                    formValid = false;
                }
            });

            if (!formValid) {
                alert("필수로 입력해야 하는 정보입니다.");
                return;
            }

            alert("회원가입이 완료되었습니다!");
            clearAuthActiveTypography();
            if (headerLoginTrigger) headerLoginTrigger.classList.add('active-auth-text');
            switchViewportWindow(loginBlock);
        });
    }

    // 헤더 배지 실시간 산출 누적 시스템 로직
    let cartCount = 0;
    let pickupCount = 0;

    const cartBadge = document.getElementById('cartBadge');
    const pickupBadge = document.getElementById('pickupBadge');

    function autoRebindCartAndPickupBadgeEvents() {
        const cartButtons = document.querySelectorAll('.btn-add-to-cart');
        const pickupButtons = document.querySelectorAll('.btn-pickup-location');

        cartButtons.forEach(button => {
            button.removeEventListener('click', handleCartBadgeIncrementAction);
            button.addEventListener('click', handleCartBadgeIncrementAction);
        });

        pickupButtons.forEach(button => {
            button.removeEventListener('click', handlePickupBadgeIncrementAction);
            button.addEventListener('click', handlePickupBadgeIncrementAction);
        });
    }

    function handleCartBadgeIncrementAction() {
        cartCount++;
        if (cartBadge) {
            cartBadge.textContent = cartCount;
            cartBadge.style.display = 'flex'; 
        }
    }

    function handlePickupBadgeIncrementAction() {
        pickupCount++;
        if (pickupBadge) {
            pickupBadge.textContent = pickupCount;
            pickupBadge.style.display = 'flex'; 
        }
    }

    autoRebindCartAndPickupBadgeEvents();

    // 우측 플로팅 헬프센터 버튼 상태 토글 처리 기능 (팝업창 연동)
    const helpCenterBtn = document.getElementById('helpCenterBtn');
    const floatingContainer = document.getElementById('floatingContainer');

    if (helpCenterBtn && floatingContainer) {
        helpCenterBtn.addEventListener('click', () => {
            if (floatingContainer.classList.contains('mode-normal')) {
                floatingContainer.classList.remove('mode-normal');
                floatingContainer.classList.add('mode-active');
            } else if (floatingContainer.classList.contains('mode-active')) {
                floatingContainer.classList.remove('mode-active');
                floatingContainer.classList.add('mode-normal');
            } else {
                floatingContainer.classList.add('mode-active');
            }
        });
    }

    // 하단 글로벌 탭 메뉴 인터랙션 및 화면 전환 기능 연동 설계
    const popupNavBtns = document.querySelectorAll('.nav-item-btn');
    const popupHeaderTitle = document.getElementById('popupHeaderTitle');
    const popupInfoContent = document.getElementById('popupInfoContent');
    const popupChatContent = document.getElementById('popupChatContent');
    const popupSettingContent = document.getElementById('popupSettingContent'); 
    const infoChatShortcut = document.querySelector('.popup-shortcut-chat');

    function switchPopupTab(targetView) {
        popupNavBtns.forEach(btn => btn.classList.remove('active'));
        if (popupInfoContent.forEach) {
            popupInfoContent.forEach(layer => layer.classList.remove('active'));
        } else if (popupInfoContent.classList) {
            popupInfoContent.classList.remove('active');
        }
        popupChatContent.classList.remove('active');
        if (popupSettingContent) popupSettingContent.classList.remove('active'); 

        if (targetView === 'chat') {
            popupHeaderTitle.textContent = '고객센터';
            popupChatContent.classList.add('active');
            const chatTabBtn = document.querySelector('.nav-item-btn[data-target="chat"]');
            if (chatTabBtn) chatTabBtn.classList.add('active');
            autoScrollChatToBottom();
        } else if (targetView === 'info') {
            popupHeaderTitle.textContent = '정보';
            popupInfoContent.classList.add('active');
            const infoTabBtn = document.querySelector('.nav-item-btn[data-target="info"]');
            if (infoTabBtn) infoTabBtn.classList.add('active');
        } else if (targetView === 'setting') {
            popupHeaderTitle.textContent = '설정';
            if (popupSettingContent) popupSettingContent.classList.add('active');
            const settingTabBtn = document.querySelector('.nav-item-btn[data-target="setting"]');
            if (settingTabBtn) settingTabBtn.classList.add('active');
        }
    }

    popupNavBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            switchPopupTab(target);
        });
    });

    if (infoChatShortcut) {
        infoChatShortcut.addEventListener('click', () => {
            switchPopupTab('chat');
        });
    }

    // 익명/알림 토글 스위치 온오프 제어 클릭 핸들러 바인딩
    const toggleAnonymitySwitch = document.getElementById('toggleAnonymitySwitch');
    const toggleAlarmSwitch = document.getElementById('toggleAlarmSwitch');

    if (toggleAnonymitySwitch) {
        toggleAnonymitySwitch.addEventListener('click', function() {
            this.classList.toggle('active'); 
        });
    }

    if (toggleAlarmSwitch) {
        toggleAlarmSwitch.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    }

    // 팝업 내부 실시간 채팅 송수신 시뮬레이션 엔진 로직
    const chatKeywordsGrid = document.getElementById('chatKeywordsGrid');
    const chatDynamicMessages = document.getElementById('chatDynamicMessages');
    const chatGuideBottomWrap = document.getElementById('chatGuideBottomWrap');
    const chatMessageField = document.getElementById('chatMessageField');
    const chatSendActionButton = document.getElementById('chatSendActionButton');
    const chatMainScroller = document.getElementById('chatMainScroller');

    function autoScrollChatToBottom() {
        if (chatMainScroller) {
            chatMainScroller.scrollTop = chatMainScroller.scrollHeight;
        }
    }

    function appendChatBubble(senderType, messageText) {
        if (chatKeywordsGrid) {
            chatKeywordsGrid.style.display = 'none';
        }
        if (chatGuideBottomWrap) {
            chatGuideBottomWrap.style.display = 'none';
        }

        const bubbleElement = document.createElement('div');
        bubbleElement.classList.add('chat-bubble', senderType);
        bubbleElement.textContent = messageText;
        chatDynamicMessages.appendChild(bubbleElement);
        
        autoScrollChatToBottom();
    }

    function executeMessageTransmission(text) {
        if (!text.trim()) return;
        appendChatBubble('user', text);
        setTimeout(() => {
            appendChatBubble('system', '현재는 운영 시간이 아닙니다. 운영 시간에 다시 문의해 주세요!');
        }, 300);
    }

    const keywordButtons = document.querySelectorAll('.keyword-item');
    keywordButtons.forEach(button => {
        button.addEventListener('click', function() {
            const msg = this.getAttribute('data-msg');
            executeMessageTransmission(msg);
        });
    });

    if (chatSendActionButton && chatMessageField) {
        chatSendActionButton.addEventListener('click', () => {
            const typedText = chatMessageField.value;
            if (typedText.trim() !== '') {
                executeMessageTransmission(typedText);
                chatMessageField.value = '';
            }
        });

        chatMessageField.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const typedText = chatMessageField.value;
                if (typedText.trim() !== '') {
                    executeMessageTransmission(typedText);
                    chatMessageField.value = '';
                }
            }
        });
    }

    // 가로 스크롤바 드래그 감도 제어 구현
    const slider = document.querySelector('.banner-slider');
    let isDown = false;
    let startX;
    let scrollLeft;

    if (slider) {
        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });
        slider.addEventListener('mouseleave', () => {
            isDown = false;
        });
        slider.addEventListener('mouseup', () => {
            isDown = false;
        });
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 3.5; 
            slider.scrollLeft = scrollLeft - walk;
        });
    }
});