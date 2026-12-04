/* URL and Title of Invoice Page Edit */
$('title').html(get_current_organization_title() + "Sale Report by Invoice Item List");


$('#menu_finance_data').addClass('active-sub');
$('#menu_finance_data_group').addClass('in');
$('#menu_sale_report_byinvoiceItem').addClass('active-link');
$('#hf_selected_id').val($.cookie('advanced_list_search'));
function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/sale_report_byinvoiceitem');
    }
    else {
        window.close();
    }

}