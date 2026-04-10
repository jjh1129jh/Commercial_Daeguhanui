var quizCategory; // 퀴즈 종류 저장
var quiztype = []; // 배열로 quiztypes 정의
var quizadd = 0; // 퀴즈 추가 생성
var quizNumber = 1; // 퀴즈 순서 *최대 7
var lastChar = 0; //팝업 번호 저장
var popup1 = 0;
var popup3 = 0;
var popup4 = 0;
var popup32 = 0;
var clicksound = new Audio('../common/sound/click.mp3');
var popup1introbgm = new Audio('../common/sound/popup1.mp3');
var popup3introbgm = new Audio('../common/sound/popup3.mp3');
var popup4introbgm = new Audio('../common/sound/popup4.mp3');

//퀴즈는 한페이지에 최대 3개
var quizTypes = {
	// 'event': 1,   // 일방 퀴즈 (기회 무한)
	// 'quiz': 2,         // 일반 퀴즈 (기회 1번)
	// 'quizMulti': 3,    // 답이 여러개인 퀴즈 (기회 1번)
	// 'run': 4, 				 // 드래곤잡기 이전 장애물 피하기
	// 'clickAndLine': 5, // 클릭형 선긋기
	// 'flip': 6,         // 카드 띄우기
	'event': 7,        // 슬라이드 넘기기
	// 'receive': 8,      // 상자에 받기
	// 'simpleclick': 9,  // 단순 클릭
	// 'attack': 10,      // 드래곤 공격
	// 'oath': 11         // 서약서 오픈
};

function quizInit() {
	// 한페이지에 퀴즈는 최대 3개
	quiztype[0] = quizTypes[pageArray[curPage][3]] || 0; // 존재하지 않는 타입일 경우 0
	quiztype[1] = quizTypes[pageArray[curPage][4]] || 0; // 존재하지 않는 타입일 경우 0
	quiztype[2] = quizTypes[pageArray[curPage][5]] || 0; // 존재하지 않는 타입일 경우 0

	quizBase(); // 이후 quizBase 함수 호출
}

function quizConversion() { //순서에 맞는 퀴즈로 전환
	$(".quizType").hide();
	if($("#type"+quiztype[quizNumber - 1] + ".typeA").length == 1){
		// A타입에 over 클래스가 있을 경우 B타입 실행
		if($("#type"+quiztype[quizNumber - 1] + ".typeA").hasClass("over")){
			$("#type"+quiztype[quizNumber - 1] + ".typeB").show()
		}
		//A타입에 over 클래스가 없을 경우 A타입부터 실행
		else{
			$("#type"+quiztype[quizNumber - 1] + ".typeA").show()
		}
	}else if($("#type"+quiztype[quizNumber - 1] + ".typeA").length == 0){
		// 온니 B타입만 있을경우
		$("#type"+quiztype[quizNumber - 1] + ".typeB").show()
	}
}

function 	quizBase() {
	$("#htmlShow").empty();
	if(pageArray[curPage][3] !== undefined){
		quizadd ++;
	}
	if(pageArray[curPage][4] !== undefined){
		quizadd ++;
	}
	if(pageArray[curPage][5] !== undefined){
		quizadd ++;
	}
	for(var i=0 ; i<quizadd ; i++){
		quizCategory = quiztype[i]
		setQuiz()
	}
}

//BGM 영역
	//BGM
	var quiz_bgmright = new Audio('../common/sound/right.mp3');
	// var quiz_bgmover = new Audio('../common/sound/wrong.mp3');
	var quiz_bgmclick = new Audio('../common/sound/click.mp3');

	// 하나의 오디오 배열
	// 모든 Audio 객체를 배열에 추가
	var audioArray = [quiz_bgmright, quiz_bgmclick];

	window.addEventListener('load', function () {
		if(!Player.muted == 0){
			audioArray.forEach(function(audio) {
				audio.volume = 0;
			});
		}
		else{
			audioArray.forEach(function(audio) {
				audio.volume = Player.volume;
			});
		}
	})
//BGM 영역

function setQuiz(){
	$("#fs-footer").hide()
	$(".slide").hide()
	$(".time").hide()
	$(".play").hide()
	$(".pause").hide()
	$(".replay").hide()
	$(".sound_btn").hide()
	$(".sound").hide()
	if(quizCategory == 7){ // 이벤트 /////////////////////////////////////////////////////////////////////

			// A타입 퀴즈 스타트
			// if(pageArray[curPage][2] == 1 && quizAtoB7 == 0){
			if(pageArray[curPage][2] == 1){
				// 단일 퀴즈 A타입 스타트
				var quizStr = "";
				
				quizStr += '	<div class="quizType typeA" id="type1" value="슬라이드 넘기기">';
				quizStr += '		<div class="quiz">';

				quizStr += '			<div id="quiz1content">';
				// quizStr += '				<div class="top"></div>';
				// quizStr += '				<div class="home" alt="홈화면으로"></div>';
				// quizStr += '				<div class="full" alt="전체화면"></div>';
				// quizStr += '				<div class="fullexit" alt="전체화면해제"></div>';
				
				quizStr += '				<div class="objectGroup">';
				quizStr += '					<div class="object object1"></div>';
				quizStr += '					<div class="object object2"></div>';
				quizStr += '					<div class="object object3"></div>';
				quizStr += '					<div class="object object4"></div>';
				quizStr += '					<div class="object object5"></div>';
				quizStr += '				</div>';

				quizStr += '				<div class="popupGroup">';
				quizStr += '					<div class="popup popup1"></div>';
				quizStr += '					<div class="popup popup2"></div>';
				quizStr += '					<div class="popup popup3"></div>';
				quizStr += '					<div class="popup popup4"></div>';
				quizStr += '					<div class="popup popup5"></div>';
				quizStr += '				</div>';
				quizStr += '			</div>';
				quizStr += '		</div>';
				quizStr += '	</div>';

				$("#htmlShow").append(quizStr);

				quizOn()
				
				function quizOn() {

					$("#type1.typeA .object").css("pointer-events","none")
					$("#type1.typeA .object3").show()
					setTimeout(() => {
						$("#type1.typeA .object2").show()
						$("#type1.typeA .object4").show()
						$("#type1.typeA .object2").css("animation","object2 0.2s linear forwards")
						$("#type1.typeA .object4").css("animation","object4 0.2s linear forwards")
					}, 50);	
					setTimeout(() => {
						$("#type1.typeA .object1").show()
						$("#type1.typeA .object5").show()
						$("#type1.typeA .object1").css("animation","object1 0.4s linear forwards")
						$("#type1.typeA .object5").css("animation","object5 0.4s linear forwards")
					}, 100);	
					setTimeout(() => {
						$("#type1.typeA .object").css("pointer-events","auto")
					}, 200);
					$("#type1.typeA .object").on("click", function () {
						clicksound.play()
						var className = $(this).attr('class').split(' ').pop();
						lastChar = Number(className.slice(-1));
						if(lastChar == 5){
							window.open("https://www.meta.com/en-gb/help/quest/articles/getting-started/getting-started-with-quest-3/", "_blank");
						}else{
							$(".popup" + lastChar).show()
						}
						console.log(lastChar); // 클래스명의 마지막 문자 출력

						if(lastChar == 1){ // 1번 영상
							var lastChar1 = "";
							lastChar1 += '<div class="home" alt="홈화면으로"></div>';
							lastChar1 += '<div class="full" alt="전체화면"></div>';
							lastChar1 += '<div class="fullexit" alt="전체화면해제"></div>';
							lastChar1 += '<div class="videoarea">';
							lastChar1 += '<div class="blackarea">';
							lastChar1 += '<video id="popup1Video" src="https://www.dropbox.com/scl/fi/xg054xcp5as1t3ukpq24k/01.mp4?rlkey=7gubf05x177ow3n1s419xd19h&st=yc6usn3c&raw=1" controls autoplay controlsList="nodownload" noremoteplayback" disablePictureInPicture playsinline webkitplaysinline></video>';
							lastChar1 += '</div>';
							lastChar1 += '</div>';
							$(".popup1").append(lastChar1);
							var popup1Player = document.getElementById("popup1Video");

							$("#popup1Video").on("timeupdate", function() {
								
								if (popup1Player.currentTime >= popup1Player.duration) {
									console.log("도착")
									$(".alert2").fadeIn(500)
									$(this).off("timeupdate"); // 이벤트를 한 번만 실행하도록 제거
								}
							});

							$("#type1.typeA .popup1 .home").on("click", function () {
								$(".popup1").hide()
								$(".alert2").hide()
								$(".popup1").html("") //팝업2 초기화
							})
							$("#type1.typeA .popup1 .full").on("click", function () {
								nmr_fullScreenOnFn()
								$('#type1.typeA .popup1 .full').css({ 'display': 'none' });
								$('#type1.typeA .popup1 .fullexit').css({ 'display': 'block' });
							})
		
							$("#type1.typeA .popup1 .fullexit").on("click", function () {
								nmr_fullScreenOffFn()
								$('#type1.typeA .popup1 .full').css({ 'display': 'block' });
								$('#type1.typeA .popup1 .fullexit').css({ 'display': 'none' });
							})

						}

						else if(lastChar == 2){ // 2번 영상
							var lastChar2 = "";
							lastChar2 += '<div class="home" alt="홈화면으로"></div>';
							lastChar2 += '<div class="full" alt="전체화면"></div>';
							lastChar2 += '<div class="fullexit" alt="전체화면해제"></div>';
							lastChar2 += '<div class="videoarea">';
							lastChar2 += '<div class="blackarea">';
							lastChar2 += '<video id="popup2Video" src="https://www.dropbox.com/scl/fi/t3c4fah2om6smemz7l2pa/02.mp4?rlkey=nd148417ao1sp9ys1em7i4r2q&st=z6ocgxsj&raw=1" controls autoplay controlsList="nodownload" noremoteplayback" disablePictureInPicture playsinline webkitplaysinline></video>';
							lastChar2 += '</div>';
							lastChar2 += '</div>';
							$(".popup2").append(lastChar2);
							var popup2Player = document.getElementById("popup2Video");

							$("#popup2Video").on("timeupdate", function() {
								
								if (popup2Player.currentTime >= popup2Player.duration) {
									console.log("도착")
									$(".alert2").fadeIn(500)
									$(this).off("timeupdate"); // 이벤트를 한 번만 실행하도록 제거
								}
							});

							$("#type1.typeA .popup2 .home").on("click", function () {
								$(".popup2").hide()
								$(".alert2").hide()
								$(".popup2").html("") //팝업2 초기화
							})
							$("#type1.typeA .popup2 .full").on("click", function () {
								nmr_fullScreenOnFn()
								$('#type1.typeA .popup2 .full').css({ 'display': 'none' });
								$('#type1.typeA .popup2 .fullexit').css({ 'display': 'block' });
							})
		
							$("#type1.typeA .popup2 .fullexit").on("click", function () {
								nmr_fullScreenOffFn()
								$('#type1.typeA .popup2 .full').css({ 'display': 'block' });
								$('#type1.typeA .popup2 .fullexit').css({ 'display': 'none' });
							})

						}

						else if(lastChar == 3){ // 3번 영상
							var lastChar3 = "";
							lastChar3 += '<div class="home" alt="홈화면으로"></div>';
							lastChar3 += '<div class="full" alt="전체화면"></div>';
							lastChar3 += '<div class="fullexit" alt="전체화면해제"></div>';
							lastChar3 += '<div class="videoarea">';
							lastChar3 += '<div class="blackarea">';
							lastChar3 += '<video id="popup3Video" src="https://www.dropbox.com/scl/fi/om2z4feradj98zueigu0l/03.mp4?rlkey=2am4m1foy3rrj7qaemfle8cfs&st=5hau499x&raw=1" controls autoplay controlsList="nodownload" noremoteplayback" disablePictureInPicture playsinline webkitplaysinline></video>';
							lastChar3 += '</div>';
							lastChar3 += '</div>';
							$(".popup3").append(lastChar3);
							var popup3Player = document.getElementById("popup3Video");

							$("#popup3Video").on("timeupdate", function() {
								
								if (popup3Player.currentTime >= popup3Player.duration) {
									console.log("도착")
									$(".alert2").fadeIn(500)
									$(this).off("timeupdate"); // 이벤트를 한 번만 실행하도록 제거
								}
							});

							$("#type1.typeA .popup3 .home").on("click", function () {
								$(".popup3").hide()
								$(".alert2").hide()
								$(".popup3").html("") //팝업2 초기화
							})
							$("#type1.typeA .popup3 .full").on("click", function () {
								nmr_fullScreenOnFn()
								$('#type1.typeA .popup3 .full').css({ 'display': 'none' });
								$('#type1.typeA .popup3 .fullexit').css({ 'display': 'block' });
							})
		
							$("#type1.typeA .popup3 .fullexit").on("click", function () {
								nmr_fullScreenOffFn()
								$('#type1.typeA .popup3 .full').css({ 'display': 'block' });
								$('#type1.typeA .popup3 .fullexit').css({ 'display': 'none' });
							})

						}

						else if(lastChar == 4){
							
							$(".popup4").html("");

							// iframe 생성

							var iframeHTML = "";
							iframeHTML += '<div class="home" alt="홈화면으로"></div>';
							iframeHTML += '<div class="full" alt="전체화면"></div>';
							iframeHTML += '<div class="fullexit" alt="전체화면해제"></div>';
							iframeHTML += '<img src="./glb/glb_move.png" class="glbMove"/>';
							iframeHTML += '<img src="./glb/glb_360.png" class="glb360"/>';
							iframeHTML += '<img src="./glb/glb_zoom.png" class="glbZoom"/>';
							iframeHTML += '<iframe src="./glb/anatomy.html" class="anatomy"></iframe>';
						
							// iframe 추가
							$(".popup4").append(iframeHTML);

							$("#type1.typeA .popup4 .home").on("click", function () {
								$(".popup4").hide()
								$(".alert2").hide()
								$(".popup4").html("") //팝업2 초기화
							})
							$("#type1.typeA .popup4 .full").on("click", function () {
								nmr_fullScreenOnFn()
								$('#type1.typeA .popup4 .full').css({ 'display': 'none' });
								$('#type1.typeA .popup4 .fullexit').css({ 'display': 'block' });
							})
		
							$("#type1.typeA .popup4 .fullexit").on("click", function () {
								nmr_fullScreenOffFn()
								$('#type1.typeA .popup4 .full').css({ 'display': 'block' });
								$('#type1.typeA .popup4 .fullexit').css({ 'display': 'none' });
							})
						}



						$(".alert2 .ok").on("click", function () {
							clicksound.play()
							$(".alert2").hide()
							$(".popup").hide()
							if(lastChar == 1){
								$(".popup1").html("") //팝업2 초기화
							}
							else if(lastChar == 2){
								$(".popup2").html("") //팝업2 초기화
							}
							else if(lastChar == 3){
								$(".popup3").html("") //팝업2 초기화
							}
						})
						$(".alert2 .no").on("click", function () {
							clicksound.play()
							$(".alert2").hide()
						})
					})




				}
			}
			// B타입 퀴즈 스타트
			else if(pageArray[curPage][2] == 2 || quizAtoB7 == 1){
				console.log("B타입 없음")
			}
			// 타입 지정 오류
			else{
				console.log("pageArray 오류를 확인하세요.")
			}

	}

}
