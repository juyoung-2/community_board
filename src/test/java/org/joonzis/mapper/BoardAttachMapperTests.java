package org.joonzis.mapper;

import java.util.List;

import org.joonzis.domain.BoardAttachVO;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.junit4.SpringJUnit4ClassRunner;

import lombok.extern.log4j.Log4j;

@Log4j
@RunWith(SpringJUnit4ClassRunner.class)
@ContextConfiguration("file:src/main/webapp/WEB-INF/spring/root-context.xml")
public class BoardAttachMapperTests {
	
	@Autowired
	BoardAttachMapper mapper;
	
	
//	@Test
//	public void testInsert() {
//		BoardAttachVO vo = new BoardAttachVO();
//		vo.setUuid("10");
//		vo.setUploadPath("C:\\upload");
//		vo.setFileName("test");
//		vo.setBno(2);
//		mapper.insert(vo);
//	}
//	
//	
//
//	@Test
//	public void findByBno() {
//		
//		int bno = 10;
//		List<BoardAttachVO> list = mapper.findByBno(bno);
//		for(BoardAttachVO vo : list) {
//			log.info(vo);
//		}
//		
//	}
	
	@Test
	public void delete() {
		String uuid = "10";
		mapper.delete(uuid);
	}
	
}
