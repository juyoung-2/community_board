create table tbl_member(
      userid varchar2(50) not null primary key,
      userpw varchar2(100) not null,
      username varchar2(100) not null,
      regdate date default sysdate, 
      updatedate date default sysdate,
      enabled char(1) default '1'
);
 
 
create table tbl_member_auth (
     userid varchar2(50) not null,
     auth varchar2(50) not null,
     constraint fk_member_auth foreign key(userid) references tbl_member(userid)
);

select * from tbl_member;

select * from tbl_member_auth;


select mem.*, auth.auth
from tbl_member mem left join tbl_member_auth auth
on mem.userid = auth.userid
where mem.userid='user0';



create table persistent_logins(
    username varchar2(64) not null,
    series varchar2(64) primary key,
    token varchar2(64) not null,
    last_used timestamp not null
);

select * from persistent_logins;


select * from tbl_member where userid='test01';
select * from tbl_member_auth where userid='test01';

