CREATE TABLE member(
    idx number PRIMARY KEY,
    id varchar2(20) not null unique,
    pw varchar2(20) not null,
    name varchar2(20) not null,
    age number not null,
    addr varchar2(200) not null,
    reg_date date not null
);

CREATE SEQUENCE member_seq
START WITH 1       -- 시작 값
INCREMENT BY 1;     -- 증가 값 

select * from member;
