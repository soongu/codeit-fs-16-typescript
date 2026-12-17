// ~/ts-lab/src/notification.ts
type NotificationType = 'like' | 'comment' | 'follow' | 'mention';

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