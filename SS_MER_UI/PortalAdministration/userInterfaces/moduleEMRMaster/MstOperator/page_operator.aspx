<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="page_operator.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstOperator.page_operator" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
   <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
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

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewRequest();return false;">
                <i class="btn-label ion-plus-round"></i>
                <span class="bold">New record</span></button></li>
        <li>
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" onclick="Refresh();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>

    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
   <%-- <div id="page-title">
            <ol class="breadcrumb"  style="padding-top: 10px;">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">CRM</a></li>
        <li class="active">Operator List</li>

    </ol>--%>
       <%-- <h1 class="page-header text-overflow"><span class="iconify" data-icon="fa-solid:location-arrow" data-inline="false"></span>&nbsp; Operator </h1>--%>
<%--    </div>--%>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->

    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->


</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="active">Staffs </a></li>
</asp:Content>

<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
     <div id="page-content">
        <div class="panel">
           
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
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
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>

    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("page_operator.js?v="+DateTime.Now)%>'></script>
</asp:Content>