$('title').html(get_current_organization_title() + "Stock In Import Excel");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_stockIn').addClass('active-link');
AutoScrollToGroupMenu('menu_stockIn');

$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

$('.btnOpenView').click(function () {

    $('#panel_list_background').loading();
});
$('.btnImport').click(function () {

    $('#panel_list_background').loading();
});

function OpenExcel() {
    $('#ContentPlaceHolder_Body_ContentPlaceHolder_Body_div_excel_panel').css("display", block);
}
