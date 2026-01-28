console.log("join.js 실행...");
// 브라우저는 HTML을 위에서 아래로 읽으면서 DOM(Document Object Model)을 만든 뒤, CSS/JS를 적용
// 만약 스크립트가 너무 일찍 실행되면, 아직 DOM 요소가 만들어지지 않아 querySelector 같은 코드가 null을 반환할 수 있음
// DOM이 완전히 준비된 뒤에만 코드가 실행되도록 보장 (DOM 요소가 준비되기 전에 JS가 실행되는 걸 막기 위한 안전장치)
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');             
    const useridInput = document.querySelector('input[name="userId"]');
    const idCheckMsg = document.createElement('span');     
    
    // useridInput 바로 뒤에 idCheckMsg를 삽입
    useridInput.insertAdjacentElement('afterend', idCheckMsg);  // afterend: 해당 요소 바로 뒤에 붙임

    let isDuplicate = false;

    // 아이디 입력창에서 포커스가 빠져나갈 때(blur 이벤트) 실행
    useridInput.addEventListener('blur', function() { //사용자가 입력을 마치고 다른 곳을 클릭했을 때 아이디 중복 체크를 수행
        const userid = this.value.trim();
        if (!userid) {
            idCheckMsg.textContent = '';
            isDuplicate = false;
            return;
        }

		//encodeURIComponent: 특수문자 깨짐 방지. 한글, 공백, ?, & 보호
		//${} → JS 템플릿 리터럴에서 값 삽입 문법(문자열로 인식 시키지 않기 위해 사용)
        fetch(`/member/checkId?userid=${encodeURIComponent(userid)}`)
            .then(res => {
                if (!res.ok) throw new Error('네트워크 오류');
                return res.json();
            })
            .then(data => { // 첫 번째 res.json()을 data로 받음
                if(data.duplicate){
                    idCheckMsg.textContent = '이미 존재하는 아이디입니다.';
                    idCheckMsg.style.color = 'red';
                    isDuplicate = true;
                } else {
                    idCheckMsg.textContent = '사용 가능한 아이디입니다.';
                    idCheckMsg.style.color = 'green';
                    isDuplicate = false;
                }
            })
            .catch(err => {
                console.error(err);
                idCheckMsg.textContent = '체크 중 오류 발생';
                idCheckMsg.style.color = 'orange';
                isDuplicate = false;
            });
    });

    // 포커스를 다른 곳으로 옮기지 않고 바로 "가입" 버튼 클릭 시, 
    // blur 이벤트가 실행되지 않아 isDuplicate 값이 최신 상태가 아닐 수 있으므로 한번 더 체크
    form.addEventListener('submit', function(e) {
        if(isDuplicate){
            e.preventDefault(); 
            alert('이미 존재하는 아이디입니다. 다른 아이디를 사용하세요.');
            useridInput.focus();
        }
    });
});
