<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib uri = "http://www.springframework.org/security/tags" prefix = "sec" %>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>
</head>
<body>
	<h1>admin.jsp</h1>
	
	<p>principal : <sec:authentication property="principal"/></p> <!-- com.example.security.domain.CustomUser@6f2b958e -->
	<p>MemberVO : <sec:authentication property="principal.member"/></p> <!-- MemberVO(userId=admin01, userName=관리자, authList=[ROLE_ADMIN, ROLE_USER]) -->
	<p>사용자 이름 : <sec:authentication property="principal.member.userName"/></p> <!-- 관리자 -->
	
	<!-- 두 값이 다른 프로젝트도 많음. email 로그인 → username=email, 내부 ID → member.userId -->
	<p>사용자 아이디1 : <sec:authentication property="principal.member.userId"/></p> <!-- admin01 -->
	<p>사용자 아이디2 : <sec:authentication property="principal.username"/></p> <!-- admin01 -->
	<p>사용자 권한 리스트 : <sec:authentication property="principal.member.authList"/></p> <!-- [ROLE_ADMIN, ROLE_USER] -->
	<a href="/customLogout">Logout</a>
</body>
</html>