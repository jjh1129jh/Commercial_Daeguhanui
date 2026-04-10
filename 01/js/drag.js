// 모바일 구분
var currentOS;
var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent.toLowerCase());
isMobile += navigator.userAgent.match(/iPhone|iPad|iPod/i) === null && navigator.maxTouchPoints != 5 ? false : true;

if (isMobile) {
    // 유저에이전트를 불러와서 OS를 구분합니다.
    var userAgent = navigator.userAgent.toLowerCase();
    if (userAgent.search("android") > -1)
        currentOS = "android";
    else if ((userAgent.search("iPhone") > -1)
        || (userAgent.search("iPad") > -1)
        || (userAgent.search("iPod") > -1)
        || (userAgent.search("like Mac") > -1)
        || (userAgent.match(/iPhone|iPad|iPod/i) === null && navigator.maxTouchPoints != 5 ? false : true))
        currentOS = "ios";
    else
        currentOS = "else";
} else {
    // 모바일이 아닐 때
    currentOS = "nomobile";
}

var mousedownEvent = currentOS === "nomobile" ? "mousedown" : "touchstart";
var mouseupEvent = currentOS === "nomobile" ? "mouseup" : "touchend";
var mousemoveEvent = currentOS === "nomobile" ? "mousemove" : "touchmove";

// JavaScript Document
var dragArray = [];
var dropArray = [];
var dragMc = null;
var dropTarget = null;
var isDragging = false;
var nPosX, nPosY;
var isZIndex = 0;

function initDragAndDrop() {
    dragArray = [];
    dropArray = [];
    // Initialize draggable objects
    $(".isDragObj").each(function (idx) {
        dragArray.push({
            objElm: $(this),
            obj: this,
            id: this.id,
            top: $(this).css("top"),
            left: $(this).css("left"),
            dap: $(this).data("dap"),
        });
        this["initTop"] = $(this).css("top");
        this["initLeft"] = $(this).css("left");
        $(this).css("z-index", 1); // 초기 z-index 설정
        $(this)[0].addEventListener(mousedownEvent, _dragStart, false);
        _dragInit($(this));
    });

    // Initialize droppable objects
    $(".isDropObj").each(function () {
        dropArray.push($(this));
        this["dap"] = $(this).data("dap");
        $(this).css("z-index", 0); // 드롭 객체는 기본적으로 아래에 위치
    });
}

function _dragInit(mc) {
    mc[0].addEventListener(mousedownEvent, _dragStart, false);
}

function _dragStart(e) {
    e.preventDefault();
    dragMc = e.currentTarget;

    isZIndex++; // 기존 z-index 값 증가
    $(dragMc).css("z-index", isZIndex); // 드래그 객체의 z-index 설정

    isDragging = true;

    // 좌표 값 초기화
    const touch = e.touches ? e.touches[0] : e; // 터치 이벤트 처리
    nPosX = touch.clientX || touch.pageX;
    nPosY = touch.clientY || touch.pageY;

    // 마우스 이동 및 드래그 종료 이벤트 등록
    window.addEventListener(mousemoveEvent, _mouseMove, { passive: false });
    window.addEventListener(mouseupEvent, _mouseMoveStop, { passive: false });
}

function _mouseMove(e) {
    e.preventDefault();
    const touch = e.touches ? e.touches[0] : e; // 터치 이벤트 처리
    nPosX = touch.clientX || touch.pageX;
    nPosY = touch.clientY || touch.pageY;
    _moveDraggedElement(nPosX, nPosY);
}

function _moveDraggedElement(x, y) {
    var sw = $(dragMc)[0].clientWidth;
    var sh = $(dragMc)[0].clientHeight;
    var new_left = ((x - $("#dragBox").offset().left) * 1 / container_scale);
    var new_top = ((y - $("#dragBox").offset().top) * 1 / container_scale);
    $(dragMc).css("top", Number((new_top - sh / 2) + 20) + "px");
    $(dragMc).css("left", (Number(new_left - sw / 2) + 20) + "px");
}

function _mouseMoveStop(e) {
    e.preventDefault();
    window.removeEventListener(mousemoveEvent, _mouseMove);
    window.removeEventListener(mouseupEvent, _mouseMoveStop);
    isDragging = false;

    dropTarget = _getDropTarget(dragMc.dataset.dap);
    if (dropTarget && _checkHitTest($(dragMc)[0], dropTarget[0])) {
        console.log("드롭 성공");
        _handleDropSuccess();
    } else {
        console.log("드롭 실패");
        _resetDragElement();
    }
}

function _getDropTarget(dap) {
    return dropArray.find(drop => drop.data("dap") == dap) || null;
}

function _checkHitTest(dragEl, dropEl) {
    var dragRect = dragEl.getBoundingClientRect();
    var dropRect = dropEl.getBoundingClientRect();
    console.log("Drag Rect:", dragRect);
    console.log("Drop Rect:", dropRect);
    return !(
        dragRect.right < dropRect.left ||
        dragRect.left > dropRect.right ||
        dragRect.bottom < dropRect.top ||
        dragRect.top > dropRect.bottom
    );
}

function _handleDropSuccess() {
    $(dragMc).addClass("off").hide();
    $(dropTarget).addClass("off").css("background-image", $(dragMc).css("background-image"));
}

function _resetDragElement() {
    $(dragMc).css({
        top: dragMc["initTop"],
        left: dragMc["initLeft"],
    });
}
