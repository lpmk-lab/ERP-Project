<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageStockRequestBalance.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleInventory.stockRequestBalance.pageStockRequestBalance" %>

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

        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }

    </style>
</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Inventory </a></li>
    <li class="BredCrud"><a href="#">> </a></li>      
    <li><a href="#">Stock Request Balance</a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb" style="padding:0px!important;">
        <li>
            <button style="display: none;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewRequest();return false;">
            <i class="btn-label ion-plus-round"></i>
            <span class="bold">New record</span></button>
        </li>
        <li style="margin-top:5px;">
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" onclick="Refresh();return false;">
            <i class="btn-label ion-refresh"></i>
            <span class="bold" data-translate="_reflesh">Refresh</span></button>
        </li>
    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
  
</asp:Content>

<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-6">
                        <div class="dx-viewport demo-container" id="panel_stock_summary_list_background">
                            <div id="gridStockSummaryContainer" style="min-height: 500px; max-height: 500px;"></div>
                        </div>
                        <div class="row" style="margin-top: 10px;">
                            <div class="col-md-6">
                                <div class="date" id="dtp_from_date" style="width: 100%"></div>
                            </div>
                            <div class="col-md-6">
                                <div class="date" id="dtp_to_date" style="width: 100%"></div>
                            </div>
                        </div>
                        <div class="row" style="margin-top: 10px;">
                            <label for="tb_location" class="col-md-2 control-label <%--Tools_Label--%>" id="lbl_sation" style="text-align: left;margin-top:10px;" >Station</label>
                            <div class="col-md-4" id="the_station_form">
                                <div id="lookup_station"></div>
                                <input type="text" id="hf_station_id" data-parsley-required-message='Please Fill Sation.'>
                            </div>
                            <div id="div_station_control_popup" style="display: none;">
                                <div class="btn-group ">
                                    <button class="btn btn-primary" onclick="GoStationDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                    <button class="btn btn-success" onclick="Load_station_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                </div>
                            </div>
                            <label for="tb_location" class="col-md-2 control-label " id="lbl_location" style="text-align: left;margin-top:10px;">Location</label>
                            <div class="col-md-4" id="the_location_form">
                                <div id="lookup_location"></div>
                                <input type="text" id="hf_location_id" data-parsley-required-message='Please Fill Location.'>
                            </div>
                            <div id="div_location_control_popup" style="display: none;">
                                <div class="btn-group ">
                                    <button class="btn btn-primary" onclick="GolocationDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                    <button class="btn btn-success" onclick="Load_location_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                </div>
                            </div>
                        </div>
                        <div class="row" style="margin-top: 10px;display:none">
                            <label for="tb_location" class="col-md-2 control-label " id="lbl_locationgroup" style="text-align: left">Location Group</label>
                            <div class="col-md-4" id="the_location_groupform">
                                <div id="lookup_locationgroup"></div>
                                <input type="hidden" id="hf_locationgroup" data-parsley-required-message='Select Location Group'>
                            </div>                          
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="dx-viewport demo-container" id="panel_list_background">
                            <div id="gridContainer" style="min-height: 640px; max-height: 640px;"></div>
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
    <script src='<%=ResolveUrl("pageStockRequestBalance.js")%>'></script>
</asp:Content>

