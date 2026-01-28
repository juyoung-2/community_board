package org.joonzis.service;

import org.joonzis.domain.MemberVO;

public interface MemberService {
    void join(MemberVO vo);
    boolean isDuplicateId(String userid);
}

