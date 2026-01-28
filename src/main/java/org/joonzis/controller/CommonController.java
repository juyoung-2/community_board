package org.joonzis.controller;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import lombok.extern.log4j.Log4j;

@Log4j
@Controller
public class CommonController {
	@GetMapping("/accessError")
	public String accessDenied(Authentication auth, Model model) {
		// auth: 현재 로그인 사용자 Authentication 객체를 메서드 파라미터로 자동 주입
		log.info("Access Denied : " + auth);
		model.addAttribute("msg", "Access Denied");
		return "/accessError";
	}
	
	@GetMapping("/customLogin")
	public String loginInput(String error, String logout, Model model) {
		// Spring Security는 로그인 실패/성공 시 자동으로 파라미터를 붙여줌. 그래서 String error, String logout으로 받는 것.
		log.info("error : " + error);
		log.info("logout : " + logout);
		if(error != null) {
			model.addAttribute("error", "Login Error Check");
		}
		if(logout != null) {
			model.addAttribute("logout", "Logout!!");
		}
		return "/customLogin";
	}
	
	/*	
	 * 실제 로그아웃은 아래 구문에서 처리됨
	   <security:logout
	   logout-url="/customLogout"
	   invalidate-session="true"
	   delete-cookies="remember-me"/>
	*/
	@GetMapping("/customLogout")
	public String logoutGET() {
		log.info("custom logout");
		return "/customLogout";
	}
	
	/*
	 * /api/currentUser – 현재 로그인 사용자 조회 API
	 * 현재 로그인 사용자 정보를 JSON 형태로 반환
	 */
	@ResponseBody
	@GetMapping("/api/currentUser")
	public Authentication getCurrentUser() {
		return SecurityContextHolder.getContext().getAuthentication();
	}
	
}
