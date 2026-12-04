//#region product option  
$('title').html("Market List");


$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_market').addClass('active-link');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
Load_market_List();
function Load_market_List() {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Market.asmx/GetAllMarketJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
                      " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                BindMarketTable(data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function BindMarketTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gc_market").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "MarketID",
        editing: {
            mode: "row",
            allowUpdating: true,
            allowAdding: true,
            allowDeleting: true,
            confirmDelete: false,
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        }, onRowInserting: function (e) {
          
            SaveMarket('', e.data["MarketName"], e.data["MakertName_Uni"], e.data["Remark"]);
            Load_market_List();

        }, onRowUpdating: function (e) {

            var _marketName = e.oldData["MarketName"]; if (e.newData["MarketName"] != null) _marketName = e.newData["MarketName"];
            var _marketName_Uni = e.oldData["MakertName_Uni"]; if (e.newData["MakertName_Uni"] != null) _marketName_Uni = e.newData["MakertName_Uni"];
            var _remark = e.oldData["Remark"]; if (e.newData["Remark"] != null) _remark = e.newData["Remark"];
            SaveMarket(e.oldData["MarketID"], _marketName, _marketName_Uni, _remark);
        },
        onRowRemoved: function (e) {
            delete_market(e.data.MarketID);
        },
        selection: {
            mode: "single"
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 30,
        columnAutoWidth: false,
        columnChooser: {
            enabled: true,
            mode: "select"
        },
        columns: MarketColumns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
       
    }).dxDataGrid("instance");

    $("#autoExpand").dxCheckBox({
        value: true,
        text: "Expand All Groups",
        onValueChanged: function (data) {
            dataGrid.option("grouping.autoExpandAll", data.value);

        }
    });
}

var MarketColumns = [];
function Build_ColumnHeader() {
    MarketColumns = [

        {
            dataField: "MarketName",
            caption: "Market Name",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]
           
        },
        {
            dataField: "MakertName_Uni",
            caption: "Market Name Uni",
            cssClass: 'cls',
            minWidth: 100,
            validationRules: [{ type: "required" }]
        },
        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls',
            minWidth: 100,
        },


    ];
}



function SaveMarket(marketid, marketName, marketNameUni, Remark) {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Market.asmx/SaveMarket",
        data: "{ " +
            "'market_id':'" + marketid + "' " +
            ",'market_name':'" + marketName + "' " +
            ",'market_name_uni':'" + marketNameUni + "' " +
            ",'remark':'" + Remark + "' " +
            ",'RequestID':'" + get_current_user_id()  + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                Load_market_List();
                return true;
            }
            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);

            }

            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            return false;
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            return false;

        }
    });
}

function delete_market(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Market.asmx/DeleteMarket",
        data: "{ " +
            "'market_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id()  + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == 'Success') {
                Load_market_List();
               
            }
            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}



function KeyBoardRefreshEvent() {
    Load_market_List();
}


//#endregion
