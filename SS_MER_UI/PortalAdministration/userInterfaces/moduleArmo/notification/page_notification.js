
$('title').html("Notification List");
$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_notification').addClass('active-link');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
Load_notification_List();
function Load_notification_List() {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Notification.asmx/GetAllNotificationJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                BindNotificationTable(data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function BindNotificationTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gc_notification").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "NotificationID",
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
            //alert("Hi");
            SaveNotification('', e.data["Date"], e.data["UserName"], e.data["Title"], e.data["Contents"], e.data["IsDelete"]);
            Load_notification_List();

        },
        onRowUpdating: function (e) {

            var _newscategoryName = e.oldData["CategoryName"]; if (e.newData["CategoryName"] != null) _newscategoryName = e.newData["CategoryName"];
            var _categoryValue = e.oldData["CategoryValue"]; if (e.newData["CategoryValue"] != null) _categoryValue = e.newData["CategoryValue"];
            var _remark = e.oldData["Remark"]; if (e.newData["Remark"] != null) _remark = e.newData["Remark"];
            SaveNotification(e.oldData["NewCategoryID"], _newscategoryName, _categoryValue, _remark);
        },
        onRowRemoved: function (e) {

            DeleteNewsCategory(e.data.NewCategoryID);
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
        columns: NewsCategoryColumns,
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

var NewsCategoryColumns = [];
function Build_ColumnHeader() {
    NewsCategoryColumns = [

        {
            dataField: "CategoryName",
            caption: "Category Name",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]

        },
        {
            dataField: "CategoryValue",
            caption: "Category Value",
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



function SaveNewsCategory(newscategoryid, newscategoryName, categoryValue, Remark) {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_News_Category.asmx/SaveNewsCategory",
        data: "{ " +
            "'news_category_id':'" + newscategoryid + "' " +
            ",'category_name':'" + newscategoryName + "' " +
            ",'category_value':'" + categoryValue + "' " +
            ",'remark':'" + Remark + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                Load_newscategory_List();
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

function DeleteNewsCategory(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_News_Category.asmx/DeleteNewsCategory",
        data: "{ " +
            "'news_category_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == 'Success') {
                Load_newscategory_List();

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

