<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_System.master" AutoEventWireup="true" CodeBehind="pageSysSettingDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystemSingle.systemSetting.pageSysSettingDetail" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }
    </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveSetting();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
       <%-- <li>
            <button style="display: none;" class="btn  btn-dark   btn-rounded btn-labeled usercontrol_delete" type="button" onclick="DeleteRecordConfirmation();return false;">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete</span></button>
        </li>
        <li>
            <button style="display: none;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>

        <li>
             <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="Refresh();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_close">Refresh</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
     <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><i class="ion-ribbon-b"></i>&nbsp;Setting</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">SYSTEM Module </a></li>
        <%--<li><a href="syssetting"> Setting </a></li>--%>
        <li class="active">Setting Detail Form</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
      <div class="row">
            <div class="col-md-12">
                 <div class="panel">
                <div class="panel-body">
                    <div class="panel">
                       
                            <div class="tabs-container" id="tab-main">
                                <!--Panel heading-->
                                <div class="panel-heading">
                                    <h4 class="modal-title"><span data-translate="UserDetail"> Setting - Detail Information </span></h4>

                                </div>
                              
                                <div class="panel-body">
                                 
                             <form class="form-horizontal" id="Form_detail">
                                 <input type="hidden" id="tb_id" value="" />

                                 
                                 <div class="form-group">
                                     <label for="tb_name" class="col-md-2 control-label">Software Name </label>

                                     <div class="col-md-2">

                                         <input type="text" class="form-control" id="tb_name" data-parsley-required-message='Please Fill Software Name' required>
                                     </div>
                                     <label for="tb_version" class="col-md-2 control-label">Version </label>

                                     <div class="col-md-2">

                                         <input type="text" class="form-control" id="tb_version" data-parsley-required-message='Please Fill Version' style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" required>
                                     </div>
                                     
                                     </div>
                                 <div class="form-group">
                                     <label for="tb_updatepath" class="col-md-2 control-label">UpdatePath </label>

                                     <div class="col-md-6">

                                         <input type="text" class="form-control" id="tb_updatepath" data-parsley-required-message='Please Fill UpdatePath' required>
                                     </div>
                                     <label for="dp_closedate" class="col-md-2 control-label" data-translate="">CloseDate</label>
                               <div class="col-md-2">
                                     <div class="date" id="dp_closedate" style="width: 100%"></div>
                                </div>
                                 </div>
                                 <div class="form-group">
                                     <label for="tb_backuplocation" class="col-md-2 control-label">DBBackupLocation </label>

                                     <div class="col-md-2">

                                         <input type="text" class="form-control" id="tb_backuplocation" data-parsley-required-message='Please Fill DBBackupLocation' >
                                     </div>
                                     <label for="tb_backupdatabasename" class="col-md-2 control-label">DBBackupDatabaseName </label>

                                     <div class="col-md-2">

                                         <input type="text" class="form-control" id="tb_backupdatabasename" data-parsley-required-message='Please Fill DBBackupDatabaseName' >
                                     </div>
                                     <label for="tb_backupconnection" class="col-md-2 control-label">DBBackupConnectionString </label>

                                     <div class="col-md-2">

                                         <input type="text" class="form-control" id="tb_backupconnection" data-parsley-required-message='Please Fill DBBackupConnectionString' >
                                     </div>
                                 </div>
                                 <div class="form-group">
                                     <label for="tb_backupinitialname" class="col-md-2 control-label">DBBackupInitialName </label>

                                     <div class="col-md-2">

                                         <input type="text" class="form-control" id="tb_backupinitialname" data-parsley-required-message='Please Fill DBBackupInitialName' >
                                     </div>
                                     <label for="tb_warnrow" class="col-md-2 control-label">WarningRowCount </label>

                                     <div class="col-md-2">

                                         <input type="text" class="form-control" id="tb_warnrow" data-parsley-required-message='Please Fill WarningRowCount' style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" >
                                     </div>
                                     <label for="tb_warndbsize" class="col-md-2 control-label">WarningDBSize </label>

                                     <div class="col-md-2">

                                         <input type="text" class="form-control" id="tb_warndbsize" data-parsley-required-message='Please Fill WarningDBSize' style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" >
                                     </div>
                                 </div>
                                 <div class="form-group">
                                     <label for="tb_actualrow" class="col-md-2 control-label">ActualRowCount </label>

                                     <div class="col-md-2">

                                         <input type="text" class="form-control" id="tb_actualrow" data-parsley-required-message='Please Fill ActualRowCount' style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" >
                                     </div>
                                     <label for="tb_actualdbsize" class="col-md-2 control-label">ActualDBSize </label>

                                     <div class="col-md-2">

                                         <input type="text" class="form-control" id="tb_actualdbsize" data-parsley-required-message='Please Fill ActualDBSize' style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" >
                                     </div>

                                     
                                     
                                 </div>

                                 <div class="form-group">
                                     <label for="tb_forceupdate" class="col-md-2 control-label"></label>
                                     <div class="checkbox col-md-2">
                                         <!-- Inline Checkboxes -->
                                         <input id="chk_forceupdate" class="magic-checkbox" type="checkbox">
                                         <label for="chk_forceupdate">ForceUpdate</label>

                                     </div>

                                     <label for="tb_enableupdate" class="col-md-2 control-label"></label>
                                     <div class="checkbox col-md-2">
                                         <!-- Inline Checkboxes -->
                                         <input id="chk_enableupdate" class="magic-checkbox" type="checkbox">
                                         <label for="chk_enableupdate">EnableUpdate</label>

                                     </div>
                                     <label for="tb_dbsize" class="col-md-2 control-label"></label>
                                     <div class="checkbox col-md-2">
                                         <!-- Inline Checkboxes -->
                                         <input id="chk_dbsize" class="magic-checkbox" type="checkbox">
                                         <label for="chk_dbsize">IsDBSizeLimit</label>

                                     </div>
                                 </div>
                                 <div class="form-group">
                                     <label for="tb_rowsize" class="col-md-2 control-label"></label>
                                     <div class="checkbox col-md-2">
                                         <!-- Inline Checkboxes -->
                                         <input id="chk_rowsize" class="magic-checkbox" type="checkbox">
                                         <label for="chk_rowsize">IsRowSizeLimit</label>

                                     </div>

                                     <label for="tb_closedate" class="col-md-2 control-label"></label>
                                     <div class="checkbox col-md-2">
                                         <!-- Inline Checkboxes -->
                                         <input id="chk_closedate" class="magic-checkbox" type="checkbox">
                                         <label for="chk_closedate">IsCloseDateLimit</label>

                                     </div>
                                     <label for="tb_cloudservice" class="col-md-2 control-label"></label>
                                     <div class="checkbox col-md-2">
                                         <!-- Inline Checkboxes -->
                                         <input id="chk_cloudservice" class="magic-checkbox" type="checkbox">
                                         <label for="chk_cloudservice">UseCloudService</label>

                                     </div>
                                 </div>
                                   <div class="form-group">
                                     <label for="tb_excelupload" class="col-md-2 control-label"></label>
                                     <div class="checkbox col-md-2">
                                         <!-- Inline Checkboxes -->
                                         <input id="chk_excelupload" class="magic-checkbox" type="checkbox">
                                         <label for="chk_excelupload">&nbsp;&nbsp;ExcelUpload24HourFormat</label>

                                     </div>
                                       </div>
                                  <div class="form-group">
                          <label for="tb_note" class="col-md-2 control-label"></label>
                             <div class="col-md-9">
                               <small><span id="lbl_created"></span></small>
                                <br />
                              <small><span id="lbl_modified"></span></small>
                              <br />
                              </div>
                          </div>

                      

                         </form>
                         </div>
                         </div>
                        </div>
                  </div>
                
            </div>
            </div>   

        </div>
    </div>
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <%--  <script src='<%=ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachment.js") %>'></script>--%>
    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageSysSettingDetail.js")%>'></script>
</asp:Content>
