$('title').html(get_current_organization_title() + "Stock Balance List");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_balance').addClass('active-link');
$('#hf_selected_id').val($.cookie('advanced_list_search'));
function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/sale_report_byservice');
    }
    else {
        window.close();
    }

}