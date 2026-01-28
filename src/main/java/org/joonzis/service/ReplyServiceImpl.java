package org.joonzis.service;

import java.util.List;

import org.joonzis.domain.ReplyVO;
import org.joonzis.mapper.BoardMapper;
import org.joonzis.mapper.ReplyMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import lombok.extern.log4j.Log4j;

@Log4j
@Service("replyService")
public class ReplyServiceImpl implements ReplyService{

	@Autowired
	private ReplyMapper mapper;
	
	@Autowired
	private BoardMapper bmapper;
	
	// 댓글 삽입
	@Transactional
	@Override
	public int register(ReplyVO rvo) {
		log.info("register..." + rvo);
		bmapper.updateReplyCnt(rvo.getBno(), 1);
		return mapper.insert(rvo);
	}
	
	// 댓글 목록
	@Override
	public List<ReplyVO> getList(int bno) {
		log.info("getList..." + bno);
		return mapper.getList(bno);
	}	
	
	// 댓글 읽기
	@Override
	public ReplyVO get(int rno) {
		log.info("get..." + rno);
		return mapper.read(rno);
	}
	
	// 댓글 삭제
	@Transactional
	@Override
	public boolean remove(int rno, int bno) {
		log.info("remove..." + rno);
		bmapper.updateReplyCnt(bno, -1);
		return mapper.delete(rno) == 1;
	}
	
	// 댓글 수정
	@Override
	public boolean modify(ReplyVO rvo) {
		log.info("modify..." + rvo);
		return mapper.update(rvo) == 1;
	}
}
