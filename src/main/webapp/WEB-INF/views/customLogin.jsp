<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>

<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>로그인</title>
<link rel="stylesheet" type="text/css" href="/resources/css/login.css">
</head>
<body>

<div class="container">
    <h2>로그인</h2>
	<!-- 만약 error라는 값이 존재한다면, 화면에 <p> 태그로 에러 메시지를 보여줘라 -->
    <c:if test="${not empty error}">
        <p class="error">${error}</p>
    </c:if>
    <!-- logout이 있을 때만 logout을 표시하고, logout이 없으면 아무것도 안 보여준다 -->
    <c:if test="${not empty logout}">
        <p class="info">${logout}</p>
    </c:if>

    <form action="/login" method="post">
        <input type="text" name="username" placeholder="아이디" required> <!-- required : 꼭 채우고 넘어 가야함 (자동 유효성 검사) -->
        <input type="password" name="password" placeholder="비밀번호" required>
        
        <div class="checkbox">
            <input type="checkbox" name="remember-me" id="remember">
            <label for="remember">자동 로그인</label>
        </div>
        
        <button type="submit">로그인</button>
    </form>
    
    <div class="switch-page">
        <p>계정이 없으신가요? 
            <a href="/member/join">회원가입</a>
        </p>
    </div>
    
</div>

</body>
</html>
