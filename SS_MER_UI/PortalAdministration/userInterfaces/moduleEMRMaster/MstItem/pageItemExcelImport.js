$('title').html(get_current_organization_title() +"Product Import Excel");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_item').addClass('active-link');
AutoScrollToGroupMenu('menu_item');


$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
$('#ContentPlaceHolder_Body_ContentPlaceHolder_Body_div_excel_panel').css("display", none);
$('.btnOpenView').click(function () {

    $('#panel_list_background').loading();
});
$('.btnImport').click(function () {

    $('#panel_list_background').loading();
});

function OpenExcel() {
    $('#ContentPlaceHolder_Body_ContentPlaceHolder_Body_div_excel_panel').css("display", block);
}
