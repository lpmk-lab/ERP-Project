
$(function () {

 

    if (GetURLData('id') != null && GetURLData('id') != "") {
        loadBarCode(GetURLData('id'));
    }
 

});
function get_current_user_id() {
    return $.cookie('userid');
}
function loadBarCode(itemUOMID) {
    DoLog("< Load Barcode : Start ");
     $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/GetAllbarcodeDataJSONbyUOMID",
        data: JSON.stringify({
            uom_id: String(itemUOMID),
            item_id: String(itemUOMID),
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) { 
                var rawData = data.d;
                renderBarcodeReport(rawData);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("< Load Barcode : End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/items');
    }
    else {
        GotoPage('Portal/items');
    }

}
 
function renderBarcodeReport(data) {
    const container = document.getElementById('labelsContainer');
    container.innerHTML = '';
    var dataJson= JSON.parse(data)
    dataJson.forEach((item, index) => {
        // Create Card Element
        const card = document.createElement('div');
        card.className = 'barcode-card';

        // Set Inner Template
        card.innerHTML = `
          <div class="item-title">${item.ItemName}</div>
          <div class="item-meta">Code: ${item.ItemNo} | UOM: ${item.UomLabel}</div>
          <svg id="barcode-${index}" class="barcode-svg"></svg>
        `;

        container.appendChild(card);

        // Generate Barcode SVG using CODE128
        JsBarcode(`#barcode-${index}`, item.BarcodeNo, {
            format: "CODE128",
            width: 1.8,
            height: 50,
            fontSize: 13,
            margin: 0,
            displayValue: true
        });
    });
}

// Run Renderer
