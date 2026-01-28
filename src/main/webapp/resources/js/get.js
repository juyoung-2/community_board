// --- CSS 파일 추가
// 1. 파일 경로들을 배열로 설정
const CSS_FILE_PATHS = [
	'/resources/css/get.css',
	'/resources/css/modal.css'
];

// 2. 반복문으로 link 태그 생성 및 head에 추가
CSS_FILE_PATHS.forEach(path => {
	const linkEle = document.createElement('link');
	linkEle.rel = 'stylesheet';
	linkEle.type = 'text/css';
	linkEle.href = path;
	document.head.appendChild(linkEle);
});

// form 받아오기
const f = document.forms[0];

// 버튼 클릭 이벤트 부여
document.querySelectorAll("button").forEach(btn =>{
	btn.addEventListener('click', ()=>{
    let type = btn.id;

    // 수정 페이지로 이동 버튼
    if(type === 'modifyBtn'){
		modify();
    }
    
    // 목록으로 이동 버튼
    else if(type === 'indexBtn'){
		moveIndex();
    }
    
    // 댓글 달기 버튼
    else if(type === 'replyBtn'){
		registerModalPage();
    }
    
    // 댓글 달기 창에서 등록 버튼
    else if(type === 'addReplyBtn'){
		registerReply();
    }
    
    // 댓글 달기 및 수정 창 닫기 버튼
    else if(type === 'closeModalBtn'){
		closeModal();
    }
    
    // 댓글 수정 창 수정 버튼
    else if(type === 'modifyReplyBtn'){
		modifyReply();
    }
    
    // 댓글 수정 창 삭제 버튼
    else if(type === 'removeReplyBtn'){
		removeReply()
    }
	})
});

// 수정 페이지로 이동
function modify() {
	let bno = f.bno.value;
	location.href = `/board/modify?bno=${bno}`;
};

// --------댓글 관련 스크립트------------
const rs = replyService;	// reply.js에서 CRUD 담당 객체

function showList(){
	let bno = f.bno.value; //댓글은 게시글 번호(bno) 기준으로 조회됨
	let replyUL = document.querySelector('.chat'); //댓글들이 들어갈 <ul class="chat"> 요소 선택
	
	rs.getList(bno, jsonArray=>{
		let msg = '';
		jsonArray.forEach(reply =>{ 
			if(!reply){ //혹시라도 null 이나 undefined가 오면
				replyUL.innerHTML = ''; //댓글 영역 비우고 종료
				return;
			}
			// 댓글을 클릭할때 던져주는 this는 해당 li 태그 자체를 던져줌
			msg += `<li data-rno=${reply.rno} onclick="modifyModalPage(this)">`; // 댓글 하나를 <li>로 생성, data-rno 속성에 댓글 번호 저장
			msg += `<div>`;
			msg += `<div class="chat-header">`; //작성자 + 날짜를 담을 영역, CSS 스타일 적용용
			msg += `<strong>${reply.replyer}</strong>`;
            msg += `<small class="pull-right">${displayTime(reply.replydate)}</small>`;// 댓글 작성 날짜 출력, displayTime()으로 포맷 변환, CSS로 오른쪽 정렬
            msg += `</div>`;
            msg += `<p>${reply.reply}</p>`;
            msg += `</div>`;
            msg += `</li>`;
		});
		replyUL.innerHTML = msg; //누적한 HTML을 한 번에 DOM에 삽입
	});
};
showList();

function displayTime(unixTimeStamp){
	let myDate = new Date(unixTimeStamp);
	
	let y = myDate.getFullYear();
	let m = String(myDate.getMonth()+1).padStart(2,'0'); //두 자리로 맞춤, 한 자리면 앞에 0 붙임
	let d = String(myDate.getDate()).padStart(2,'0');
	
	let date = y + '-' + m + '-' + d;
	return date;
};

// -------------modal 관련 스크립트-----------------
const modal = document.querySelector('#modal');
const inputReply = document.querySelector('input[name="reply"]');
const inputReplyer = document.querySelector('input[name="replyer"]');
const inputReplydate = document.querySelector('input[name="replydate"]');
const addReplyBtn = document.querySelector('#addReplyBtn');
const modifyReplyBtn = document.querySelector('#modifyReplyBtn');
const removeReplyBtn = document.querySelector('#removeReplyBtn');
const closeModalBtn = document.querySelector('#closeModalBtn');

function openModal(){
	modal.style.display = "block"; //요소를 화면에 보이게 하는 display 방식(기본적으로 none)
	// modal 창이 떠있을 때 페이지의 스크롤이 가능하게 하려면 overflow를 auto로 설정, 불가능 하게 하려면 hidden으로 설정. default는 auto
	// document.body.style.overflow = "hidden";
};

function closeModal(){
	modal.style.display = "none";
};

// 댓글 달기 버튼 클릭시 나오는 댓글 등록 창 함수
function registerModalPage(){
	// 보여질 목록 수정
	regReplyModalStyle();
	// 입력 내용 초기화 
	inputReply.value = ''; //전에 수정하던 내용이 남아 있으면 UX 최악
	
	// 로그인 사용자 자동 세팅
	if(principal){
		inputReplyer.value = principal.username; //댓글 작성자 입력칸에(로그인한 사용자 ID 자동 입력)
		inputReplyer.readOnly = true; //작성자 이름 수정 불가(댓글 위조 방지)
	}
	openModal(); // 불러오기
};

// 댓글 달기 창 스타일 변경 함수
function regReplyModalStyle(){
	// modifyReplyBtn에 hide 클래스 추가
	// modifyReplyBtn.class = 'hide';
	
	// classList는 class를 여러개 관리 가능. add를 하면 class가 추가, remove하면 해당 class가 삭제
	// classList: 해당 요소가 가진 CSS 클래스 목록을 관리하는 객체
	modifyReplyBtn.classList.add('hide'); //댓글 수정 버튼 숨김
	removeReplyBtn.classList.add('hide'); //댓글 삭제 버튼 숨김
	
	// closest는 해당 요소의 부모 태그에서 넣어준 태그가 나올때까지 올라감. 해당 div 태그에 class를 부여했음
	// closest('div') = <div class="xxx"> 
	// (이 input을 감싸고 있는 한 덩어리(div)를 찾아라)
	inputReplydate.closest('div').classList.add('hide'); // input을 감싸고 있는 부모 영역(div) 전체를 숨긴다
	
	// 댓글 수정 페이지에서 hide 한 등록 버튼의 hide 제거
	addReplyBtn.classList.remove('hide');
	
	// 댓글 수정 페이지에서 작성자 input 창에 부여한 readonly 속성 제거 
	inputReplyer.readOnly = false; //작성자 입력 가능 상태로 변경(해당 댓글 작성자일 경우)
};

// 댓글 등록
function registerReply(){
	if(!inputReply.value || !inputReplyer.value){
		alert("모든 내용을 입력하세요");
		return;
	}
	
	const sendData = {
			bno : f.bno.value,
			reply : inputReply.value,
			replyer : inputReplyer.value,
	};
	
	rs.add(sendData, result =>{
		console.log(result);
		closeModal();
		showList();
	});
	
};

// 댓글 클릭 함수
let rno;
function modifyModalPage(t){
	rno = t.dataset.rno;

	rs.get(rno, function(result){

		// 로그인 안 한 경우
		if(!principal){
			return;
		}

		// 작성자 본인 여부 체크
		const isOwner = principal.username === result.replyer;

		if(!isOwner){
			// 본인 아니면 수정/삭제 버튼 숨김
			modifyReplyBtn.classList.add('hide');
			removeReplyBtn.classList.add('hide');
			// 댓글 내용 읽기 전용 처리
			inputReply.readOnly = true;
		    inputReply.style.backgroundColor = '#f5f5f5'; // 회색으로 표시
		}else{
			modReplyModalStyle();
			inputReply.readOnly = false;
    		inputReply.style.backgroundColor = '#fff'; // 흰색
		}

		inputReply.value = result.reply;
		inputReplyer.value = result.replyer;
		inputReplydate.value = displayTime(result.replydate);

		openModal();
	});
}

function modReplyModalStyle(){
	// 댓글 달기에서 hide 된 수정, 삭제 버튼의 hide 제거
	modifyReplyBtn.classList.remove('hide'); //댓글 수정 버튼을 다시 보이게 함
	removeReplyBtn.classList.remove('hide'); //댓글 삭제 버튼도 다시 보이게 함
	addReplyBtn.classList.add('hide'); //댓글 등록 버튼 숨김 (새 댓글 작성이 아니라 기존 댓글 수정 중)
	
	// 댓글 달기에서 hide 된 댓글 등록 날짜의 hide 제거
	inputReplydate.closest('div').classList.remove('hide'); //댓글 작성 날짜 영역을 다시 표시
	
	inputReplyer.readOnly = true;
	inputReplydate.readOnly = true;;
}

// 댓글 수정 창에서 댓글 수정
function modifyReply(){
	if(!inputReply.value){ //댓글 내용이 비어 있는지 체크
		alert("수정할 댓글 내용을 입력해주세요.");
		return;
	}
	
	rs.update(rno, {reply : inputReply.value}, function(result) {
		console.log(result);
		closeModal();
		showList();
	});
}

// 댓글 수정 창에서 댓글 삭제
function removeReply(){
	if(confirm("댓글을 삭제하시겠습니까?")){
		rs.remove(rno,f.bno.value, function(result){
			console.log(result);
			closeModal();
			showList();
		})
	}
}

// rs.add(
// {
// bno : f.bno.value,
// reply : 'JS TEST',
// replyer : 'tester'
// },
// function(result){
// console.log(result);
// }
// );

// rs.getList(f.bno.value, function(result){console.log(result)});

// rs.remove(21, function(result){console.log(result)});

// rs.update(21, {reply : 'MODIFY TEST'}, function(result)
// {console.log(result)})

// rs.get(21, function(result){console.log(result)});


// ---------------------------- 첨부 파일 관련 스크립트 ----------------------------
// 파일 리스트 콘솔에 출력
(function(){
		fetch(`/board/getAttachList/${f.bno.value}`) //해당 게시글(bno)의 첨부파일 목록을 서버에서 조회
		.then(response => response.json())
		.then(data =>{showUploadedFile(data);}) //첨부파일 화면 출력 함수 호출
		.catch(err => console.log(err));
})();

// 업로드 완료된 목록 보여주는 함수
let uploadResult = document.querySelector('.uploadResult ul');
function showUploadedFile(uploadResultArr){ //서버에서 받은 첨부파일 배열
    let str = '';
    
    uploadResultArr.forEach(file => {
        let fileCallPath = encodeURIComponent( //실제 파일 경로 생성(encodeURIComponent: URL 깨짐 방지)
            file.uploadPath + "/" +
            file.uuid + "_" +
            file.fileName
        ); //실제 저장된 파일명: uploadPath/uuid_fileName

		//<li> 태그 생성 (메타데이터 보관용)
        str += `<li path="${file.uploadPath}" uuid="${file.uuid}" fileName="${file.fileName}">`;
        
        // 다운로드 링크 추가 (파일명을 클릭하면 다운로드 요청)
        str += `<a href="/download?fileName=${fileCallPath}">`;
        str += `${file.fileName}`;
        str += `</a>`;
        
		// 수정 페이지에서만 삭제 가능하게끔
        // 삭제 버튼(X) 제거
        // str += `<span data-file="${fileCallPath}"> X </span>`;
        
        str += `</li>`;
    });
    
    uploadResult.innerHTML = str; //완성된 <li> 목록을 <ul>에 한 번에 삽입
}
