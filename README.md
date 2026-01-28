# Spring MVC Board Community Project

## 1. 프로젝트 개요
본 프로젝트는 Spring MVC 기반 게시판 커뮤니티 웹 애플리케이션으로,
게시글 / 댓글 CRUD, 파일 업로드, 인증·인가, 페이징 처리 등
실제 서비스 운영을 고려한 구조를 목표로 설계되었으며,
Spring MVC 계층 분리 구조를 기반으로
Spring Security, MyBatis, REST API, AJAX를 단계적으로 적용하였습니다.

**핵심 목표**
- MVC 계층 분리 구조의 명확한 이해
- REST 기반 댓글 처리
- Spring Security 인증 / 인가 흐름 구현
- 파일 업로드 / 다운로드 및 보안 고려
- 확장 가능한 게시판 아키텍처 설계

---

## 2. 기술 스택
**Backend**
- Java
- Spring Framework (Spring MVC)
- Spring Security
- MyBatis
- Oracle DB
- Maven

**Frontend**
- JSP
- HTML / CSS
- JavaScript (Vanilla JS)
- AJAX (Fetch API)

**Infra / Tools**
- Apache Tomcat
- Maven
- Git / GitHub
- STS (Spring Tool Suite)

## 3. 전체 아키텍처 개요

### MVC 구조 개요 (ASCII)
```text
[ Browser ]
     |
	 v
[ SpringSecurityFilterChain ]
     |
     |  인증 / 권한 체크
	 v
[ DispatcherServlet ]
     |
	 v
[ Controller ]
     |
	 v
[ Service ]
     |
     v
[ Database ]
     |
	 v
[ JSP View ]
     |
	 v
[ Browser ]
```

## 4. 요청 흐름 아키텍처

### 전체 요청 흐름
- [MVC Diagram](diagrams/mvc_diagram/mvc_diagram.png)

## 5. 프로젝트 디렉터리 구조
```text
📦 project-root
│
├─ src
│  ├─ main
│  │  ├─ java
│  │  │  └─ org.joonzis
│  │  │     ├─ controller
│  │  │     ├─ service
│  │  │     ├─ mapper
│  │  │     ├─ domain
│  │  │     ├─ security
│  │  │     └─ security.domain
│  │  │     
│  │  │
│  │  ├─ resources
│  │  │  ├─ mapper
│  │  │  └─ log4j.xml
│  │  │
│  │  └─ webapp
│  │     ├─ resources
│  │     │  ├─ css
│  │     │  └─ js
│  │     │
│  │     └─ WEB-INF
│  │        ├─ views
│  │        │  ├─ board
│  │        │  ├─ member
│  │        │  ├─ security
│  │        │  └─ layout
│  │        │
│  │        ├─ spring
│  │        │  ├─ root-context.xml
│  │        │  ├─ servlet-context.xml
│  │        │  └─ security-context.xml
│  │        │
│  │        └─ web.xml
│  │
│  └─ test
│
└─ pom.xml
```

## 6. pom.xml 구성 개요

### 주요 의존성
- Spring MVC
- Spring Security
- MyBatis
- JDBC / HikariCP
- Oracle Driver
- Servlet / JSP
- Jackson
- Log4j


## 7. Database 설계 (ERD)

### ERD 다이어그램
- [ERD Diagram](diagrams/erd_diagram/erd_diagram.png)

<br>

**주요 테이블**
- tbl_member
- tbl_member_auth
- tbl_board
- tbl_reply
- tbl_attach

## 8. Security 구조

### 인증 / 인가 흐름
```text
Client
  ↓
Spring Security Filter Chain
  ↓
AuthenticationManager
  ↓
UserDetailsService
  ↓
Database
```

## 9. Controller 설계

### BoardController
- 게시글 목록
- 게시글 조회
- 게시글 등록
- 게시글 수정
- 게시글 삭제

### ReplyController (REST)
- 댓글 등록
- 댓글 목록 조회
- 댓글 수정
- 댓글 삭제

### UploadController
- 파일 업로드
- 파일 다운로드
- 파일 삭제

### MemberController
- 회원 가입
- 로그인 / 로그아웃

## 10. Service 계층 설계
- 트랜잭션 처리
- 비즈니스 로직 캡슐화
- Controller ↔ Persistence 중재

## 11. 파일 업로드 / 다운로드 구조

### 파일 처리 흐름
```text
Client
  ↓
Controller
  ↓
Service
  ↓
File System
```

## 12. 화면 구성 (JSP)

### Board
- list.jsp
- get.jsp
- register.jsp
- modify.jsp

### Member
- join.jsp

### Security
- customLogin.jsp
- customLogout.jsp
- accessError.jsp

### Layout
- header.jsp
- footer.jsp

## 13. 정리 및 회고

### 구현 성과
- Spring MVC 아키텍처 기반 게시판 CRUD 시스템 구현
- MyBatis 연동을 통한 데이터 영속 계층 구성 및 트랜잭션 처리
- REST API 기반 댓글 CRUD 및 AJAX 비동기 통신 적용
- 파일 업로드·다운로드 기능 구현 및 서버 저장소 관리
- Spring Security 기반 로그인 / 로그아웃 / 권한 제어 적용
- 인증 여부에 따른 기능 접근 제어(게시글 수정·삭제 등) 구현
- 페이징 처리 및 상태 유지를 통한 사용자 중심 화면 흐름 설계
- 실사용 가능한 게시판 전체 흐름(등록 → 조회 → 수정 → 삭제) 완성

### 배운 점
- 계층 분리를 통해 역할 기반 설계의 중요성과 유지보수성 향상을 체감
- Spring Security 필터 체인 구조와 인증과 인가의 책임 분리를 이해
- JSP + JavaScript + AJAX 구조를 통해 동기/비동기 요청 흐름의 차이와 실제 사용자 경험 개선 효과를 체득
- MVC 분리가 단순한 구조 문제가 아니라 변경에 강한 설계라는 점

## 14. 추후 개선 사항
- 댓글 페이징 처리
- 관리자 페이지 도입
- 댓글 신고 기능 및 관리자 승인 처리
- 게시글 접근 권한 세분화
- 파일 다운로드 권한 제어
- 조회수 중복 방지
- 동일한 구조를 Spring Boot + JPA 전환
- 프론트엔드 React 적용

## 15. 다이어그램 정리
- [Class Diagram](diagrams/class_diagram/class_diagram.png)
- [Sequence Diagram – Board Get And Reply List](diagrams/sequence_diagram/sequence_board_detail_with_replies.png)
- [Sequence Diagram – Reply Register](diagrams/sequence_diagram/sequence_reply_create_ajax.png)

> 추가적인 다이어그램은
> `diagrams/` 디렉터리에서 확인할 수 있습니다.