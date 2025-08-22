/**
 * 업무별 공통스크립트
 */
$(document).ready(function () {
    //메뉴 바로가기, 본문 바로가기 나오게 하기. tab or shift+tab
    $(".skip li:eq(0) a").on("focus", function (e) {
        $(".skip li a").removeClass("on");
        $(this).addClass("on");
    });
    $(".skip li:eq(0) a").on("blur", function (e) {
        $(".skip li a").removeClass("on");
    });
    $(".skip li:eq(1) a").on("focus", function (e) {
        $(".skip li a").removeClass("on");
        $(this).addClass("on");
    });
    $(".skip li:eq(1) a").on("blur", function (e) {
        $(".skip li a").removeClass("on");
    });
    
    $(".goDownloadStore").on("click", function() {
        fnGoDownloadStore($(this));
    });
    
    // 목록의 제목 영역 - 운전면허증+ 변경 (ajax로 조회되는 화면이 아닌경우도 있기 때문에 공통에도 넣어줌)
    //fnChangePlusSup("ellipsis"); // 목록제목의 말줄임을 위해 사용되는 Class 사용, 문제 시 Class 추가 필요
    // 상세 제목 영역 - 운전면허증+ 변경
    //fnChangePlusSup("subject_txt"); // 상세글 제목에 필요한경우 td에 해당 Class 추가
    

   if(window.location.href == "https://www.mobileid.go.kr/mip/hps/roblos/selectRoblosStmtCrtfcSecForm.do" || window.location.href == "https://www.mobileid.go.kr/mip/hps/roblos/selectRoblosIdnList.do"
     || window.location.href == "https://www.mobileid.go.kr/mip/hps/roblos/selectRoblosStmtCompt.do"){ 
            history.pushState(null, null, "https://www.mobileid.go.kr/mip/hps/roblos/selectRoblosStmtCrtfcForm.do");
            window.onpageshow = function(){
            history.go(1);
        };
    };
    
  //카카오톡 인앱브라우저 체크(메인화면 배경동영상 재생멈춤)
  if(navigator.userAgent.indexOf('KAKAOTALK') >= 0){
    $("#autoplayMain").removeAttr("autoplay");
    };


});

//홈페이지용 팝업 호출
function cf_popupModal_hps(url, param, option) {
    // 창 옵션
    var varOp = $.extend({
        width       : '600px',
        height      : '500px',
        title       : '모바일 운전면허증 발급 시스템'
    }, option || {});

    console.log('modal-popup info :', url);

    $("#tempForm").ajaxSubmit({
        dataType : 'html',
        url : url,
        data : param,
        success : function(html) {
            if(html) {

                let $popupHtml = $('#content-wrapper', html);
                let $modal = $("#modalPopup");
                $modal.addClass("overlay");
                $modal.html($popupHtml.html());

                $(".popWrap").css('top', '0px');
                $modal.show();

                $(".pop_header button", $modal).off('click');
                $(".pop_header button", $modal).on('click', function(){
                    $modal.html("");
                    $modal.hide();
                });
                
                $("#modalPopup").attr("tabindex", "0").focus();
                $("#modalPopup").css("outline", "none");             
            }
        }
    });
}

/*****************************************************
 * Function 명 : fnDownload
 * Function 기능설명 : 첨부파일 다운로드
 ******************************************************/
function fnDownload(fileId, fileSn, streFileNm) {
    
    $.ajax({
        url: "/mip/hps/attachfile/checkDownload.do",
        type:"POST",
        data:{fileId : fileId, fileSn : fileSn},
        async: false,
        success:function(data) {
            if(data) {
                cf_attachDownload(fileId, fileSn, streFileNm);            
            } else {
                alert("삭제된 파일입니다.");
                return false;
            }
        },
    });
}


// 모바일 OS 구분
var isMobile = {
    Android: function() {
        return navigator.userAgent.match(/Android/i) == null ? false : true;
    }, 
    iOS: function() {
        return navigator.userAgent.match(/iPhone|iPad|iPod/i) == null ? false : true;
    },
    any: function() {
        return (isMobile.Android() || isMobile.iOS());
    }
}

//모바일 신분증 다운로드 링크 설정
function fnGoDownloadStore(obj) {
    var actionUrl = "";
    var idnLink = "/";
    var chkLink = "/";
    
    //mobile 모바일 신분증
    if(isMobile.any()) {
        if(isMobile.Android()) {
            if($(obj).hasClass("onestore") && $(obj).hasClass("idn")) {
                actionUrl = "https://m.onestore.co.kr/mobilepoc/apps/appsDetail.omp?prodId=0000760296";
            } else if($(obj).hasClass("apple") && $(obj).hasClass("idn")) {
                actionUrl = "https://apps.apple.com/kr/app/id1599450372";
            } else if($(obj).hasClass("google") && $(obj).hasClass("idn")){
                 actionUrl = "https://play.google.com/store/apps/details?id=kr.go.mobileid&hl=ko";  
            } else if($(obj).hasClass("idnMobile")){
                actionUrl = "https://play.google.com/store/apps/details?id=kr.go.mobileid&hl=ko"
            }
        } else if(isMobile.iOS()) {
            if($(obj).hasClass("onestore") && $(obj).hasClass("idn")) {
                actionUrl = "https://m.onestore.co.kr/mobilepoc/apps/appsDetail.omp?prodId=0000760296";
            } else if($(obj).hasClass("apple") && $(obj).hasClass("idn")) {
                actionUrl = "https://apps.apple.com/kr/app/id1599450372";
            } else if($(obj).hasClass("google") && $(obj).hasClass("idn")){
                actionUrl = "https://play.google.com/store/apps/details?id=kr.go.mobileid&hl=ko";  
            } else if($(obj).hasClass("idnMobile")){
                actionUrl = "https://apps.apple.com/kr/app/id1599450372";
            }
        }
   

    //mobile 모바일 검증앱
    if(isMobile.Android()) {
        if($(obj).hasClass("onestore") && $(obj).hasClass("chkidn")) {
            actionUrl = "https://m.onestore.co.kr/mobilepoc/apps/appsDetail.omp?prodId=0000760298";
        } else if($(obj).hasClass("apple") && $(obj).hasClass("chkidn")) {
            actionUrl = "https://apps.apple.com/kr/app/id1600615242";
        } else if($(obj).hasClass("google") && $(obj).hasClass("chkidn")) {
             actionUrl = "https://play.google.com/store/apps/details?id=kr.go.verify.mobileid&hl=ko";    
        }
    } else if(isMobile.iOS()) {
        if($(obj).hasClass("onestore") && $(obj).hasClass("chkidn")) {
            actionUrl = "https://m.onestore.co.kr/mobilepoc/apps/appsDetail.omp?prodId=0000760298";
        } else if($(obj).hasClass("apple") && $(obj).hasClass("chkidn")) {
            actionUrl = "https://apps.apple.com/kr/app/id1600615242";
        } else if($(obj).hasClass("google") && $(obj).hasClass("chkidn")) {
            actionUrl = "https://play.google.com/store/apps/details?id=kr.go.verify.mobileid&hl=ko";   
            } 
        }
      
     }
   else{
    if($(obj).hasClass("idn")){   //web 모바일 신분증
      if($(obj).hasClass("onestore")) {
                actionUrl = "https://m.onestore.co.kr/mobilepoc/apps/appsDetail.omp?prodId=0000760296";
      } else if($(obj).hasClass("apple")) {
                actionUrl = "https://apps.apple.com/kr/app/id1599450372";
      }else{
                actionUrl = "https://play.google.com/store/apps/details?id=kr.go.mobileid&hl=ko";
         }
     }
     else if($(obj).hasClass("chkidn")){  //web 검증앱
            if($(obj).hasClass("onestore")) {
                actionUrl = "https://m.onestore.co.kr/mobilepoc/apps/appsDetail.omp?prodId=0000760298";
            } else if($(obj).hasClass("apple")) {
                actionUrl = "https://apps.apple.com/kr/app/id1600615242";
            } else{
                actionUrl = "https://play.google.com/store/apps/details?id=kr.go.verify.mobileid&hl=ko";
            }
        
        }
    }

    if(actionUrl != "") {
        window.open(actionUrl);
    }
}

   
function fnGosafedriving(obj) {
    //var MobileUrl = "https://www.safedriving.or.kr/larreisshst/larRelssHstTermsM.do?menuCode=MN-MO-1231";
    //var WebUrl = "https://www.safedriving.or.kr/larreisshst/larRelssHstTerms.do?menuCode=MN-PO-1223";
    var WebUrl  = "https://www.safedriving.or.kr/guide/larGuide13.do?menuCode=MN-PO-12112";
    var MobileUrl = "https://www.safedriving.or.kr/guide/mobileGuideM.do";
    
    if(isMobile.any()) {
      $(".btn_more_ic").attr('href', MobileUrl);
    } 
    else{
      $(".btn_more_ic").attr('href', WebUrl);
    }
}



/*****************************************************
 * 운전면허증+ 윗첨자로 변경
 ******************************************************/
function fnChangePlusSup(cls) {
    $("."+cls).each(function() {
        let $obj = $(this);
        $obj.html($obj.html().replace(/운전면허증\+/g, "운전면허증<sup><span style='vertical-align: super;'>+</span></sup>"));
    });
}
