/**
 * 화면제어용 공통.
 *
 * 순수 Util 은 common_util.js 를 참조
 */
var codeURL = "/mip/com/admin/code";
var attachFileURL = "/mip/hps/attachfile/attachDownload.do";
/*****************************************************
 * Function 명 : cf_popupCode(span_id, dtId)
 * Function 기능설명 : 코드 팝업
 ******************************************************/
function cf_popupCode(codeId) {

    var url = '';
    url += codeURL + '/selectDetailCodePopup.do';
    url += '?cdId='+codeId;
    url += '&callback=fnPopupCode_callback';

    var popup = window.open(url, 'POPUP', 'width=600px, height=600px;');
    popup.focus();
}

/**
 * 팝업을 띄운다.
 * @param {string} url   : 팝업 URL
 * @param {string} param : 파라미터
 * @param {object} option : 옵션Json
 */
function cf_popup(url, param, option) {

    // 창 옵션
    var varOp = $.extend({
        width       : '600px',
        height      : '600px',
        scrollbars  : false,
        status      : false,
        resizable   : true,
        toolbar     : false,
        copyhistory : false,
        menubar     : false,
        location    : true,
        directories : false
    }, option || {});

    var optStr = "";
    var temp = "";
    for(var c in varOp) {
        switch( varOp[c] ) {
            case true  : temp = "yes"; break;
            case false : temp = "no";  break;
            default    : temp = varOp[c];
        }
        optStr += ( c + "=" + temp + "," );
    }
    optStr = optStr.replace(/,$/, "" );

    // 팝업 파라미터
    var varParam = $.extend({
        popupName   : 'POPUP'
    }, param || {});

    varParam = $.param(param);
    url += '?'+varParam;

    var popup = window.open(url, varParam.popupName, optStr);
    popup.focus();
}

/**
 * jQuery-ui dialog 를 위용해 모달 팝업을 띄운다.
 * @param {string} url   : 팝업 URL
 * @param {string} param : 파라미터
 * @param {object} option : 옵션Json
 */
function cf_popupModal(url, param, option) {

    // 창 옵션
    var varOp = $.extend({
        width       : '600px',
        height      : '500px',
        title       : '모바일 운전면허증 발급 시스템'
    }, option || {});

    // 팝업 파라미터
    //var varParam = $.extend({
    //    popupName   : 'POPUP_MODAL'
    //}, param || {});

    //varParam = $.param(param);
    //url += '?'+varParam;
    console.log('modal-popup info :', url, param);

    $("#tempForm").ajaxSubmit({
        dataType : 'html',
        url : url,
        data : param,
        success : function(html) {
            if(html) {
                /*
                var closeBtnObj = {
                    text : "닫기",
                    id : 'closeBtn',
                    click : function(e) {
                        $(this).dialog('destroy');
                    }
                };

                $("#modalPopup").html(html);

                $("#modalPopup").dialog({
                    modal: true,
                    resizable : false,
                    closeOnEscape : false,
                    close : function(e, ui) {
                        $("#modalPopup").empty();
                        $("#modalPopup").hide();
                    },
                    width: varOp.width,
                    height: varOp.height,
                    open : function(e) {
                        //if (callback && $.isFunction(callback)) {
                        //    callback();
                        //}
                        //var style = $(this).parent().attr('style') || '';
                        //$(this).parent().prev().attr('style', 'z-index:999998;');
                        //$(this).parent().attr('style', 'z-index:999999;' + style);

                        if (! varOp.title) { // title 옵션이 비었거나 false 이면
                            $(".ui-dialog-titlebar").remove();
                        }

                        //$.blockUI();
                    }
                });
                */

                let $popupHtml = $('#content-wrapper', html);
                let $modal = $("#modalPopup");
                $modal.css('height', cf_getPageHeight());
                $modal.addClass("overlay");
                $modal.html($popupHtml.html());

                $(".popWrap").css('width', varOp.width);
                $modal.show();

                $(".pop_header button", $modal).off('click');
                $(".pop_header button", $modal).on('click', function(){
                    $modal.html("");
                    $modal.hide();
                });

                if(!varOp.title) {
                    $(".pop_header button", $modal).remove();
                }
            }
        }
    });
}

/*****************************************************
 * Function 명 : cf_datePicker(span_id, dtId)
 * Function 기능설명 : 달력1개짜리
 ******************************************************/
function cf_datePicker(spanId, inputId){

    //$('#'+spanId+', #'+inputId).click(function(event) {
    $('#'+inputId).click(function(event) {

        if (! $('#'+inputId).prop('disabled') && ! $('#'+inputId).prop('readonly')) {
            event.stopPropagation();

            mip.dateSinglePicker('#'+inputId,{
                language:'kr',
                autoClose: true,
                singleDate : true,
//                showShortcuts: false,
                setValue: function(s,s1) {
                    if (! $('#'+inputId).prop('readonly') && !$('#'+inputId).prop('disabled')) {
                        $('#'+inputId).val(s1);
                        $('#'+inputId).focus();
                    }
                }
            });
            $('#'+inputId).data('dateRangePicker').open();
        }
    });
    $('#'+inputId).cf_mask('date');
}

/*****************************************************
 * Function 명 : cf_dateRangePicker()
 * Function 기능설명 : 달력2개짜리
 ******************************************************/
function cf_dateRangePicker(iconId, fromDtId, toDtId) {

    if (arguments.length == 0) {

        $(".date").cf_mask("date");
        $("a.btn_calendar, input.date", ".dateRangePicker").click(function() {
            mip.dateRangePicker(".dateRangePicker");
        });

    } else {
        var iconId   = '#'+iconId.replace('#','');
        var fromDtId = '#'+fromDtId.replace('#','');
        var toDtId   = '#'+toDtId.replace('#','');

        var $from = $(fromDtId);
        var $to   = $(toDtId);

        $([fromDtId, toDtId, iconId].join(', ')).on('click', function() {

            if (! $from.prop('disabled') && ! $from.prop('readonly')) {

                mip.dateRangePicker($from.parent().get(0), {
                    selectBoxDate : true,      // 셀렉트박스로 표현여부
                    getValue: function() {
                        if($from.val() && $to.val()) {
                            return $from.val() + ' to ' + $to.val();
                        }
                    },
                    setValue: function(s,s1,s2) {
                        if ($from.val() != s1) { // 처음 오픈시 커서 끝으로 이동 방지.
                            $from.val(s1);
                        }
                        if ($to.val() != s2) {
                            $to.val(s2);
                        }
                    }
                });
            }
        });

        $from.cf_mask('date');
        $to.cf_mask('date');
    }
}

/*****************************************************
 * Function 명 : cf_monthPicker()
 * Function 기능설명 : 월 달력
 ******************************************************/
function cf_monthPicker(spanId, inputId){
    //$("#"+spanId+", #"+inputId).on("click", function(event) {
    $("#"+inputId).on("click", function(event) {
         // 해당 함수 필수 호출. 상위 객체의 이벤트를 실행을 막고 현재 실행되는 이벤트만 실행하도록 설정
        event.stopPropagation();
         // 년월 달력 공통 함수 호출. 파라미터는 달력 input
        mip.dateMonthPicker($("#"+inputId));
    });
    $("#"+inputId).mask("0000-00");
}

/*****************************************************
 * Function 명 : cf_dateDiffSetting()
 * Function 기능설명 : 이전기간을 달력input에 자동세팅
 ******************************************************/
function cf_dateDiffSetting() {
    var curDt = cf_now();
    //console.log(curDt);
    $('[data-date-diff]').each(function(){
        var diff = $(this).attr('data-date-diff');
        //console.log(diff);

        $(this).on('click.datediff', function(){
            var $parents = $(this).parents('.schGroup');
            var $inputs = $parents.find('input[type=text][class=date]');

            var inputDateFrom = $inputs[0];
            var inputDateTo   = $inputs[1];

            // 시작일자 셋팅
            // 1W, 1M, 2M, -2M 처럼 month 단위로 더하고 뺄때.
            // 1W  --> arr[0]:1W,  arr[1]:undefined, arr[2]:1, arr[3]:W
            // 1M  --> arr[0]:1M,  arr[1]:undefined, arr[2]:1, arr[3]:M
            // -2M --> arr[0]:-2M, arr[1]:-,         arr[2]:2, arr[3]:M
            // -5Y --> arr[0]:-5Y, arr[1]:-,         arr[2]:5, arr[3]:Y
            var arr = String(diff).match(/(\-)?(\d*)(W|M|Y)/);
            if (arr) {
                var temp = '';
                if (arr[3] == 'W') { // 주
                    arr[2] = Number(arr[2])*7;
                    temp = String(cf_addDate(curDt, 0, 0, (arr[1] || '') + arr[2]));
                } else if (arr[3] == 'M') { // 개월
                    temp = String(cf_addMonth(curDt, (arr[1] || '') + arr[2]));
                } else if (arr[3] == 'Y') { // 년
                    temp = String(cf_addYear(curDt, (arr[1] || '') + arr[2]));
                }

                var minus = (arr[1] == '-');
                temp = cf_addDate( temp, 0 , 0 , (minus ? 1 : -1));
                temp = cf_createDateLtr(temp);

                inputDateFrom.value = temp;
            } else {
                inputDateFrom.value = cf_createDateLtr(cf_addDate( curDt, 0 , 0 , diff ));
            }

            inputDateTo.value = cf_createDateLtr(curDt);
        });
    });
}

/*****************************************************
 * Function 명 : cf_autoComplete
 * Function 기능설명 : 자동완성기능
 * param :  *
 * 사용법 : cf_autoComplete("CODE001", "#testCdId", "testNmId", 2); // CODE001 코드로 자동완성, 입력길이 2일때 수행
 *          cf_autoComplete("CODE001", "#testCdId", "testNmId", 3); // CODE002 코드로 자동완성, 입력길이 3일때 수행
 ******************************************************/
function cf_autoComplete(codeId, inputId, outputId, codeMaxlen) {

    function setOutputVal(text) {
        if (outputId) {
            $output.is('input') ? $output.val(text) : $output.text(text);
        }
    }

    inputId  = inputId.replace('#','');
    outputId = outputId ? outputId.replace('#','') : ''; // 파라미터로 안들어올수 있음.

    var $input     = $('#'+inputId);
    var $output    = $('#'+outputId);
    var url        = codeURL + '/selectDetailCodeList.do'; // 코드조회URL

    var working = 0;

    // keyup
    $input.off('keyup.autocmpl');
    $input.on('keyup.autocmpl', function(e) {

        if (working == 1) {
            working = 0;
            return false;
        }

        working = 1;

        var val = $input.val();

        if (val == '' || val.length < codeMaxlen) {
            working = 0;
            setOutputVal('');
            return false;
        }

        $.ajax({
            async    : false,
            url      : url,
            type     : "POST",
            data     : {cdId: codeId, cd: val.toUpperCase()},
            success  : function(data) {
                //console.log(data)
                if (data.length && data.length > 0) {
                    setOutputVal(data[0].cdNm);
                } else {
                    setOutputVal('');
                }
            }
        });

        working = 0;
    });
}

/*****************************************************
 * Function 명 : cf_getPosition
 * Function 기능설명 : 화면 정보 조회
 ******************************************************/
function cf_getPosition() {

    var result = {};

    if( $.browser.msie ) {

      var doc = document.documentElement || document.body;

      result.top         = window.screenTop;
      result.left        = window.screenLeft;
      result.width       = doc.clientWidth + 8;
      result.height      = doc.clientHeight + 220;
      result.innerWidth  = doc.clientWidth;
      result.innerHeight = doc.clientHeight;

    } else {
      result.top         = window.screenY;
      result.left        = window.screenX;
      result.width       = window.outerWidth;
      result.height      = window.outerHeight;
      result.innerWidth  = window.innerWidth;
      result.innerHeight = window.innerHeight;
    }

    return result;

}


// 모두선택 처리 함수
function cf_checkAll(allCheckbox, checkboxName) {
    var $checkbox = $('input[type=checkbox][name='+checkboxName+']').not(':disabled');

    var checked = $(allCheckbox).prop('checked');

    $checkbox.prop('checked', checked);
}

// 밸리데이션
function cf_validate(form) {
    var checkPass = true;

    // 필수값 체크
    $('[required]', $(form)).each(function(){
        var val = (typeof $(this).val == 'function' ? $(this).val() : $(this).text()).trim();
        var title = $(this).attr('title');

        // 라디오일경우 해당 name으로 다시 검색한다.
        if ($(this).is('input:radio')) {

            let name = $(this).attr('name');
            if (! name) {
                return true; // continue;
            }

            let $divGroup = $(this).closest('.radio_group');
            let $radios = $("input[type=radio][name="+name+"]:checked", $divGroup);
            if ($radios.length == 0) {
                if (title) {
                    alert('['+title+'] 라디오버튼 중 하나를 필수로 선택하십시오.');
                } else {
                    alert('라디오버튼 중 하나를 필수로 선택하십시오.');
                }

                checkPass = false;
                return false; // break
            }
        }
        // 라디오가 아닐때
        else {
            if (val == '') {

                $(this).focus();
                if (title) {
                    alert('['+title+'] 필수값을 입력하십시오.');
                } else {
                    alert('필수값을 입력하십시오.');
                }

                checkPass = false;
                return false; // break
            }
        }
    });
    if (!checkPass) {
        return false;
    }

    // 최대값 체크
    $('[maxlength]', $(form)).each(function(){
        var val = (typeof $(this).val == 'function' ? $(this).val() : $(this).text()).trim();
        var maxlength = $(this).attr('maxlength') || Number.MAX_VALUE;
        //var inputedLength = cf_lengthUtf8(val);
        var inputedLength = val.length;
        var title = $(this).attr('title');

        console.debug('inputedLength:',inputedLength, 'maxlength:',maxlength);

        if (inputedLength > maxlength) {
            $(this).focus();
            $(this).focus();
            if (title) {
                //alert('['+title+'] 최대사이즈('+maxlength+' Byte)를 초과했습니다.');
                alert('['+title+'] 최대사이즈('+maxlength+' 글자)를 초과했습니다.');
            } else {
                //alert('최대사이즈('+maxlength+' Byte)를 초과했습니다.');
                alert('최대사이즈('+maxlength+' 글자)를 초과했습니다.');
            }
            checkPass = false;
            return false; // break
        }
    });
    if (!checkPass) {
        return false;
    }

    // From~To 날짜 체크
    let $divDateArea = $('.dateArea', $(form));
    $divDateArea.each(function(){
        let $inputs = $("input.date", $(this));
        if ($inputs.length == 2) {
            let date1 = $inputs.get(0).value || ""; // From input
            let date2 = $inputs.get(1).value || ""; // To Input

            let chkDate1 = date1.replace(/-/g,"");
            let chkDate2 = date2.replace(/-/g,"");

            if (chkDate1 > chkDate2) {
                cf_alert("시작일은 종료일보다 이후 날짜일 수 없습니다.");
                checkPass = false;
                return false; // break
            }

            /* 월달력에서도 체크되어 일단 주석*/
            /*if (chkDate1 != "" && !cf_checkDate(chkDate1)) {
                cf_alert("잘못된 날짜형식 입니다. [{}]", date1);
                checkPass = false;
                return false; // break

            } else if (chkDate2 != "" && !cf_checkDate(chkDate2)) {
                cf_alert("잘못된 날짜형식 입니다. [{}]", date2);
                checkPass = false;
                return false; // break

            } else if (chkDate1 > chkDate2) {
                cf_alert("시작일은 종료일보다 이후 날짜일 수 없습니다.");
                checkPass = false;
                return false; // break
            }*/
        }
    });
    if (!checkPass) {
        return false;
    }

    // 첨부파일 체크
    $('input:file', $(form)).each(function(){
        if (! cf_fileCheck($(this))) {
            checkPass = false;
            return false; // break
        }
    });
    if (!checkPass) {
        return false;
    }


    // 이름검색 2자리 입력 체크
    $('.validNm', $(form)).each(function(){
        var thisVal = $(this).val();
        if(thisVal.length == 1) {
            cf_alert("이름 검색은 2자이상 입력해야 합니다.");
            checkPass = false;
            return false; // break
        }
    });
    if (!checkPass) {
        return false;
    }

    return true;
}

/**
 * 첨부파일 유효성을 검증한다.
 */
var allowExtension = ["pdf", "txt", "gif","jpg","jpeg","png"];
function cf_fileCheck(inputObj) {

    let file = $(inputObj);

    if (file.length && file[0].files[0]) {
        let fileName = file[0].files[0].name;
        let fileSize = file[0].files[0].size;

        if (fileSize == 0) {
            alert("파일 사이즈가 0입니다.");
            return false;
        }

        let dotIdx = fileName.lastIndexOf(".");
        if (dotIdx == -1) {
            alert("파일 확장자가 없습니다.");
            return false;
        }

        let ext = fileName.substring(dotIdx+1).toLowerCase();
        if (! allowExtension.includes(ext)) {
            alert("허용되지 않는 확장자입니다.");
            return false;
        }
    }

    return true;
}

/**
 * 첨부파일을 다운로드한다.
 */
function cf_attachDownload(fileId, fileSn, streFileNm) {
    var form = document.tempForm;
    form.action = contextPath+attachFileURL+"?fileId="+fileId+"&fileSn="+fileSn+"&streFileNm="+streFileNm;
    form.submit();
}

/**
 * combo object 를 비우고 공통코드에서 조회하여 생성한다.
 * @param {string} id : combo object id
 * @param {string} code : 조회할 코드에 대한 분코드
 * @param {string} selectValue : 선택되여야할 value
 */
function cf_createCodeCombo(id, code, selectValue){
    var codelist = cf_selectDetailCodeList(code) ;
    var option = "";

    $('#'+id).empty();
    // 빈값 추가
    $('#'+id).append($("<option value=''>선택</option>"));

    for(var i = 0; i < codelist.length; i++){
        option = $("<option value=" + codelist[i]["cd"] + (codelist[i]["cd"]==selectValue?" selected":"") + ">"+codelist[i]["cdNm"]+"</option>");
        $('#'+id).append(option);
    }
}

/**
 * Radio object를 공통코드에서 조회하여 생성한다.
 * @param {string} parentId : 생성할 object의 parent
 * @param {string} name : radio object name
 * @param {string} code : 조회할 코드에 대한 분코드
 * @param {string} selectValue : 선택되여야할 value
 */
function cf_createCodeRadio(parentId, name, code, selectValue, allYn, requiredYn){
    var codelist = cf_selectDetailCodeList(code) ;
    var option = "";

    $('#'+ parentId).empty();

    // 전체선택 추가
    if(allYn == "Y") {
        option = $("<div class=\"rd\"></div>");
        option.append($("<input type='radio' id='" + (name+"_all") + "' name='" + name + "' value=''" + (""==selectValue?" checked":"") + "><label for='" + (name+"_all") + "'>전체</label>"));
        $('#'+ parentId).append(option);
    }

    var required = "";
    if(requiredYn == "Y") {
        required = "required";
    }


    for(var i = 0; i < codelist.length; i++){
        let val = codelist[i]["cd"];
        let objId =  name+"_"+val;

        //option = $("<input type='radio' id='" + objId + "' name='" + name + "' value='" + val + "'" + (val==selectValue?" checked":"") + "><label for='" + objId + "'>" + codelist[i]["cdNm"] + "</label>");
        option = $("<div class=\"rd\"></div>");
        option.append($("<input type='radio' id='" + objId + "' name='" + name + "' value='" + val + "'" + (val==selectValue?" checked":"") + " "+(i==0 ? required : "")+"><label for='" + objId + "'>" + codelist[i]["cdNm"] + "</label>"));
        $('#'+parentId).append(option);
    }
}

/*****************************************************
 * Function 명 : cf_selectDetailCodeList
 * Function 기능설명 : 상세코드를 조회한다.
 *   PARAM : form : form id
 *   PARAM : codeId : 코드ID
 *   OUTPUT : codeList
 *   예) cf_selectDetailCodeList('COM102') -> COM102 분류코드를 가진 공통코드
 *       cf_selectDetailCodeList('IMS001') -> IMS001 분류코드를 가진 공통코드
 ******************************************************/
function cf_selectDetailCodeList(codeId) {
    var codelist;
    $.ajax({
        url: codeURL + "/selectDetailCodeList.do",
        type:"POST",
        data:{cdId : codeId},
        async: false,
        success:function(data) {
            codelist = data;
        },
        error:function(res, status, error) {
        }
    });
    return codelist || [];
}

/**
 * Check object를 공통코드에서 조회하여 생성한다.
 * @param {string} parentId : 생성할 object의 parent
 * @param {string} name : checkbox object name
 * @param {string} code : 조회할 코드에 대한 분코드
 * @param {string[]} selectValue : 선택되여야할 value (배열)
 */
function cf_createCodeCheckbox(parentId, name, code, selectValue, allYn){
    var codelist = cf_selectDetailCodeList(code) ;
    var option = "";
    var chkWrap = "";

    $('#'+ parentId).empty();

    // 전체선택 추가
    if(allYn == "Y") {
        option = "<input type='checkbox' id='" + (name+"_all") + "' value=''";
        if(codelist.length == selectValue.length) {
            option += " checked";
        }
        option += "><label class='checkTxt' for='" + (name+"_all") + "'>전체</label>";
        chkWrap = $("<div class=\"btn_checkWrap\"></div>");
        chkWrap.append($(option));
    }

    $('#'+parentId).append(chkWrap);

    for(var i = 0; i < codelist.length; i++){

        let val = codelist[i]["cd"];
        let objId =  name+"_"+val;

        option = "<input type='checkbox' id='" + objId + "' name='" + name + "' value='" + val + "'";

        for(var j=0;j<selectValue.length;j++){
            if(codelist[i]["cd"] == selectValue[j]){
                option += " checked";
            }
        }
        option += "><label class='checkTxt' for='" + objId + "'>" + codelist[i]["cdNm"] + "</label>";

        chkWrap = $("<div class=\"btn_checkWrap\"></div>");
        chkWrap.append($(option));

        $('#'+parentId).append(chkWrap);
    }

    $("#"+(name+"_all")).on("click", function() {
        cf_checkAll(this, name);
    });
}

/*****************************************************
 * Function 명 : cf_setTable
 * Function 기능설명 : ajax로 조회한 데이터로 테이블과 페이징HTML을 동적으로 세팅한다.
 *   PARAM : $table      : 테이블jquery 또는 테이블id
 *   PARAM : listArray   : JSON Array 데이타
 *   PARAM : $pagination : 페이징jquery 또는 페이징Div id
 *   PARAM : paginationInfoObject : paginationInfo Object
 *   PARAM : linkPageFunction     : 하단의 페이징을 클릭했을때 수행할 함수 String
 *
 *   예)
 *         <table id="myTable">
 *             <thead>
 *                 ....
 *             <thead>
 *             <tbody>
 *                 ....
 *             <tbody>
 *         </table>
 *
 *         <div class="pagination"></div>
 *
 *         cf_setTable("#myTable", list, "#pagination", paginationInfo, "fnSelectAjax");
 *
 *
 ******************************************************/
function cf_setTable($table, listArray, $pagination, paginationInfoObject, linkPageFunction) {

    if (typeof $table == "string") {
        $table = $("#"+($table.replace(/#/g,"")));
    }

    // 테이블의 총건수를 표시한다.
    listArray = listArray || [];
    var totCnt = listArray.length == 0 ? 0 : listArray[0].totCnt;
    $table.prev().find(".tbl_cnt").html(totCnt);

    // Handlebar Template ID
    var templateId = $table.attr("id")+"-template";

    var $tbody = $table.find('tbody');
    var $theadTr_array = $tbody.parent('table').find('thead tr');

    // 테이블의 TH colspan 수를 구한다.
    var colspan = 1;
    for (let idx=0; idx < $theadTr_array.length; idx++) {
        let thCount = $theadTr_array.find('th').length;
        if (thCount > colspan) {
            colspan = thCount;
        }
    }

    if (listArray.length == 0) {
        $tbody.html("<tr><td colspan='"+colspan+"'>해당 데이터가 없습니다.</td></tr>");
    }
    else{
        var template = Handlebars.compile($("#"+templateId).html());
        var html = template({"list" : listArray});
        $tbody.html(html);
    }

    if (typeof $pagination == "string") {
        //$pagination = $("#"+($pagination.replace(/#/g,"")));
        // 홈페이지용 페이징
        if(sysTypecd  != "" && sysTypecd == "HPS") {
            $("#pagination").empty();
            var paging = $("<p class=\"hpsPagi pagination\"></p>");
            var pagingMob = $("<p class=\"hpsPagiMob pagination\"></p>");
            paging.html(cf_makePaginationHpsHTML(paginationInfoObject, linkPageFunction));
            pagingMob.html(cf_makePaginationHpsHTMLMob(paginationInfoObject, linkPageFunction));

            $("#pagination").append(paging);
            $("#pagination").append(pagingMob);

            //$("#pagination").html(cf_makePaginationHpsHTML(paginationInfoObject, linkPageFunction)); // 페이징(HPS)
        } else {
            $($pagination).html(cf_makePaginationHTML(paginationInfoObject, linkPageFunction)); // 페이징
        }
    }
}

/*****************************************************
 * Function 명 : cf_makePaginationHTML
 * Function 기능설명 : paging data로 PaginationHTML을 생성한다.
 *   PARAM : paging : paging data
 *   PARAM : linkPageFunction     : 하단의 페이징을 클릭했을때 수행할 함수. 없으면 linkPage 함수가 호출됨
 *   OUTPUT : paginationHTML
 *   예) var pagingHtml = cf_makePaginationHTML(paging); // 전자정부 프레임웍 pagingdata
 ******************************************************/
function cf_makePaginationHTML(paging, linkPageFunction) {

    var paginationHTML = "";
    paginationHTML = paginationHTML + "<ul>";
    // 페이지가 1페이지 가아니면
    if(paging.currentPageNo != 1){
        //첫페이지로가는버튼 활성화
        paginationHTML = paginationHTML + "<a href=\"#\" onclick=\""+linkPageFunction+"(1); return false;\" class=\"btn_first\" title='처음으로 이동'>처음</a>&#160;";
    }else{
        //첫페이지로가는버튼 비활성화
    }
    //첫번째 블럭이 아니면
    if(paging.totalPageCount > paging.recordCountPerPage){
        var goPage = 1;
        //뒤로가기버튼 활성화
        if(paging.firstPageNoOnPageList!=1){
            goPage = paging.firstPageNoOnPageList - 1;
        }
        paginationHTML = paginationHTML + "<a href=\"#\" onclick=\""+linkPageFunction+"("+ goPage +"); return false;\" class=\"btn_prev\">이전</a>&#160;";
    }else{
        //뒤로가기버튼 비활성화
    }
     //시작페이지부터 종료페이지까지 반복문
    for(var i = paging.firstPageNoOnPageList ; i <= paging.lastPageNoOnPageList ; i++){
        //현재페이지가 반복중인 페이지와 같다면
        if(paging.currentPageNo == i){
            //버튼 비활성화
            paginationHTML = paginationHTML + "<a href=\"#\" class=\"on\">" + i + "</a>&#160;";

        }else{
            //버튼 활성화
            paginationHTML = paginationHTML + "<a href=\"#\" onclick=\""+linkPageFunction+"(" + i + "); return false;\">" + i + "</a>&#160;";
        }

    }

    if(paging.totalPageCount > paging.recordCountPerPage){
        //전체페이지블럭수가 현재블럭수보다 작을때
        var goPage = paging.lastPageNoOnPageList;

        if(paging.lastPageNo>paging.lastPageNoOnPageList){
            goPage = paging.lastPageNoOnPageList + 1;
        }
        //다음페이지버튼 활성화
        paginationHTML = paginationHTML + "<a href=\"#\" onclick=\""+linkPageFunction+"("+ goPage +"); return false;\" class=\"btn_next\">다음</a>&#160;";
    }else{
        //다음페이지버튼 비활성화
    }

    //현재페이지가 전체페이지보다 작을때
    if(paging.currentPageNo < paging.totalPageCount){
        //마지막페이지로 가기 버튼 활성화
        paginationHTML = paginationHTML + "<a href=\"#\" onclick=\""+linkPageFunction+"(" + paging.totalPageCount + "); return false;\" class=\"btn_last\" title='마지막으로 이동'>마지막</a>&#160;";

    }else{
        //마지막페이지로 가기 버튼 비활성화
    }
    paginationHTML = paginationHTML + "</ul>";
    return paginationHTML;
}

/*****************************************************
 * Function 명 : cf_makePaginationHpsHTML (홈페이지 페이징)
 * Function 기능설명 : paging data로 PaginationHTML을 생성한다.
 *   PARAM : paging : paging data
 *   PARAM : linkPageFunction     : 하단의 페이징을 클릭했을때 수행할 함수. 없으면 linkPage 함수가 호출됨
 *   OUTPUT : paginationHTML
 *   예) var pagingHtml = cf_makePaginationHTML(paging); // 전자정부 프레임웍 pagingdata
 ******************************************************/
function cf_makePaginationHpsHTML(paging, linkPageFunction) {
    // 처음, 마지막 버튼 필요
    var paginationHTML = "";

    // 페이지가 1페이지 가아니면
    if(paging.currentPageNo != 1){
        //첫페이지로가는버튼 활성화
        paginationHTML = paginationHTML + "<div class=\"btn_first\" title='처음으로 이동'><a href=\"javascript:void(0);\" onclick=\""+linkPageFunction+"(1); return false;\">처음</a></div>&#160;";
    }else{
        //첫페이지로가는버튼 비활성화
    }

    //첫번째 블럭이 아니면
    if(paging.totalPageCount > paging.recordCountPerPage){
        var goPage = 1;
        //뒤로가기버튼 활성화
        if(paging.firstPageNoOnPageList!=1){
            goPage = paging.firstPageNoOnPageList - 1;
        }
        paginationHTML = paginationHTML + "<div class=\"btn_prev\"><a href=\"javascript:void(0);\" onclick=\""+linkPageFunction+"("+ goPage +"); return false;\">이전</a></div>&#160;";
    }else{
        //뒤로가기버튼 비활성화
    }

    for(var i = paging.firstPageNoOnPageList ; i <= paging.lastPageNoOnPageList ; i++){
        //현재페이지가 반복중인 페이지와 같다면
        if(paging.currentPageNo == i){
               //버튼 비활성화
            paginationHTML = paginationHTML + "<div class=\"btn_number on\" title='현재 페이지'><a href=\"javascript:void(0);\">" + i + "</a></div>&#160;";
        }else{
            //버튼 활성화
            paginationHTML = paginationHTML + "<div class=\"btn_number\" title='"+i+"페이지 이동'><a href=\"javascript:void(0);\" onclick=\""+linkPageFunction+"(" + i + "); return false;\">" + i + "</a></div>&#160;";
        }
    }

    if(paging.totalPageCount > paging.recordCountPerPage){
        //전체페이지블럭수가 현재블럭수보다 작을때
        var goPage = paging.lastPageNoOnPageList;

        if(paging.lastPageNo>paging.lastPageNoOnPageList){
            goPage = paging.lastPageNoOnPageList + 1;
        }
        //다음페이지버튼 활성화
        paginationHTML = paginationHTML + "<div class=\"btn_next\"><a href=\"javascript:void(0);\" onclick=\""+linkPageFunction+"("+ goPage +"); return false;\">다음</a></div>&#160;";
    }else{
        //다음페이지버튼 비활성화
    }

    //현재페이지가 전체페이지보다 작을때
    if(paging.currentPageNo < paging.totalPageCount){
        //마지막페이지로 가기 버튼 활성화
        paginationHTML = paginationHTML + "<div class=\"btn_last\" title='마지막으로 이동'><a href=\"javascript:void(0);\" onclick=\""+linkPageFunction+"(" + paging.totalPageCount + "); return false;\">마지막</a></div>&#160;";
    }else{
        //마지막페이지로 가기 버튼 비활성화
    }
    return paginationHTML;
}

/*****************************************************
 * Function 명 : cf_makePaginationHpsHTMLMob (홈페이지 페이징-모바일)
 * Function 기능설명 : paging data로 PaginationHTML을 생성한다.
 *   PARAM : paging : paging data
 *   PARAM : linkPageFunction     : 하단의 페이징을 클릭했을때 수행할 함수. 없으면 linkPage 함수가 호출됨
 *   OUTPUT : paginationHTML
 *   예) var pagingHtml = cf_makePaginationHTML(paging); // 전자정부 프레임웍 pagingdata
 ******************************************************/
function cf_makePaginationHpsHTMLMob(paging, linkPageFunction) {
    // 처음, 마지막 버튼 필요
    var paginationHTML = "";

    // 페이지가 1페이지 가아니면
    if(paging.currentPageNo != 1){
        //첫페이지로가는버튼 활성화
        paginationHTML = paginationHTML + "<div class=\"btn_first\"><a href=\"javascript:void(0);\" onclick=\""+linkPageFunction+"(1); return false;\">처음</a></div>&#160;";
    } else {
        //첫페이지로가는버튼 비활성화
        //2023-01-16 빈A 테그를 넣어서 균형
        paginationHTML = paginationHTML + "<div class=\"btn_first\"><a></a></div>&#160;";
    }

    //시작페이지부터 종료페이지까지 반복문
    for(var i = 1 ; i <= paging.totalPageCount ; i++){

        // 마지막 페이지와 현재 페이지의 차가 2이상이면 ...출력
        if(i == paging.totalPageCount && (paging.currentPageNo + 1) < i) {
            paginationHTML = paginationHTML + "<div class=\"page_btwn\">...</div>&#160;";
        }

        //현재페이지가 반복중인 페이지와 같다면
        if(paging.currentPageNo == i){
            //버튼 비활성화
            paginationHTML = paginationHTML + "<div class=\"btn_number on\" title='현재 페이지'><a href=\"javascript:void(0);\">" + i + "</a></div>&#160;";
        } else {
            if((i+1) ==  paging.currentPageNo || (i-1) ==  paging.currentPageNo)  {
                //버튼 활성화
                paginationHTML = paginationHTML + "<div class=\"btn_number\" title='"+i+"페이지 이동'><a href=\"javascript:void(0);\" onclick=\""+linkPageFunction+"(" + i + "); return false;\">" + i + "</a></div>&#160;";
            }
        }

        if(i == 1 && paging.currentPageNo > 2) {
            paginationHTML = paginationHTML + "<div class=\"page_btwn\">...</div>&#160;";
        }
    }

    //현재페이지가 전체페이지보다 작을때
    if(paging.currentPageNo < paging.totalPageCount){
        //마지막페이지로 가기 버튼 활성화
        paginationHTML = paginationHTML + "<div class=\"btn_last\" title='마지막으로 이동'><a href=\"javascript:void(0);\" onclick=\""+linkPageFunction+"(" + paging.totalPageCount + "); return false;\">마지막</a></div>&#160;";
    }else{
        //마지막페이지로 가기 버튼 비활성화
         //2023-01-16 빈A 테그를 넣어서 균형
        paginationHTML = paginationHTML + "<div class=\"btn_last\" title='마지막으로 이동'><a></a></div>&#160;";
    }
    return paginationHTML;
}


/*****************************************************
 * Function 명 : cf_setTableSort
 * Function 기능설명 : 그리드에 정렬기능을 세팅한다.
 *   PARAM : $table : jquery Table
 *   PARAM : fnStr 헤더 클릭시 실행할 함수명
 *   OUTPUT :
 *   예) cf_setTableSort("#myTable", "fnSelectAjax");
 ******************************************************/
function cf_setTableSort($table, fnStr) {
    if (typeof $table == "string") {
        $table = $("#"+($table.replace(/#/g,"")));
    }

    let th_arr = $("th[data-col]", $table);
    th_arr.each(function(){
        let $th = $(this);
        let cellHtml = $th.html();

        let firstCss = $th.data('order') || "asc";

        $th.html("");
        $th.append($('<div style="cursor:pointer">' + cellHtml + '<span class="sort '+firstCss+'"></span></div>'));

        $th.on('click.sort', function(){
            let after = $(this).data('order') == "desc" ? "asc" : "desc";
            $(this).data('order', after);

            // 화살표 방향 전환
            let $mark = $(this).find(".sort");
            $mark.removeClass("asc");
            $mark.removeClass("desc");
            $mark.addClass(after);

            window[fnStr]();
        });
    });
}

/*****************************************************
 * Function 명 : cf_getOrderBy
 * Function 기능설명 : 화면 테이블의 헤더를 클릭시 정렬될 order by 를 구한다.
 *   PARAM : $table : jquery Table
 *   OUTPUT : order by 절
 *   예)
 *       $(document.myForm).ajaxSubmit({
 *           url     : "...",
 *           data    : { orderBy : cf_getOrderBy("#myTable") },
 *           success : function(data) {
 *              ...
 *           }
 ******************************************************/
function cf_getOrderBy($table) {
    if (typeof $table == "string") {
        $table = $("#"+($table.replace(/#/g,"")));
    }

    let th_arr = $("th[data-col]", $table);
    let condition = [];
    th_arr.each(function(){
        let col   = $(this).data("col");
        let order = $(this).data("order");

        condition.push(col+" "+order);
    });

    return condition.join(", ");
}


/*****************************************************
 * Function 명 : cf_encryptRSA
 * Function 기능설명 : RSA 알고리즘으로 암호화한다.
 ******************************************************/
function cf_encryptRSA(plainText) {
    return cf_encryptRSAWithPublicKey($('#RSA_MODULUS').val(), $('#RSA_EXPONENT').val(), plainText);
}

/*****************************************************
 * Function 명 : cf_contentLoad
 * Function 기능설명 : 특정메뉴URL 로 이동한다.
 ******************************************************/
function cf_contentLoad(menuUrl, menuId, menuNm, paramJson) {
    console.log("cf_contentLoad : ", menuUrl, menuId, menuNm);
    if (! menuUrl) {
        cf_alert("존재하지 않는 URL 입니다. 메뉴:[{}], URL:[{}]", menuNm, menuUrl);
        return;
    }

    $.ajax({
        type     : "post",
        url      : menuUrl,
        data     : ({
            "leftMenuId" : menuId, // 화면 리로딩시 현재메뉴 기억용
            "leftMenuNm" : menuNm
        }),
        dataType : "html",
        success  : function(data, xhr) {

            $("#content-wrapper").children().remove();
            $("#content-wrapper").html($("#content-wrapper", data).html());

            //history.pushState({"html":data}, '', '/main.do');
            history.pushState({"html":data, "leftMenuId":menuId, "leftMenuNm":menuNm}, '', menuUrl);
        }
    });
}

/*****************************************************
 * cf_contentLoad 로 ajax로딩됐을때 뒤로가기
 ******************************************************/
window.onpopstate = function(event){
    //console.log('window.onpopstate : ', event.state);
    let json = event.state;
    if (json && json.html) {
        $("#content-wrapper").children().remove();
        $("#content-wrapper").html($("#content-wrapper", json.html).html());

        let leftMenuId = json.leftMenuId || "";
        let topMenuId =  leftMenuId.substring(0,5);

        if (topMenuId) {
            // active css 변경
            $("li.on", "#gnb").removeClass('on');
            $("a[data-menu-id="+topMenuId+"]", "#gnb").parent('li').addClass('on');
        }

        if (leftMenuId) {
            // active css 변경
            $("li.on", "#sectionLeft").removeClass('on');
            $("a[data-menu-id="+leftMenuId+"]", "#sectionLeft").parent('li').addClass('on');
        }
    }
}

/*****************************************************
 * Function 명 : cf_topMenuClick
 * Function 기능설명 : TOP메뉴 클릭 이벤트
 ******************************************************/
var last_topMenuId = "";

function cf_topMenuClick(aTagObj) {
	let $this = $(aTagObj);
	let json = $this.data();
	let topMenuId = json.menuId;
	let firstLeftMenuId  = json.firstLeftMenuId;
    let firstLeftMenuNm  = json.firstLeftMenuNm;
    let firstLeftMenuUrl = json.firstLeftMenuUrl;
	
	if (topMenuId == last_topMenuId) {
	    return;
	}
	
	last_topMenuId = topMenuId;
	
	$(document.tempForm).append("<input type='hidden' name='leftMenuId' value='"+firstLeftMenuId+"' />");
	$(document.tempForm).append("<input type='hidden' name='leftMenuNm' value='"+firstLeftMenuNm+"' />");
	
	document.tempForm.action = firstLeftMenuUrl;
	
	document.tempForm.submit();
}

/*****************************************************
 * Function 명 : cf_leftMenuClick
 * Function 기능설명 : Left 메뉴 클릭 이벤트
 ******************************************************/
function cf_leftMenuClick(aTagObj) {

    let $this = $(aTagObj);

    let menuStr = $this.data('menu') || "";
    let isLeaf  = $this.data('leaf') === true;

    console.log("[클릭된 왼쪽메뉴]:%s, [isLeaf]:%s : ",menuStr, isLeaf);

    if (isLeaf) {

        let menus = menuStr.split(",");
        console.log("왼쪽 메뉴 클릭 : ", menus);

        let menuId = menus[0];
        let menuNm = menus[1];
        let menuUrl = menus[2];

        if (! menuUrl) {
            cf_alert("존재하지 않는 URL 입니다. 메뉴:[{}], URL:[{}]", menuNm, menuUrl);
            return false;
        }

        // active css 변경
        /*
        $(".conLeft li").removeClass('on'); // 전체 <li> off
        $(".conLeft ul[id]").each(function(){
            if ($(this).attr("id") != menuId.substring(0,7)) { // 클릭한 메뉴와 다른 2레벨메뉴는 닫음
                $(this).toggle(100);
            }
        });
        */
        $(".conLeft li:not(:has('ul'))").removeClass('on'); // leaf 인 <li> off

        $this.parent('li').addClass('on'); // 자기자신 <li> on
        $("a[data-menu-id="+menuId.substring(0,7)+"]").parent("li").addClass('on'); // 3레벨일경우 2레벨 <li> on

        cf_contentLoad(menuUrl, menuId, menuNm);

    } else {
        console.log('폴더 clicked');

        let $ul = $this.parent('li').find('ul'); // 하위메뉴

        $ul.toggle(100);
        $this.parent('li').toggleClass("on");
    }
}

/*****************************************************
 * 화면 우클릭 제한
 ******************************************************/
function cf_preventMouseRightClick() {
    $(document).on('contextmenu', function() { return false; });
}

/*****************************************************
 * CKEditor 읽기전용모드
 ******************************************************/
 /** 
function cf_ckeditorReadonly(objName, width, height) {
    CKEDITOR.on("instanceReady", function(){
        let myEditor = CKEDITOR.instances[objName];
        myEditor.setReadOnly(true);
        if (width && height) {
            myEditor.resize(width, height);
        }
        $(".cke_top, .cke_bottom", $("#cke_"+objName)).remove(); // 툴바, 하단바 제거
    });
}
*/

/*****************************************************
 * PDF Viewer Open (iframe)
 * 누락 function 추가 (com 기준)
 ******************************************************/
function cf_embedPdf(iframeId, fileUrl) {
    let pdfViewerUrl = contextPath + "/resources/js/thirdparty/pdfjs/viewer.html"; // PDF Viewer

    pdfViewerUrl += "?file=" + encodeURIComponent(fileUrl); // pdf 파일URL

    $("#"+iframeId).attr("src", pdfViewerUrl);
}

/*****************************************************
 * PDF Viewer Open
 ******************************************************/
function cf_openPdf(fileInfo) {
    let base = contextPath + "/resources/js/thirdparty/pdfjs/viewer.html";

    var url = base;

    var param = {
        popupName : "PDF_VIEWER", // 팝업명(필수)
        file      : fileInfo,        // 파라미터
        callback  : "" // 부모창의 Callback 함수명
    };
    var option = {
        width     : "600",
        height    : "450"
    };

    cf_popup(url, param, option); // 팝업을 띄운다
}


function cf_HpcmPopup(menuId) {

    var url = contextPath + "/mip/com/admin/hpcm/selectHpcmManagement.do";

    var param = {
        popupName : "HELP_POPUP", // 팝업명(필수)
        menuId      : menuId,        // 파라미터
        callback  : "" // 부모창의 Callback 함수명
    };
    var option = {
        width     : "700",
        height    : "800"
    };

    cf_popup(url, param, option); // 팝업을 띄운다
}