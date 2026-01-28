<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>
</head>
<body>
	<h1>Access Denied page</h1>
	<!-- ${}는 “자바 객체의 값을 HTML에 적용시키는 느낌”이며 자동으로 getter를 찾아서 값만 꺼내주는 간단하고 안전한 문법 -->
	<h2>${SPRING_SECURITY_403_EXCEPTION.getMessage()}</h2>
	<h2>${msg}</h2>
</body>
</html>