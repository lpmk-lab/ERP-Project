<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageItemPriceChange.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.ItemPriceChange.pageItemPriceChange" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        .dx-button[aria-label='Cancel'] {
            background-color: #0ab1fc;
            color: aliceblue;
        }

        .dx-button[aria-label='Save'] {
            background-color: #609127;
            color: aliceblue;
        }

        .dx-icon-close:before {
            color: red !important;
        }

        .dx-toolbar .dx-toolbar-after {
            padding-left: 15px;
            padding-top: -20px;
            margin-top: -41px;
        }

        .dx-datagrid.dx-datagrid-borders > .dx-datagrid-header-panel {
            border-bottom: 0;
            height: 8px;
        }

        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }

        .dx-datagrid .dx-row.dx-selection {
            color: #000;
            font-weight: bold;
        }
        /* Responsive*/
        @media (min-width: 1024px) and (max-width: 1920px) {
            #lb_itemgroup{
                padding-left:75px;
            }
            #signbox{
                padding-left:80px;
            }
        }

        @media (min-width: 1920px) {
             #lb_itemgroup{
                padding-left:150px;
            }
              #signbox{
                padding-left:80px;
            }
        }
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Item Price Change</a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <%--<li style="display:none">
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" id="excelImport_btn">
            <i class="btn-label ion-plus-round"></i>
            <span class="bold">Import Excel</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" id="requestNew_btn">
            <i class="btn-label ion-plus-round"></i>
            <span class="bold">New record</span></button>
        </li>--%>
        <li>
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" id="refresh_btn" onclick="Refresh();">
                <i class="btn-label ion-refresh"></i>
                <span class="bold" data-translate="_reflesh">Refresh</span></button>
        </li>
    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel" style="padding-top: 15px;">
            <%--    <div class="panel-body">--%>
            <div class="panel" id="panel_background">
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

                    <!--Panel body-->
                    <div class="panel-body">
                        <form class="form-horizontal">
                            <div class="row" style="padding: 20px">
                                <div class="form-group">
                           
                                    <div class="form-group d-flex align-items-center col-md-2" style="gap: 0;" id="lb_itemgroup">
                                        <label for="tb_itemgroup" class="control-label" style="text-align: right; margin-left: auto;">Item Group</label>
                                    </div>



                                    <div class="col-md-3" id="the_location_form">
                                        <div id="lookup_itemgroup"></div>
                                        <input type="text" id="hf_itemgroup_id">
                                    </div>




                                    <%--                                      <div class="col-md-2">
                                          <div id="signbox" style="align-items: right;">
                                              <select id="formula_sign" class="form-control" style="width: 60px;">
                                                  <option value="+">+</option>
                                                  <option value="-">-</option>
                                              </select>
                                          </div>

                                      </div>--%>

                                    <div class="col-md-2" style="padding-top: 5px;">
                                        <div id="rdo" style="display: flex; justify-content: flex-end; gap: 20px;">
                                            <%--more gap for space between--%>
                                            <input value="amount" type="radio" name="value_type" id="amount" class="magic-radio" checked>
                                            <label id="lb_amount" for="amount">Amount</label>

                                            <input value="percentage" type="radio" name="value_type" id="percentage" class="magic-radio">
                                            <label for="percentage">Percentage</label>
                                        </div>

                                    </div>
                                    <div class="col-md-1">
                                        <div id="signbox" style="display: flex; justify-content: flex-end;">
                                            <select id="formula_sign" class="form-control" style="width: 60px;">
                                                <option value="+">+</option>
                                                <option value="-">-</option>
                                            </select>
                                        </div>
                                    </div>


                                    <label for="tb_location" class="col-md-1 control-label" id="formu" style="text-align: left; padding-top: 5px;">Formula</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_formula_amount" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                            <span id="percentage_suffix" style="display: none; position: absolute; right: 11px; top: 50%; transform: translateY(-50%); pointer-events: none;">%</span>
                                    </div>

                                    <div class="col-md-1" style="text-align: left;">
                                        <div id="btn_apply">
                                            <button type="button" class="btn btn-success btn-labeled" id="btn_patient_save" onclick="ConfirmApplyChanges();">
                                                <i class="btn-label ion-checkmark"></i><span class="bold">Apply</span>
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </form>

                        <%-- <div class="row" style="padding: 20px"> 
                                
                            <label for="tb_itemgroup" class="col-md-1 control-label" id="lbl_itemgroup" style="text-align: left;padding-top:5px;">Item Group</label>
                            <div class="col-md-2" id="the_location_form">
                                <div id="lookup_itemgroup"></div>
                                <input type="text" id="hf_itemgroup_id">
                            </div>

      
                            <div class="col-md-2" style="padding-top: 5px;">
                                <div id="rdo">
                                    <input value="amount" type="radio" name="value_type" id="amount" class="magic-radio" checked>
                                    <label for="amount">Amount</label>

                                    <input value="percentage" type="radio" name="value_type" id="percentage" class="magic-radio">
                                    <label for="percentage">Percentage</label>
                                </div>

                            </div>


                            <div class="col-md-2" >
                                <div id="signbox">
                                    <select id="formula_sign" class="form-control" style="width: 60px;">
                                        <option value="+">+</option>
                                        <option value="-">-</option>
                                    </select>
                                </div>
                              
                            </div>


                            <label for="tb_location" class="col-md-1 control-label" id="formu" style="text-align: left;padding-top:5px;">Formula</label>
                            <div class="col-md-2">
                                <input type="text" class="form-control" id="tb_formula_amount" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                            </div>

    
                            <div class="col-md-1" style="text-align: right;">
                                <div id="btn_apply">
                                    <button type="button" class="btn btn-success btn-labeled" id="btn_patient_save" onclick="ConfirmApplyChanges();">
                                        <i class="btn-label ion-checkmark"></i><span class="bold">Apply</span>
                                    </button>
                                </div>

                            </div>
                        </div>--%>


                        <hr style="margin-bottom: 20px; border-top: 1px solid #ccc;">

                        <div class="tab-content col-md-12" style="margin-top: 30px;">
                            <div class="tab-pane fade in " id="tab-list" style="min-height: 700px;">
                                <div class="dx-viewport demo-container" id="panel_list_background" style="min-height: 300px;">
                                    <div class="btn btn-success" style="cursor: pointer; display: none;" onclick="AddItemGeneric();return false;">
                                        <i class="btn-label ion-plus-round"></i>
                                    </div>
                                    <span data-translate="_issuenote" class="modal-title"></span>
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
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("pageItemPriceChange.js")%>'></script>
</asp:Content>

