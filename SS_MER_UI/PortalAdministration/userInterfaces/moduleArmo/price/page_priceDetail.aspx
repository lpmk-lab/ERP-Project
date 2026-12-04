<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleArmo/master/FullFrameMaster_Armo.master" AutoEventWireup="true" CodeBehind="page_priceDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleArmo.price.page_priceDetail" %>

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
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SavePrice();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>

        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><span class="iconify" data-icon="raphael:checked" data-inline="false"></span>
        &nbsp;Price Detail
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">CMS</a></li>
        <li><a href="price">Price List </a></li>
        <li class="active">Price Detail </li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel heading-->
                        <div class="panel-heading">
                            <h4 class="modal-title"><span>Price - Detail Information</span></h4>
                        </div>

                        <!--Panel body-->
                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />
                                <div class="form-group">
                                    <label for="tb_date" class="col-md-2 control-label">Date</label>
                                    <div class="col-md-4">
                                        <div class="date" id="dtp_date" style="width: 100%"></div>
                                    </div>
                                    </div>
   
                                <div class="form-group">
                                    <label for="hf_upDown" class="col-md-2 control-label" data-translate="">Up Down</label>
										<div class="col-md-4">
											<input type="hidden" id="hf_upDown">
											<div id="lookup_upDown"></div>                                       
										</div>
   
                                    <label class="col-md-2 control-label Tools_Label" id="lbl_category" style="text-align: right"><mark>CategoryName</mark><span style="color: red">&nbsp;*</span></label>

                                    <div class="col-md-4" id="the_category_form">

                                        <div id="lookup_category"></div>
                                        <input type="text" id="hf_category_id" data-parsley-required-message='Choose Category.' required />

                                        <div class="col-md-1">
                                            <div id="div_category_control_popup" style="display: none;">
                                                <div class="btn-group">
                                                    <button class="btn btn-primary" onclick="GoCategoryList(); return false;"><i class=" ion-plus-round">&nbsp;New</i></button>
                                                    <button class="btn btn-success" onclick="load_category_list();  return false;"><i class=" ion-refresh">&nbsp;Refresh</i></button>

                                                </div>
                                            </div>
                                        </div>

                                    </div>


                                    </div>


                                <div class="form-group">
                                    <label class="col-md-2 control-label Tools_Label" id="lbl_market"><mark>Market</mark><span style="color: red">&nbsp;*</span></label>

                                    <div class="col-md-4" id="th_market_form">

                                        <div id="lookup_market"></div>
                                        <input type="text" id="hf_market_id" data-parsley-required-message='Choose Market.' required />

                                        <div class="col-md-1">
                                            <div id="div_market_control_popup" style="display: none;">
                                                <div class="btn-group">
                                                    <button class="btn btn-primary" onclick="GoMarketList(); return false;"><i class=" ion-plus-round">&nbsp;New</i></button>
                                                    <button class="btn btn-success" onclick="load_market_list();  return false;"><i class=" ion-refresh">&nbsp;Refresh</i></button>

                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                    <label class="col-md-2 control-label Tools_Label" id="lbl_commodity" style="text-align: right"><mark>Commodity</mark><span style="color: red">&nbsp;*</span></label>

                                    <div class="col-md-4" id="the_commodity_form">

                                        <div id="lookup_commodity"></div>
                                        <input type="text" id="hf_commodity_id" data-parsley-required-message='Choose Commodity.' required />

                                        <div class="col-md-1">
                                            <div id="div_commodity_control_popup" style="display: none;">
                                                <div class="btn-group">
                                                    <button class="btn btn-primary" onclick="GoCommodityList(); return false;"><i class=" ion-plus-round">&nbsp;New</i></button>
                                                    <button class="btn btn-success" onclick="load_commodity_list();  return false;"><i class=" ion-refresh">&nbsp;Refresh</i></button>

                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>


                                <div class="form-group">
                                    <label for="" class="col-md-2 control-label">Price</label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control invoice_final_calculator" onkeypress="return NumberExpressionWithSign(event.key)" id="tb_price" placeholder="0" style="text-align: right">
                                    </div>

                                    <label class="col-md-2 control-label Tools_Label" id="lbl_unit" style="text-align: right"><mark>Unit</mark><span style="color: red">&nbsp;*</span></label>

                                    <div class="col-md-4" id="the_unit_form">

                                        <div id="lookup_unit"></div>
                                        <input type="text" id="hf_unit_id" data-parsley-required-message='Choose Unit.' required />

                                        <div class="col-md-1">
                                            <div id="div_unit_control_popup" style="display: none;">
                                                <div class="btn-group">
                                                    <button class="btn btn-primary" onclick="GoUnitList(); return false;"><i class=" ion-plus-round">&nbsp;New</i></button>
                                                    <button class="btn btn-success" onclick="load_unit_list();  return false;"><i class=" ion-refresh">&nbsp;Refresh</i></button>

                                                </div>
                                            </div>
                                        </div>

                                    </div>

                                </div>




                                <div class="form-group">
                                    <label for="" class="col-md-2 control-label">Remark</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" id="tb_remark" rows="3" placeholder="Remark"></textarea>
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
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
    <div class="form-group" style="padding: 10px;">

        <div class="row">
            <div class="col-md-12">
                <div class="input-group mar-btm">
                    <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                    <span class="input-group-btn" style="padding-top: 1px;">
                        <button class="btn btn-primary" type="button" id="btn_Research" onclick="do_single_search();return false;">Search</button>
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
            <div class="col-md-12">

                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;">
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
            </div>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("~/PortalAdministration/plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/js/parsley.js") %>'></script>

    <script src='<%= ResolveUrl("page_priceDetail.js")%>'></script>
</asp:Content>
