<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_System.master" AutoEventWireup="true" CodeBehind="pageSystemUserRoleDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystemSingle.SysUserRole.pageSystemUserRoleDetail" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
     <link href='<%= ResolveUrl("../../../plugins/jstree/themes/default/style.css")%>' rel="stylesheet" />
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">

     <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveUserRole();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
       <%-- <li>
            <button style="display: block;" class="btn  btn-dark   btn-rounded btn-labeled usercontrol_delete" type="button" onclick="DeleteRecordConfirmation();return false;">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete</span></button></li>--%>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new"></span></button></li>
        <%--<li>
            <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled" type="button" onclick="RefreshItem();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close"></span></button></li>

    </ol>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
     <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><i class="ion-person-stalker"></i>User Role</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="roles">User Role</a></li>
        <li class="active">User Role Detail Form</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">

    <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                <div class="modal-body">
                    <div class="col-md-12">
                        <form id="form" class="form-horizontal">
                            <div class="panel">
                                <div class="panel-body">
                                    <input type="hidden" id="tb_id" value="" />
                                    <div class="form-group">
                                        <label for="tb_name" class="col-md-2 control-label"><mark>Role Name</mark></label>
                                        <div class="col-md-4">
                                            <input type="text" class="form-control" id="tb_name" placeholder="Role Name" data-parsley-required-message='Please Enter the Role Name' required>
                                        </div>
                                        <label for="tb_code" class="col-md-2 control-label"><mark>Role Code</mark></label>
                                        <div class="col-md-4">
                                            <input type="text" class="form-control" id="tb_code" placeholder="Role Code" data-parsley-required-message='Please Enter the Role Code'  required>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="panel">
                                <div class="panel-body">
                                    <div class="form-group">
                                    <%--For Menu List--%>
                            <div class="col-md-5 ">
                                <label for="tb_code" class="  label  label-danger"><i class="fa fa-file"></i> Menu Permisssion</label><br />
                                <table style="display: none">
                                    <tbody id="template_menu_row">
                                        <tr style="cursor: pointer;">
                                            <td>[MenuName]</td>
                                             <td><input type="checkbox" class="form-control" style="height:15px;" onchange="SetMenuRoles('[SysMenuID]','view',this);return false;" [is_view_checked]/></td>
                                        </tr>
                                    </tbody>
                                </table>
                                <div class="table-responsive">
                                    <table class="table table-striped table-hover  table-bordered" id="panel_menu_list">
                                        <thead>
                                            <tr>
                                                <th>Menu Name</th>
                                                <th>View</th>
                                            </tr>
                                        </thead>
                                        <tbody id="table_menu_list">
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <%--For Program List--%>
                        <div class="col-md-7">
                            <label for="tb_code" class="  label  label-danger"><i class="fa fa-file"></i> Program Permisssion</label><br />
                                <table style="display: none">
                                    <tbody id="template_item_row">
                                        <tr style="cursor: pointer;">
                                            <td>[ProgramName]</td>
                                             <td><input type="checkbox" class="form-control" style="height:15px;"  onchange="SetProgramRoles('[ProgramID]','create',this);return false;" [is_create_checked]/></td>
                                             <td><input type="checkbox" class="form-control" style="height:15px;" onchange="SetProgramRoles('[ProgramID]','view',this);return false;" [is_view_checked]/></td>
                                             <td><input type="checkbox" class="form-control" style="height:15px;" onchange="SetProgramRoles('[ProgramID]','update',this);return false;" [is_update_checked] /></td>
                                            <td><input type="checkbox" class="form-control" style="height:15px;" onchange="SetProgramRoles('[ProgramID]','delete',this);return false;" [is_delete_checked]/></td>
                                          <%--    <td><input type="checkbox" class="form-control"  onchange="SetProgramRoles('[ProgramID]','decision',this);return false;" [is_allowdecision_checked] /></td>
                                            <td><input type="checkbox" class="form-control"  onchange="SetProgramRoles('[ProgramID]','alldepartment',this);return false;" [is_allowalldepartment_checked]/></td>--%>
                                                 
                                        </tr>
                                    </tbody>
                                </table>
                                <div class="table-responsive">
                                    <table class="table table-striped table-hover  table-bordered" id="panel_item_list">
                                        <thead>
                                            <tr>
                                                <th>Program Name</th>
                                                <th>Create</th>
                                                <th>View</th>
                                                <th>Update</th>
                                                <th>Delete</th>
                                                <%--<th>Decision</th>
                                                <th>AllDepartment</th>--%>
                                            </tr>
                                        </thead>
                                        <tbody id="table_item_list">
                                        </tbody>
                                    </table>
                                </div>
                        </div>

                                    </div>
                                </div>
                            </div>
                                <div class="form-group" style="display:none;">
                                    <div id='menu-template' style="display: none;">
                                        <div class="col-md-3">
                                            <div class="checkbox pad-btm text-left">
                                                <input id="ch_menu_[MenuID]" class="magic-checkbox" value="[MenuID]" type="checkbox">
                                                <label for="ch_menu_[MenuID]">[MenuName]</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div style="display:none;">
                                        <label for="tb_name" class="col-md-2 control-label">Menu List</label></div>
                                    <div style="display:none;">
                                        <%--//10--%>
                                        <div id='menu-list' style="height: 200px; border: 1px solid silver; overflow-y: scroll;">
                                        </div>

                                    </div>
                                </div>
                                <div class="form-group" style="display:none;">
                                    <label for="tb_code" class="col-md-2 control-label">Menu List</label>
                                    <div class="col-md-10 panel-body" style="height: 500px; overflow-y: scroll;" id="treeview_room">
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
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
       <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("pageSystemUserRoleDetail.js")%>'></script>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
   
  
        <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="Role Code / Name / Seq" class="form-control" id="tb_single_search">
                <span class="input-group-btn" style="padding-top:1px;">
                    <button class="btn btn-primary" type="button" onclick="do_single_search();return false;">Search</button>
                </span>
            </div>

        </div>
</div>
        <div class="row">
        <div class="col-md-12">
            <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>

        </div>
            </div>
        <div class="row">
             <div class="col-md-12" >
                  
                <button style="display: block; margin-top:10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;" >
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
                 </div>
            </div>
    </div> 
</asp:Content>

