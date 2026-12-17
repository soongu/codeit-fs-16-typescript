// ~/ts-lab/src/notification.ts
type NotificationType = 'like' | 'comment' | 'follow' | 'mention';

// 게시물에 달리는 알림 종류 - 팔로우는 게시물과 상관없다
// type Without<T, U> = T extends U ? never : T;

type PostNotificationType = Exclude<NotificationType, 'follow' | 'mention'>;


// 알림 종류마다 이름 뒤에 붙는 문장 - 종류마다 하나씩 있어야 한다
const ENDINGS: Record<NotificationType, string> = {
  like: '님이 회원님의 사진을 좋아합니다.',
  comment: '님이 댓글을 남겼습니다.',
  follow: '님이 회원님을 팔로우하기 시작했습니다.',
  mention: '님이 회원님을 언급했습니다.',
};

function notificationText(
  kind: NotificationType,
  username: string,
) {
  return `${username} ${ENDINGS[kind]}`;
}

console.log(notificationText('like', 'minji'));
console.log(notificationText('comment', 'jaehoon'));
console.log(notificationText('follow', 'seungwoo'));
// console.log(notificationText('likes', 'hana'));
console.log(notificationText('mention', 'hana'));


// 게시물 알림 한 줄 - 어느 게시물인지 덧붙인다
function postNotificationText(kind: PostNotificationType, username: string, postId: number) {
  return `${notificationText(kind, username)} (${postId}번 게시물)`;
}

console.log(postNotificationText('comment', 'jaehoon', 3));
// console.log(postNotificationText('follow', 'seungwoo', 3));
console.log(postNotificationText('like', 'seungwoo', 3));