// ~/ts-lab/src/post.ts
const tags: string[] = ['한강', '노을'];
tags.push('산책');

const post: { id: number; caption: string; likeCount: number; tags: string[] } =
  {
    id: 1,
    caption: '퇴근길에 본 노을',
    likeCount: 1240,
    tags,
  };

console.log(
  `${post.id}번 게시물 · 좋아요 ${post.likeCount}개 · #${post.tags.join(' #')}`,
);

// 브라우저에 저장해 둔 글자를 다시 읽어 온 값 - 무엇이 들어 있는지 tsc 는 모른다.
const saved = '{"id":2,"caption":"주말 산책","likeCount":"7"}';
const data: unknown = JSON.parse(saved);

// console.log(data.likeCount);

// const loose = JSON.parse(saved);
// console.log(loose.likeCount + 1);
// console.log(loose.author.username);
