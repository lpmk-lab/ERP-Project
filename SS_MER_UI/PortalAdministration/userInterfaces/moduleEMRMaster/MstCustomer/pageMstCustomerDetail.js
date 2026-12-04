//#region Module Description
/*
  *Module Name         : Customer Form
  *Date of creation    :13/10/2021
  *Author              :La Pyae Min Khant

  *Summary of module
  

  *Functions in module


    <!--  Functions for Customer Form --!>
    13.delcDxAndEventsForCustomer()
    14.loadNewCustomerForm()
    15.getCustomer(id)
    16.saveRecordValidationCustomerForm()
    17.saveCustomer()
    18.deleteCustomerRecordComfirmation()
    19. deleteCustomer()
    20.goToLog()
    21.closeURL()
    22. doSingleSearch()


    <!--  Functions for key shortcut  --!>
    46.KeyBoardSaveEvent()
    47.KeyBoardRefreshEvent()
    48.KeyBoardNewEvent()

//#endregion 


var CurrentSearchPopupControl = '';



/* Variables for Customer*/
var DOB_DxDateBox = "";
var DOB_Date = convertDate(new Date());
var $dobDateBox = $("#dtp_dob_on");

var $CustomerID = $("#tb_id");
var $customerName = $("#tb_name");
var $creditLimit = $("#tb_creditLimit");
var $customerNo = $("#tb_code");
var $customerDesc = $("#tb_des");
var $customerPerson = $("#tb_person");
var $customerMail = $("#tb_mail");
var $customerInfo = $("#tb_info");
var $recordCreatedInfo = $("#lbl_created");
var $recordModifiedInfo = $("#lbl_modified");
var $customerForm = $('#Customer_Form_detail');
var $customerFormPanel = $("#Customer_Form_Panel");
var $saveCustomerBtn = $("#saveCustomer_Btn");
var $newCustomerBtn = $("#newCustomer_Btn");
var $closeURLBtn = $("#closeUrl_Btn");
var $deleteCustomerBtn = $("#btn_delete_record");
var $viewLogBtn = $("#btn_view_log");
var $searchSingleInput = $("#tb_single_search");
var $searchSingleBtn = $("#btn_Research");
var $nrc_no = $("#tb_nrc");
var $occuption = $("#tb_occupation");
var $male = $("#male");
var $female = $("#female");

var $YPL = $("#tb_YPL");
var $KPL = $("#tb_KPL");
var $TPL = $("#tb_TPL");
var $BPL = $("#tb_BPL");
var $PK= $("#tb_PK");
var $KK = $("#tb_KK");
var $SYK = $("#tb_SYK");
var $LPPL = $("#tb_LPPL");
var $LPYH = $("#tb_LPYH");
var $YHNKAK = $("#tb_YHNKAK");
var $KMAS = $("#tb_KMAS");
var $DMK = $("#tb_DMK");
var $TAM = $("#tb_TAM");
var $JPL = $("#tb_JPL");
var $LMPL = $("#tb_LMPL");
var $LST = $("#tb_LST");
var $LAW = $("#tb_LAW");
var $LPMK = $("#tb_LPMK");
var $APBM = $("#tb_APBM");
var $STH = $("#tb_STH");
var $GSMK= $("#tb_GSMK");

$(function () {
    $('title').html(get_current_organization_title() + "Customer Detail");
    $('#menu_emr').addClass('active-sub');
    $('#menu_emr_group').addClass('in');
    $('#menu_customer').addClass('active-link');
    AutoScrollToGroupMenu('menu_customer');

    checkedSinglePage();

    delcDxForMRDate();
    delcDxAndEventsForCustomer();
   

    if (GetURLData('id') != null && GetURLData('id') != "") {
        getCustomer(GetURLData('id'));
      
    }
    else {
        loadNewCustomerForm();
    }
});

//#region Functions for Customer
//#region Functions for Material Request Date

/* Description : Declaration dev express function for Material Request(MR) date */
function delcDxForMRDate() {
    
    DOB_DxDateBox = $dobDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        max: new Date(),
        onValueChanged: function (data) {
            DOB_Date = convertDate(DOB_DxDateBox.option('value'));
        }
    }).dxDateBox('instance');
}

//#region Functions for Customer Form

/* Description : Declaration dev express functions for Customer Form */
function delcDxAndEventsForCustomer() {

    $saveCustomerBtn.on('click', checkPhNo);
    $newCustomerBtn.on('click', loadNewCustomerForm);
    $closeURLBtn.on('click', closeURL);
    $deleteCustomerBtn.on('click', deleteCustomerRecordComfirmation);
    $viewLogBtn.on('click', goToLog);
    $searchSingleBtn.on('click', doSingleSearch);
}

/* Description : Loading new Customer(MR) Form */
function loadNewCustomerForm() {
    $('title').html(get_current_organization_title() + "Customer Detail");
    Pace.start();
    $('.parsley-errors-list').hide();
    $customerName.focus();
    $dobDateBox.dxDateBox({
        value: new Date()
    });
    $CustomerID.val("");
    $customerName.val("");
    $creditLimit.val("0");
    $customerNo.val("");

    $("#tb_cusno").html("");
    $("#tb_cusno_bredcrud").css("display", "none");

    $customerDesc.val("");
    $customerPerson.val("");
    $customerMail.val("");
    $customerInfo.val("");

    $YPL.val("");
    $KPL.val("");
    $TPL.val("");
    $BPL.val("");
    $PK.val("");
    $KK.val("");
    $SYK.val("");
    $LPPL.val("");
    $LPYH.val("");
    $YHNKAK.val("");
    $KMAS.val("");
    $DMK.val("");
    $TAM.val("");
    $JPL.val("");
    $LMPL.val("");
    $LST.val("");
    $LAW.val("");
    $LPMK.val("");
    $APBM.val("");
    $STH.val("");
    $GSMK.val("");   

    $nrc_no.val("");
    $occuption.val("");
    $recordCreatedInfo.text("");
    $recordModifiedInfo.text("");
    $deleteCustomerBtn.attr('disabled', 'disabled');
    $saveCustomerBtn.removeAttr('disabled');
    $deleteCustomerBtn.removeAttr('disabled');
    window.history.replaceState({}, document.title, "mst_patient");
    Load_List('');
}

/* Description : Getting detail information of selected Customer ID
 * Parameter   : id (Customer ID)
 * Return      : Json object of selected Customer Record */
function getCustomer(id) {
    DoLog("<--Get Customer Info :: Start");
    $customerFormPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/GetCustomer",
        data: JSON.stringify({
            Customer_id: id,
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                Load_List(data.d["CustomerID"]);
                $CustomerID.val(data.d["CustomerID"]);
                $customerName.val(data.d["CustomerName"]);
                $creditLimit.val(NumberWithCommas(data.d["CreditLimit"]));
                $customerNo.val(data.d["CustomerCode"]);
                $('title').html(data.d["CustomerCode"] + " | Customer Detail");
                $("#tb_cusno").html(data.d["CustomerCode"]);
                $("#tb_cusno_bredcrud").css("display", "block");

                if (data.d["Gender"] == "1")
                    $male.attr("checked", true);
                else
                    $female.attr("checked", true);

                $customerDesc.val(data.d["Description"]);
                $customerPerson.val(data.d["ContactPerson"]);
                $customerMail.val(data.d["Email"]);
                $customerInfo.val(data.d["ContactInfo"]);
                //$YPL.val(data.d["YPL"]);
                //$KPL.val(data.d["KPL"]);
                //$TPL.val(data.d["TPL"]);
                //$BPL.val(data.d["BPL"]);
                //$PK.val(data.d["PK"]);
                //$KK.val(data.d["KK"]);
                //$SYK.val(data.d["SYK"]);
                //$LPPL.val(data.d["LPPL"]);
                //$LPYH.val(data.d["LPYH"]);
                //$YHNKAK.val(data.d["YHNKAK"]);
                //$KMAS.val(data.d["KMAS"]);
                //$DMK.val(data.d["DMK"]);
                //$TAM.val(data.d["TAM"]);
                //$JPL.val(data.d["JPL"]);
                //$LMPL.val(data.d["LMPL"]);
                //$LST.val(data.d["LST"]);
                //$LAW.val(data.d["LAW"]);
                //$LPMK.val(data.d["LPMK"]);
                //$APBM.val(data.d["APBM"]);
                //$STH.val(data.d["STH"]);
                //$GSMK.val(data.d["GSMK"]);
                $nrc_no.val(data.d["NRCNo"]);
                $occuption.val(data.d["Occupation"]);

                var DOB_Date = new Date(JsonDateToFormat(data.d["DOB"]));
                if (data.d["DOB"] == null) {
                    $dobDateBox.dxDateBox({
                        value: new Date()
                    });
                }
                else {
                    $dobDateBox.dxDateBox({
                        value: DOB_Date
                    });
                }
                $recordCreatedInfo.text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $recordModifiedInfo.text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            $customerFormPanel.loading('stop');
            DoLog("<--Get Customer Info :: End");
        },
        error: function (xhr, msg) {
            $customerFormPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Saving data of Material Record Form
 * Return      : Return saving result string , Customer ID and No. */
function saveRecordValidationMRForm() {
    var parsleyForm = $customerForm.parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}

var notDuplicate = true;
function checkPhNo() {
    if ($CustomerID.val() == "") {
        DoLog("<-- Check PhoNo :: Start");
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/checkPhoNo",
            data: JSON.stringify({
                PhoNo: $customerPerson.val(),
                user_id: get_current_user_id(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString() == "True") {
                    saveCustomer();
                }
                else {
                    //$.confirm('<h4 style="text-align: center;">One question?</h4> </br>Phone Number is duplicated </br> Are you sure want to continue?', function (a) {
                    //    if (a) {
                    //        saveCustomer();
                    //    }
                    //});
                    //ShowConfirmationForSAve("Phone Number is duplicated </br> Are you sure want to continue?", "saveCustomer");
                    ShowConfirmation("Phone Number is duplicated but are you sure you want to continue?", "saveCustomer");
                }

                DoLog("<-- Check PhoNo :: End");
            },
            error: function (xhr, msg) {
                $customerFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
    else {
        saveCustomer();
    }
}
function saveCustomer() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {

        DoLog("<-- Save Customer Form :: Start");
        var male = "Male";
        var radioValue = $("input[name='rdo']:checked").val();
        if (radioValue == "male") male = "Male";
        else if (radioValue == "female") male = "Female";
        if (saveRecordValidationMRForm() == false)
            return;

        $customerFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/SaveCustomer",
            data: JSON.stringify({
                Customer_id: $CustomerID.val(),
                user_id: get_current_user_id(),
                Customer_code: $customerNo.val(),
                Customer_name: $customerName.val(),
                email: $customerMail.val(),
                contact_info: $customerInfo.val(),
                contact_person: $customerPerson.val(),
                source: "",
                description: $customerDesc.val(),
                dob: DOB_Date,
                nrc_no: $nrc_no.val(),
                occuption: $occuption.val(),
                gender: male,
                creditLimit: $creditLimit.val(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    $CustomerID.val(data.d.toString().split('~')[1]);
                    $customerNo.val(data.d.toString().split('~')[2]);

                    $("#tb_cusno").html(data.d.toString().split('~')[2]);
                    $("#tb_cusno_bredcrud").css("display", "block");

                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);

                    $deleteCustomerBtn.removeAttr('disabled');
                    getCustomer($CustomerID.val());
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }

                $customerFormPanel.loading('stop');
                DoLog("<-- Save Customer Form :: End");
            },
            error: function (xhr, msg) {
                $customerFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Deleting data of selected Customer 
 * Return      : Return deleting result string */
function deleteCustomerRecordComfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deleteCustomer");
}
function deleteCustomer() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Customer Record :: Start");

        $customerFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/DeleteCustomer",
            data: JSON.stringify({
                Customer_id: $CustomerID.val(),
                user_id: get_current_user_id(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Deleted.");
                    loadNewCustomerForm();
                }
                else if (data.d.indexOf("Permission") != -1) {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                $customerFormPanel.loading('stop');
                DoLog("<-- Delete Customer Record :: End");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

function Load_List(patient_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $('#panel_list_background').loading();
        //#region Search History  #2
        //#endregion
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/GetAllInvoiceByPatientJSON",
            data: "{ " +
                "'RequestID':'" + get_current_user_id() + "' " +
                ",'patient_id':'" + patient_id + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    BindTable(data.d);
                    //console.log("return_data", data.d);
                    $('#panel_list_background').loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}
/*Build Column Show the Visit Data
  */

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "InvoiceDate",
            caption: "Invoice Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        },
        {
            dataField: "BranchName",
            caption: "Branch",
            cssClass: 'cls'

        },
        {
            dataField: "InvoiceType",
            caption: "Invoice Type",
            cssClass: 'cls',
            groupIndex: 0,

        },
        {
            dataField: "InvoiceNo",
            caption: "Invoice No",
            cssClass: 'cls'
        },
        {
            dataField: "PatientSubName",
            caption: "Customer Name",
            cssClass: 'cls'
        },
        {
            dataField: "CustomerCode",
            caption: "Customer Code",
            cssClass: 'cls'
        },
        {
            dataField: "TotalCost",
            caption: "Total Cost	",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,

        },

        //{
        //    dataField: "SaleReturn",
        //    caption: "Sale Return	",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false

        //},
        //{
        //    dataField: "TotalCostAfterSaleReturn",
        //    caption: "Total Cost After Sale Return",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false

        //},
        //{
        //    dataField: "DiscountPercent",
        //    caption: "Disc(%)	",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false

        //},
        {
            dataField: "InvoicePayment",
            caption: "Payment",
            cssClass: 'cls'
        },
        {
            dataField: "Balance",
            caption: "Remain",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },
        {
            dataField: "Status",
            caption: "Status",
            cssClass: 'cls',
        },
        {
            dataField: "CreatedByCode",
            caption: "Sale Person",
            cssClass: 'cls'

        },

        //Quick View Feature Button
        {
            alignment: 'center',
            fixed: true,
            fixedPosition: 'right',
            cellTemplate: function (container, options) {
                if (options.data.InvoiceType === "Pharmacy") {
                    AddQuickViewToList(container, "pharmacy_invoice", options.data.InvoiceID, false, false, true);
                }
                else if (options.data.InvoiceType === "Glasses") {
                    AddQuickViewToList(container, "glasses_invoice", options.data.InvoiceID, false, false, true);
                }
                else if (options.data.InvoiceType === "In Patient Invoice") {
                    AddQuickViewToList(container, "inpatient_invoice", options.data.InvoiceID, false, false, true);
                }
                else if (options.data.InvoiceType === "Clinic Invoice") {
                    AddQuickViewToList(container, "clinic_invoice", options.data.InvoiceID, false, false, true);
                }
                else {
                    ShowErrorBoxMessage("Sorry! Something is wrong cannot view this invoice.")
                }

            },

            width: 60,
        }
    ];
}

function BindTable(data) {
    Build_ColumnHeader();

    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        showRowLines: true,
        focusedRowEnabled: true,
        height: GetHeightOfWindow(),
        keyExpr: "InvoiceID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Invoice List",
            allowExportSelectedData: false
        },
        filterRow: { visible: false },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        rowAlternationEnabled: false,
        columnMinWidth: 50,
        columnAutoWidth: true,

        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: false,
            visible: false
        },
        scrolling: {
            mode: "virtual"
        },
        summary: {
            totalItems: [{
                column: "InvoiceDate",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            },
            {
                column: "TotalCost",
                summaryType: "sum",
                valueFormat: " #,###,##0.##",
                displayFormat: " Total Cost: {0}"
            },
            {
                column: "TotalDiscount",
                summaryType: "sum",
                valueFormat: " #,###,##0.##",
                displayFormat: " {0}"
            },
            {
                column: "InvoicePayment",
                summaryType: "sum",
                valueFormat: " #,###,##0.##",
                displayFormat: " {0}"
            },
            {
                column: "Balance",
                summaryType: "sum",
                valueFormat: " #,###,##0.##",
                displayFormat: " {0}"
            },
            {
                column: "TotalCostAfterSaleReturn",
                summaryType: "sum",
                valueFormat: " #,###,##0.##",
                displayFormat: " Total Cost: {0}"
            }]
        },

        paging: {
            pageSize: 20
        },
        columnChooser: {
            enabled: true,
            mode: "select"
        },

        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: true
        },
        groupPanel: {
            visible: true
        },
        editing: {
            mode: 'row'
        },
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                //GoInvoiceDetail(data.InvoiceID);
                //dataGrid.clearSelection();
            }
        },
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.Status == 'Pending') {
                e.rowElement.css('background', '#e4d45e');

            }
            else if (e.rowType == 'data' && e.data.Status == 'Completed') {
                e.rowElement.css('background', '#0AA344');
                e.rowElement.css('color', 'white');
            }
        }
    }).dxDataGrid("instance");


    //$("#autoExpand").dxCheckBox({
    //    value: true,
    //    text: "Expand All Groups",
    //    onValueChanged: function (data) {
    //        dataGrid.option("grouping.autoExpandAll", data.value);

    //    }
    //});
}


/* Description : Viewing changing log of selected Material Record  */
function goToLog() {
    if ($CustomerID.val() == "") {
        window.open('logs?id=', '_blank');
    }
    else {
        window.open('logs?id=' + $CustomerID.val(), '_blank');
    }
}

/* Description : Closeing current url and go to list  */
function closeURL() {
    GotoPage('Portal/mst_patients');
}

/* Description : Searching data with text in searching text box
 * Return      : Return ID of Customer of searching text */
function doSingleSearch() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Search single record :: Start");

        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/do_single_search",
            data: JSON.stringify({
                search_text: $searchSingleInput.val(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    getCustomer(data.d.toString().split('~')[1]);
                    ShowSuccessMessage("Found.");
                }
                else {
                    ShowErrorMessage(data.d.toString().split('~')[1]);
                }
                DoLog("<-- Search single record :: End");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

//#endregion

//#endregion

//#region Common Function

function convertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

//#endregion
//#region Functions for key shortcut

function KeyBoardSaveEvent() {
    checkPhNo();
}

function KeyBoardRefreshEvent() {
    getCustomer($CustomerID.val());
}

function KeyBoardNewEvent() {
    loadNewCustomerForm();
}

//#endregion

