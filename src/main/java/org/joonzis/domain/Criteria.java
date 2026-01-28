package org.joonzis.domain;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Criteria {
	private int pageNum; //현재 보고있는 페이지 번호
	private int amount;	 //한 페이지에 보여줄 게시글 수 
}