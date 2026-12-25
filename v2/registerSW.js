// 윗주소의 옛 게임을 담아 둔 기기는 이 주소에서도 옛 화면을 연다. 옛 화면만 이 파일을 부르므로, 여기서 새 화면으로 보낸다. 지우지 말 것.
if(!/robots/.test(location.search))location.replace('./?robots.txt')
else if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'})
