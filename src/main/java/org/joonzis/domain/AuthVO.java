package org.joonzis.domain;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class AuthVO {
	private String userId; // 사용자(권한의 주인)
	private String auth; // 그 사용자가 가진 역할(ROLE)
}
