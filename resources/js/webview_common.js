/**
 * 업무별 공통스크립트
 */
$(document).ready(function() {
    $(".btn_back").on("click", function() {
        goBack();
    });
    
    $(".btn_close").on("click", function() {
        dismiss();
    });
});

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

function goBack() {
    if(isMobile.any()) {
        if(isMobile.Android()) {
            android.goBack();            
        } else if(isMobile.iOS()) {
            webkit.messageHandlers.goBack.postMessage("");
        }
    }
}

function dismiss() {
    if(isMobile.any()) {
        if(isMobile.Android()) {
            android.dismiss();            
        } else if(isMobile.iOS()) {
            webkit.messageHandlers.dismiss.postMessage("");
        }
    }
}
