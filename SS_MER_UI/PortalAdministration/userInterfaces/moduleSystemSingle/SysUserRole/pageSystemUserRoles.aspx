<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_System.master" AutoEventWireup="true" CodeBehind="pageSystemUserRoles.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystemSingle.SysUserRole.pageSystemUserRoles" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">    
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
         .customClass {
       height: 300px !important;
}

    </style>
  
</asp:Content>
<asp:Content ID="Content7" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewRequest();return false;">
                <i class="btn-label ion-plus-round"></i>
                <span class="bold">New record</span></button></li>
        <li>
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" onclick="Refresh();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>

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
        <li><a href="programGroups">User Role</a></li>
        <li class="active">User Role List Form</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">

     <div id="page-content">

        <div class="panel" style="padding-top:15px;">
           <%-- <div class="panel-body">--%>

                  <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel heading-->
                        <div class="panel-heading" style="display:none;">
                            <div class="panel-control">
                                <ul class="nav nav-tabs">
                                    <li class="tab-menu" id="tab_list_menu"><a href="#tab-list" data-toggle="tab">စာရင်းချုပ် <span class="pull-right badge badge-primary list_count">0</span></a></li>
                                    <li class="tab-menu" id="tab_search_menu"><a href="#tab-search" data-toggle="tab">ရှာဖွေရန်</a></li>
                                </ul>
                            </div>
                           
                        </div>
                       
                        <!--Panel body-->
                        <div class="panel-body">
                            <div class="tab-content">
                                <div class="tab-pane fade in " id="tab-list" style="min-height:700px;">

                                   
                                    <div class="dx-viewport demo-container" id="panel_list_background" style="min-height: 300px;">
                                        <div id="gridContainer"></div>
                                        <div class="options">

                                            <div class="option">
                                                <div id="autoExpand"></div>
                                            </div>
                                        </div>
                                    </div>

                                

                                </div>



                                                           </div>
                        </div>
                    </div>


                </div>

               
       <%--     </div>--%>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%= ResolveUrl("pageSystemUserRoles.js")%>'></script>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="cph_slider_general_bar" runat="server">

      <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="ProgramGroup Code / Name / Seq" class="form-control" id="tb_single_search">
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
