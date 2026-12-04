<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageFinExpenseSession.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleFinance.FinExpenseSession.pageFinExpenseSession" %>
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

        .panel {
            border-radius: 3px;
            border: 0;
            box-shadow: none !important;
            margin-bottom: 20px;
            margin-left: 20px;
            margin-right: 20px;
        }
        /*.dx-popup-wrapper > .dx-overlay-content {
            top: 35px !important;
        }*/
         .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

         /* ==== GRID WRAPPER (Glassmorphism) ==== */
#gridContainer {
    background: rgba(255, 255, 255, 0.7);
    border-radius: 20px;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    margin: 20px;
    padding: 5px;
    border: 1px solid rgba(255,255,255,0.4);
}

/* ==== HEADER (soft neon) ==== */
.dx-datagrid-headers .dx-row {
    background: #337ab7;
    color: #fff !important;
    font-weight: 700;
    font-size: 14px;
    text-transform: none;
    letter-spacing: 0.6px;
}
.dx-datagrid-headers .dx-datagrid-text-content {
    padding: 14px;
}

/* ==== ROWS (soft cards) ==== */
.dx-datagrid-rowsview .dx-row {
    border-bottom: none !important;
    margin: 6px;
    border-radius: 12px;
    background: rgba(255,255,255,0.8);
    box-shadow: inset 2px 2px 6px rgba(0,0,0,0.08),
                inset -2px -2px 6px rgba(255,255,255,0.7);
}
.dx-datagrid-rowsview .dx-row:hover {
    background: rgba(236, 254, 255, 0.9) !important;
    box-shadow: 0 4px 12px rgba(59,130,246,0.2);
    transform: translateY(-2px);
    transition: all 0.25s ease;
}

/* ==== SELECTED ROW ==== */
.dx-datagrid-rowsview .dx-selection {
    background: linear-gradient(90deg, #6366f1, #3b82f6) !important;
    color: #fff !important;
    font-weight: 600;
    border-radius: 12px;
}

/* ==== CELL TEXT ==== */
.dx-datagrid-rowsview .dx-datagrid-text-content {
    padding: 12px;
    font-size: 13px;
    color: #1f2937;
}

/* ==== BADGE STYLE (pill neon) ==== */
.badge {
    display: inline-block;
    padding: 5px 14px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    color: #fff;
    box-shadow: 0 2px 6px rgba(0,0,0,0.2);
}
.badge-blue { background: #3b82f6; }
.badge-green { background: #10b981; }
.badge-pink { background: #ec4899; }

/* ==== ACTION BUTTONS (floating icons) ==== */
.action-btn {
    border: none;
    background: rgba(255,255,255,0.8);
    margin: 0 6px;
    cursor: pointer;
    font-size: 18px;
    padding: 8px;
    border-radius: 50%;
    box-shadow: 2px 2px 5px rgba(0,0,0,0.15),
                -2px -2px 5px rgba(255,255,255,0.9);
    transition: all 0.2s;
}
.action-btn:hover {
    transform: scale(1.15);
}
.action-btn.view { color: #3b82f6; }
.action-btn.edit { color: #10b981; }
.action-btn.delete { color: #ef4444; }

/* ==== TOOLBAR (floating bar) ==== */
.dx-toolbar {
    background: transparent;
    border-bottom: none;
    margin-bottom: 10px;
}
.dx-datagrid-search-panel {
    border-radius: 20px !important;
    border: 1px solid #e5e7eb !important;
    padding-left: 10px !important;
    font-size: 13px;
    background: rgba(255,255,255,0.8);
}

    </style>
</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>      
    <li><a href="#">Expense Sessions</a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewRequest();return false;">
            <i class="btn-label ion-plus-round"></i>
            <span class="bold">New record</span>
            </button>
        </li>
        <li>
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" onclick="Refresh();return false;">
                <i class="btn-label ion-refresh"></i>
                <span class="bold" data-translate="_reflesh">Refresh</span>
            </button>
        </li>
    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
  
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel" style="padding-top: 15px;">
            <%--    <div class="panel-body">--%>
            <div class="panel">
                <div class="tabs-container" id="tab-main">
                    <!--Panel heading-->
                    <div class="panel-heading" style="display: none;">
                        <div class="panel-control">
                            <ul class="nav nav-tabs">
                                <li class="tab-menu" id="tab_list_menu"><a href="#tab-list" data-toggle="tab"><span data-translate="_Listing">Listing</span><span class="pull-right badge badge-primary list_count">0</span></a></li>
                                <li class="tab-menu" id="tab_search_menu"><a href="#tab-search" data-toggle="tab"><span class="_search" data-translate="_search">Search</span></a></li>
                            </ul>
                        </div>

                    </div>
                    <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                    <!--Panel body-->
                    <div class="panel-body">
                        <div class="tab-content col-md-12">
                            <div class="tab-pane fade in " id="tab-list" style="min-height: 700px;">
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
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>

    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageFinExpenseSession.js?v="+DateTime.Now)%>'></script>
</asp:Content>

