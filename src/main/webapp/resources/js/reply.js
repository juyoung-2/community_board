console.log("reply module...");

// 댓글 기능 관련 객체를 만들고 그 객체의 안에 기능을 넣어둠
// 다른 js에서 댓글 객체를 만들고 객체 이름.메소드 이름()으로 해당 메소드를 사용 가능
const replyService = (function(){
	
	// 댓글 작성
	function add(reply, callback){ //callback은 예약 함수 get.js에서 호출 시 .then(data =>{callback(data)})가 완료됨.
		fetch('/reply/new', 
				{
					method : 'post', 
					body : JSON.stringify(reply), 
					headers : {'Content-type' : 'application/json; charset=utf-8'}
				}
			)
		.then(response => {
			if(!response.ok || response.status != 200){
				throw new Error("오류 발생");
			}
			
			return response.text()
		})
		.then(data =>{callback(data)})
		.catch(err => console.log(err));
	}
	
	// 댓글 조회
	function getList(bno, callback){
		fetch('/reply/pages/' + bno + '.json')
		.then(response => response.json())
		.then(data =>{callback(data)})
		.catch(err => console.log(err));
	}
	
	// 댓글 삭제
	function remove(rno, bno, callback){
		fetch('/reply/' + rno + '/' + bno, {method : 'delete'})
		.then(response => response.text())
		.then(data =>{callback(data)})
		.catch(err => console.log(err));
	}
	
	// 댓글 수정
	function update(rno, rvo, callback){
		fetch('/reply/' + rno, 
				{
					method : 'put', 
					body : JSON.stringify(rvo), 
					headers : {'Content-type' : 'application/json; charset=utf-8'}
				}
			)
		.then(response => response.text())
		.then(data =>{callback(data)})
		.catch(err => console.log(err));
	}
	
	// 댓글 검색
	function get(rno, callback){
		fetch('/reply/' + rno + '.json')
		.then(response => response.json())
		.then(data =>{callback(data)})
		.catch(err => console.log(err));
	}
	// 콜백은 예약된 함수라서 “나중에 실행될 것”만 등록해두고, 실제 실행은 서버 응답이 도착한 뒤에 일어남
	// 따라서 get.js의 const rs = replyService;가 일단 로드가 될 수 있는 이유.

	
	return {add : add, getList : getList, remove : remove, update : update, get : get};
})(); // 즉시 실행 함수 (객체를 미리 만들어서 전역에 올려놓는 역할)


// ------------ principal 객체 가져오기
let principal;
async function getPrincipal(){
	try{
		const response = await fetch(`/api/currentUser.json`);
		const userPrincipal = await response.json();
		principal = userPrincipal.principal;
		console.log(principal);
		
	} catch (e){
		console.log(`에러 : ${e}`);
		
	}
}

getPrincipal();