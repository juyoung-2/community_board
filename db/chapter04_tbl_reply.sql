INSERT INTO tbl_board (bno, title, writer, content)
SELECT seq_board.NEXTVAL, title, writer, content
FROM tbl_board;

select * from tbl_board
order by bno asc;

commit;

create table tbl_reply(
    rno number(10,0),
    bno number(10,0) not null,
    reply varchar2(1000) not null,
    replyer varchar2(50) not null,
    replyDate date default sysdate,
    updateDate date default sysdate
);

create sequence seq_reply;

alter table tbl_reply add constraint pk_reply primary key (rno);

alter table tbl_reply add constraint fk_reply_board
foreign key (bno) references tbl_board(bno);

-- 1번 게시물 댓글 (2개)
INSERT INTO tbl_reply (rno, bno, reply, replyer) VALUES (seq_reply.NEXTVAL, 1, '첫 번째 게시글 잘 읽었습니다!', 'user01');
INSERT INTO tbl_reply (rno, bno, reply, replyer) VALUES (seq_reply.NEXTVAL, 1, '정말 유익한 정보네요. 공유 감사합니다.', 'user02');

-- 2번 게시물 댓글 (2개)
INSERT INTO tbl_reply (rno, bno, reply, replyer) VALUES (seq_reply.NEXTVAL, 2, '이 부분은 어떻게 설정하나요?', 'tester01');
INSERT INTO tbl_reply (rno, bno, reply, replyer) VALUES (seq_reply.NEXTVAL, 2, '위의 질문 저도 궁금합니다. 답변 부탁드려요.', 'user03');

-- 3번 게시물 댓글 (3개)
INSERT INTO tbl_reply (rno, bno, reply, replyer) VALUES (seq_reply.NEXTVAL, 3, '성지순례 왔습니다! 럭키비키!', 'lucky_guy');
INSERT INTO tbl_reply (rno, bno, reply, replyer) VALUES (seq_reply.NEXTVAL, 3, '오늘도 하나 배워갑니다.', 'student_a');
INSERT INTO tbl_reply (rno, bno, reply, replyer) VALUES (seq_reply.NEXTVAL, 3, '혹시 관련 소스코드도 공개 가능한가요?', 'coder99');

-- 4번 게시물 댓글 (1개)
INSERT INTO tbl_reply (rno, bno, reply, replyer) VALUES (seq_reply.NEXTVAL, 4, '내용이 조금 어렵지만 흥미롭네요.', 'reader_x');

-- 5번 게시물 댓글 (2개)
INSERT INTO tbl_reply (rno, bno, reply, replyer) VALUES (seq_reply.NEXTVAL, 5, '감사합니다. 잘 해결되었습니다!', 'problem_solver');
INSERT INTO tbl_reply (rno, bno, reply, replyer) VALUES (seq_reply.NEXTVAL, 5, '추가 질문은 어디서 하면 되나요?', 'newbie');

COMMIT;


select * from tbl_reply;

create table tbl_sample1(col1 varchar2(500));
create table tbl_sample2(col2 varchar2(50));

select * from tbl_sample1;

select * from tbl_sample2;

-- tbl board 테이블 수정
alter table tbl_board add (replycnt number default 0);

-- 기존의 댓글이 존재했다면, replycnt에 반영
update tbl_board set replycnt = 
(select count(rno) from tbl_reply
where tbl_reply.bno = tbl_board.bno);

commit;

select * from tbl_board where replycnt>0;


create table tbl_attach(
    uuid varchar2(200) not null,
    uploadPath varchar2(200) not null,
    fileName varchar2(200) not null,
    bno number(10,0)
);

alter table tbl_attach add constraint pk_attach primary key (uuid);

alter table tbl_attach add constraint fk_board_attach
foreign key (bno) references tbl_board(bno);


select * from tbl_attach;


