package org.joonzis.service;

import java.util.List;

import org.joonzis.domain.BoardAttachVO;
import org.joonzis.domain.BoardVO;
import org.joonzis.domain.Criteria;
import org.joonzis.mapper.BoardAttachMapper;
import org.joonzis.mapper.BoardMapper;
import org.joonzis.mapper.ReplyMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import lombok.extern.log4j.Log4j;

@Log4j
@Service
public class BoardServiceImpl implements BoardService{
	
	@Autowired
	private BoardMapper mapper;
	
	@Autowired
	private ReplyMapper rMapper;
	
	@Autowired
	private BoardAttachMapper aMapper;
	
	
	@Override
	public List<BoardVO> getList(Criteria cri) {
		log.info("getList...");
		return mapper.getList(cri);
	}
	
	@Override
	public int getTotal() {
		log.info("getTotal...");
		return mapper.getTotal();
	}
	
	@Transactional
	@Override
	public void register(BoardVO bvo) {
		log.info("register..." + bvo);
		
		//1. 게시글 등록
		mapper.insert(bvo);
		
		//2. 등록된 게시글의 번호 가져온다.
		int bno = mapper.getCurrBno();
		// int bno = bvo.getBno(); // bvo.getBno()는 insert 전에 값이 없는 상태라서 그냥 호출하면 0이나 null이 나옴
		//3. 해당 게시글 번호로 첨부 파일 등록
		//첨부 파일 등록
		if(bvo.getAttachList()!=null && bvo.getAttachList().size()>0) {
			// insert메소드에 전달하는 bvo는 BoardAttachVO의 구조를 잘 보고 잘 전달해서 잘 입력 해보자
			for(BoardAttachVO attach : bvo.getAttachList()) {
				attach.setBno(bno);
				aMapper.insert(attach);
			}
			
		}
		
	}
	
	@Override
	public BoardVO get(int bno) {
	    log.info("get..." + bno);
	    BoardVO bvo = mapper.read(bno);
	    bvo.setAttachList(aMapper.findByBno(bno));  // attachList 채우기
	    return bvo;
	}

	@Transactional
	@Override
	public boolean remove(int bno) {
		log.info("remove..." + bno);
		int deletedReplies = rMapper.deleteByBno(bno); // rno: 단일 댓글 삭제, bno: 전체 댓글 삭제
		log.info("deleted replies count = " + deletedReplies);
		return mapper.delete(bno) == 1;
	}
	
	@Transactional
	@Override
	public boolean modify(BoardVO bvo) {
	    boolean modifyResult = mapper.update(bvo) == 1;

	    if (modifyResult) {
	        aMapper.deleteByBno(bvo.getBno());

	        if (bvo.getAttachList() != null && !bvo.getAttachList().isEmpty()) {
	            for (BoardAttachVO attach : bvo.getAttachList()) {
	                // null 체크
	                if (attach.getUuid() != null && attach.getFileName() != null) {
	                    attach.setBno(bvo.getBno());
	                    aMapper.insert(attach);
	                }
	            }
	        }
	    }
	    return modifyResult;
	}


	@Override
	public List<BoardAttachVO> getAttachList(int bno) {
		log.info("getAttachList..." + bno);
		return aMapper.findByBno(bno);
	}	
}
