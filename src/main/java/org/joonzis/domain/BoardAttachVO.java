package org.joonzis.domain;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class BoardAttachVO {
   private String uuid;	// 파일 고유 식별자
   private String uploadPath; // 업로드 경로
   private String fileName;	// 파일명
   private int bno; // 게시글 번호 (FK)
}
