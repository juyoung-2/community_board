package org.joonzis.security;

import org.joonzis.domain.MemberVO;
import org.joonzis.mapper.MemberMapper;
import org.joonzis.security.domain.CustomUser;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import lombok.extern.log4j.Log4j;

@Log4j
public class CustomUserDetailService implements UserDetailsService{
	
	@Autowired
	private MemberMapper mapper;
	
	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		log.warn("load user by username : " + username); //username == userid
		
		MemberVO vo = mapper.read(username);
		
		log.warn("mapper : " + vo);
		
		
		/*
		 * 1. DB에서 사용자를 못 찾았을 경우 vo는 null.
		 * 2. DB에서 사용자를 찾았을 경우 CustomUser로 감싸서 Security가 이해할 수 있는 형태로 반환.
		 * 3. CustomUser는 UserDetails를 구현한 객체라서 Security가 로그인 검증에 사용할 수 있음.
		 */
		return vo == null ? null : new CustomUser(vo); 
	}
	
}
