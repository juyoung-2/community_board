package org.joonzis.domain;

import java.sql.Date;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class MemberVO {
	private String userId; 
	private String userPw; 
	private String userName;
	private Date regDate;
	private Date updateDate;
	private boolean enabled; // 사용 가능 여부(계정 활성화 여부)
	private List<AuthVO> authList; // 사용자 권한 리스트
	
}
