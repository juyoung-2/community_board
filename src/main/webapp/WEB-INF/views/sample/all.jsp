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
	<h1>all.jsp</h1>
	
	<!-- 익명 사용자 -->
	<sec:authorize access="isAnonymous()"> <!-- true면 밑에 실행. false면 무시 -->
		<a href="/customLogin">Login</a>
	</sec:authorize>
	
	<!-- 인증된 사용자 -->
	<sec:authorize access="isAuthenticated()"> <!-- true면 밑에 실행. false면 무시 -->
		<a href="/customLogout">Logout</a>
	</sec:authorize>
</body>
</html>