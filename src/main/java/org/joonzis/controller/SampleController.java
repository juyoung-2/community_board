package org.joonzis.controller;

import org.springframework.security.access.annotation.Secured;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import lombok.extern.log4j.Log4j;

@Log4j
@Controller
@RequestMapping("/sample/*")
public class SampleController {
	@GetMapping("/all")
	public void doAll() {
		log.info("do All ... ");
	}
	
	@GetMapping("/member")
	public void doMember() {
		log.info("do Member ... ");
	}
	
	@GetMapping("/admin")
	public void doAdmin() {
		log.info("do Admin ... ");
	}
	
	// 어노테이션을 이용한 시큐리티 설정. @PreAuthorize만 AND 조건 지원
	// @PreAuthorize("hasRole('ROLE_ADMIN') and hasRole('ROLE_MANAGER')")
	// @PreAuthorize("isAuthenticated() and hasRole('ROLE_MEMBER')")
	// @PreAuthorize("hasRole('ROLE_MEMBER') and #writer == principal.username")
	// @PreAuthorize("hasRole('ROLE_ADMIN') and #id > 0")
	@PreAuthorize("hasAnyRole('ROLE_ADMIN', 'ROLE_MEMBER')")
	@GetMapping("/annoMember")
	public void doMember2() {
		log.info("로그인 멤버 어노테이션");
	}
	
	// @Secured({"ROLE_ADMIN", "ROLE_MEMBER", "ROLE_MANAGER"})
	// 나열된 권한 중 하나라도 있으면 접근 허용 (OR 조건) -> AND 조건은 지원하지 않으며 그래서 실무에서 사용 안함
	@Secured({"ROLE_ADMIN"})
	@GetMapping("/annoAdmin")
	public void doAdmin2() {
		log.info("로그인 어드민 어노테이션");
	}
}
