console.log('upload.js 실행');

// =========================
// 파일 업로드 전처리
// =========================
const regex = new RegExp("(.*?)\\.(exe|sh|zip|alz)$"); //파일명 및 확장자 정규식
const MAX_SIZE = 5242880; // 5MB

function checkExtension(fileName, fileSize) {
    if (fileSize >= MAX_SIZE) { //파일 크기 검사
        alert("파일 사이즈 초과");
        return false;
    }
    if (regex.test(fileName)) { //파일 확장자 검사
        alert("해당 종류의 파일은 업로드할 수 없습니다.");
        return false;
    }
    return true; //통과
}

// =========================
// DOM 안전 가드
// =========================
// 브라우저가 HTML을 다 읽고 DOM(화면 구조)을 완성한 뒤에 안쪽 코드를 실행하라는 뜻
// JS가 먼저 실행되면 querySelector로 찾으려는 요소가 없어서 에러가 남
document.addEventListener('DOMContentLoaded', () => {

    const uploadUL = document.querySelector('.uploadResult ul');
    const fileInput = document.querySelector('input[type="file"]');

    if (!uploadUL || !fileInput) return;

    // =========================
    // 기존 첨부파일 상태 관리
    // =========================
    let attachFiles = [];

    // JSP에서 출력된 기존 파일 읽기
    document.querySelectorAll(".uploadResult li").forEach(li => {
        // push의 인자는 객체
        attachFiles.push({
            uuid: li.dataset.uuid, //uuid, uploadPath, fileName는 동적 타이핑
            uploadPath: li.dataset.path,
            fileName: li.dataset.filename
        });
    });

    // =========================
    // 화면 렌더링
    // =========================
    function renderAttachList() {
        uploadUL.innerHTML = '';

        attachFiles.forEach(file => {
            const li = document.createElement('li');
            li.dataset.uuid = file.uuid; //dataset은 DOM 요소와 JS 데이터(attachFiles)를 연결하는 다리 역할
            li.dataset.path = file.uploadPath;
            li.dataset.filename = file.fileName;

            li.innerHTML = `
                ${file.fileName}
                <span data-uuid="${file.uuid}"> X </span>
            `;
            uploadUL.appendChild(li);
        });
    }
    renderAttachList();

    // =========================
    // 파일 업로드
    // =========================
    fileInput.addEventListener('change', async () => {
        const files = fileInput.files;
        const formData = new FormData();

        for (let i = 0; i < files.length; i++) {
            if (!checkExtension(files[i].name, files[i].size)) {
                return;
            }
            //같은 key 이름으로 여러 값을 담을 수 있는 특수한 객체
            formData.append('uploadFile', files[i]); //uploadFile: key
        }

        try {
            const response = await fetch('/uploadAsyncAction', {
                method: 'post',
                body: formData
            });
            const data = await response.json();

            attachFiles = attachFiles.concat(data); //기존 파일 목록(attachFiles)에 새로 업로드된 파일 정보를 합침
            renderAttachList(); //화면을 다시 그려서 업로드된 파일 목록을 <li>로 표시
            // 이전 값과 새 값이 같으면 change 이벤트를 발생시키지 않음
            fileInput.value = ''; //파일 입력창을 초기화 (같은 파일 선택 가능하게. 버퍼를 깨끗히 비워두는 느낌)
        } catch (err) {
            console.error(err);
        }
    });

    // =========================
    // 파일 삭제 (화면 + 상태만)
    // =========================
    uploadUL.addEventListener('click', async (e) => {
        if (e.target.tagName !== 'SPAN') return;

        const uuid = e.target.dataset.uuid;
        if (!uuid) return;

        if (!confirm("파일을 삭제하시겠습니까?")) return;

        try {
            const response = await fetch('/deleteFile', {
                method: 'post',
                body: uuid,
                headers: { 'Content-Type': 'text/plain' }
            });
            const result = await response.text();

            if (result === 'deleted') {
                // f는 attachFiles의 각 요소(첨부파일 객체)
                attachFiles = attachFiles.filter(f => f.uuid !== uuid); //삭제하려는 파일의 uuid와 같지 않은 것만 남김
                renderAttachList(); //화면에 첨부파일 목록을 다시 그려주는 역할 (상태(attachFiles)와 화면(UI)를 동기화)
            }
        } catch (err) {
            console.error(err);
        }
    });

});
