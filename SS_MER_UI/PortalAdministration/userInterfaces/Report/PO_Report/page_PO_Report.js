$('title').html(get_current_organization_title() + "Purchase Order Report");
$('#menu_finance_data').addClass('active-sub');
$('#menu_finance_data_group').addClass('in');
$('#menu_po_report').addClass('active-link');
$('#hf_selected_id').val($.cookie('advanced_list_search'));
function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/purchase_order_report');
    }
    else {
        window.close();
    }

}