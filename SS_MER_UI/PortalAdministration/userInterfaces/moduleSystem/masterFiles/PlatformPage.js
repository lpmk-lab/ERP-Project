Permission();
//#region permission  #1
function Permission() {
    var allow_PermitPage = $.cookie('programCode');
    var result = allow_PermitPage.toString().split('~');
    for (i = 0; i < result.length; i++) {
        switch (result[i]) {
            case "SYSTEM-SPECIAL":
                $("#system_setting").css('display', 'block');
                break;
        }
    }

}

//#endregion