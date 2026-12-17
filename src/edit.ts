// ~/ts-lab/src/edit.ts
interface Post {
  id: number;
  authorId: number;
  caption: string;
  location: string;
  likeCount: number;
  hideLikes: boolean;
}

// 게시물을 고칠 때 보내는 값 - 고친 속성만 담는다
// type Optional<T> = { [K in keyof T]?: T[K] };

type PostPatch = Partial<Pick<Post, 'caption' | 'location' | 'hideLikes'>>;


// 고친 속성만 덮어쓴 새 게시물을 돌려준다
function applyPatch(post: Post, patch: PostPatch): Post {
  return { ...post, ...patch };
}

const sunset: Post = {
  id: 1,
  authorId: 1,
  caption: '퇴근길에 본 노을',
  location: '서울 한강공원',
  likeCount: 1240,
  hideLikes: false,
};

const edited = applyPatch(sunset, { caption: '퇴근길에 본 한강 노을' });
console.log(
  `${edited.caption} · ${edited.location} · 좋아요 ${edited.likeCount}개`,
);

const hidden = applyPatch(sunset, { hideLikes: true });
console.log(hidden.hideLikes);

// 좋아요를 하나 더한 게시물
function withLike(post: Readonly<Post>): Post {
  return { ...post, likeCount: post.likeCount + 1 };
}

const likedSunset = withLike(sunset);
console.log(likedSunset.likeCount, sunset.likeCount);
