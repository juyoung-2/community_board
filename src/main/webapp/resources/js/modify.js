// modify.js
console.log('modify.js 실행');

// =========================
// CSS 로딩
// =========================
const CSS_FILE_PATH = '/resources/css/modify.css';
const linkEle = document.createElement('link');
linkEle.rel = 'stylesheet';
linkEle.type = 'text/css';
linkEle.href = CSS_FILE_PATH;
document.head.appendChild(linkEle);

// =========================
// DOM 로딩 이후 실행
// =========================
document.addEventListener('DOMContentLoaded', () => {

    const f = document.forms[0];
    if (!f) {
        console.error('form not found');
        return;
    }

    // =========================
    // 버튼 이벤트
    // =========================
    document.querySelectorAll("button").forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.id;

            if (type === 'modifyBtn') {
                modify();
            } else if (type === 'removeBtn') {
                remove();
            } else if (type === 'indexBtn') {
                moveIndex();
            }
        });
    });

    // =========================
    // 게시글 수정
    // =========================
    function modify() {

        if (f.title.value.trim() === '') {
            alert("제목을 입력해주세요.");
            return;
        }
        if (f.content.value.trim() === '') {
            alert("내용을 입력해주세요.");
            return;
        }

        // -------------------------
        // 기존 attachList hidden 제거 (사용자가 파일을 삭제했을 수도 있으므로. 안전장치)
        // -------------------------
        f.querySelectorAll("input[name^='attachList']").forEach(e => e.remove());

        // -------------------------
        // 화면에 남아있는 첨부파일 기준으로 attachList 재생성
        // -------------------------
        const liElements = document.querySelectorAll('.uploadResult ul li');

        liElements.forEach((li, index) => {
            const uuid = li.dataset.uuid;
            const uploadPath = li.dataset.path;
            const fileName = li.dataset.filename;

            if (!uuid || !uploadPath || !fileName) return; //데이터가 하나라도 없으면 해당 파일은 무시
            
            //form 안에 보이지 않는 데이터(input type=hidden)를 동적으로 추가하는 것
            appendHidden(`attachList[${index}].uuid`, uuid); //uuid 값을 이 hidden input에 대입하는 것
            appendHidden(`attachList[${index}].uploadPath`, uploadPath);
            appendHidden(`attachList[${index}].fileName`, fileName);
        });

        // -------------------------
        // pageNum / amount 유지
        // -------------------------
        const storageData = getStorageData();

        //appendOrUpdateHidden: form 안에 같은 name의 hidden input이 있으면 값을 바꾸고, 없으면 새로 하나 만들어서 값을 넣는 함수
        appendOrUpdateHidden('pageNum', storageData.pageNum); //pageNum: 키(현재 보고 있던 목록의 페이지 번호)
        appendOrUpdateHidden('amount', storageData.amount); //amount: 키(한 페이지에 보여줄 게시글 개수)

        // -------------------------
        // submit
        // -------------------------
        f.action = '/board/modify';
        f.method = 'post';
        f.submit();
    }

    // =========================
    // 게시글 삭제
    // =========================
    function remove() {
        if (!confirm("글을 삭제하시겠습니까?")) return;

        //게시글 번호 확보
        const bnoEle = f.bno; 

        //form 안에 있는 모든 자식 요소 제거
        f.innerHTML = '';

        // 아까 따로 잡아둔 bno만 다시 추가
        f.appendChild(bnoEle); //삭제에 필요한 최소 조건만 유지

        const storageData = getStorageData(); //페이지 정보 복구

        //삭제 후 목록으로 돌아갈 때, 원래 보던 페이지 유지
        // appendHidden: 무조건 새 hidden input 생성하는 함수
        appendHidden('pageNum', storageData.pageNum);

        f.action = '/board/remove';
        f.method = 'post';
        f.submit();
    }

    // =========================
    // 유틸 함수
    // =========================
    function appendHidden(name, value) { //hidden input을 무조건 하나 더 붙임
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        f.appendChild(input);
    }

    function appendOrUpdateHidden(name, value) { //hidden input을 key(name) 기준으로 하나만 유지함
        let input = f.querySelector(`input[name='${name}']`);
        if (!input) {
            input = document.createElement('input');
            input.type = 'hidden';
            input.name = name;
            f.appendChild(input);
        }
        input.value = value;
    }
});
