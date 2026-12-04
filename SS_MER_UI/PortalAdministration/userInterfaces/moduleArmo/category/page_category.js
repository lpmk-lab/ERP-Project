//#region product option  
$('title').html("Check In List");


$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_category').addClass('active-link');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
Load_category_List();
function Load_category_List() {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Category.asmx/GetAllCategoryJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
                      " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                BindCategoryTable(data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function BindCategoryTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gc_category").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "CategroyID",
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

            SaveCategory('', e.data["CategoryName"], e.data["CategoryName_Uni"], e.data["Remark"]);
            Load_category_List();

        }, onRowUpdating: function (e) {

            var _categoryName = e.oldData["CategoryName"]; if (e.newData["CategoryName"] != null) _categoryName = e.newData["CategoryName"];
            var _categoryName_Uni = e.oldData["CategoryName_Uni"]; if (e.newData["CategoryName_Uni"] != null) _categoryName_Uni = e.newData["CategoryName_Uni"];
            var _remark = e.oldData["Remark"]; if (e.newData["Remark"] != null) _remark = e.newData["Remark"];
            SaveCategory(e.oldData["CategroyID"], _categoryName, _categoryName_Uni, _remark);
        },
        onRowRemoved: function (e) {
            delete_category(e.data.CategroyID);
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
        columns: CategoryColumns,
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

var CategoryColumns = [];
function Build_ColumnHeader() {
    CategoryColumns = [

        {
            dataField: "CategoryName",
            caption: "Category Name",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]
           
        },
        {
            dataField: "CategoryName_Uni",
            caption: "Category Name Uni",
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



function SaveCategory(categoryid, categoryName, categoryNameUni, Remark) {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Category.asmx/SaveCategory",
        data: "{ " +
            "'category_id':'" + categoryid + "' " +
            ",'category_name':'" + categoryName + "' " +
            ",'category_name_uni':'" + categoryNameUni + "' " +
            ",'remark':'" + Remark + "' " +
            ",'RequestID':'" + get_current_user_id()  + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                Load_category_List();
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

function delete_category(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Category.asmx/DeleteCategory",
        data: "{ " +
            "'category_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id()  + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == 'Success') {
                Load_category_List();
               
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


//#endregion
