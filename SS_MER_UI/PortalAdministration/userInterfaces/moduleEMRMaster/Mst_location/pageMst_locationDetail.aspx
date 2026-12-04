<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageMst_locationDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.Mst_location.pageMst_locationDetail" %>

<%@ Register Src="~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachment.ascx" TagPrefix="uc1" TagName="ControlAttachment" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        div#UserLog {
            padding-left: 18.2%;
            padding-top: 20px;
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
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="location">Locations</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Location code</a></li>
    <li class="BredCrud" style="display:none;" id="tb_locNo_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_locNo"  onclick="CopyToClipboard('tb_locNo');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveLocation();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
        </li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel body-->
                        <div class="panel-body" id="panel_list_background">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />
                                <div class="form-group">
                                    <label for="tb_location_name" class="col-md-2 control-label" data-translate="LocationName">Location Name<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_location_name" placeholder="Location Name" data-parsley-required-message='Require Location Name.' required>
                                    </div>
                                   <div class="col-md-1"></div>       
                                <label for="tb_branch" class="col-md-2 control-label " id="lbl_branch">Branch<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-3">
                                    <div id="lookup_branch">
                                    </div>
                                    <input type="text" id="hf_branch_id" data-parsley-required-message='Please Fill Branch ' style="display: none;" required>
                                </div>
                            
                                </div>
                                <div class="form-group" style="display:none">
                                    <label for="hf_locationgroup" class="col-md-2 control-label" data-translate="">Location Group</label>
                                    <div class="col-md-4">
                                        <input type="hidden" id="hf_locationgroup">
                                        <div id="lookup_locationgroup"></div>
                                    </div>
                                    <div class="col-md-1"></div>
                                    <label for="tb_location_code" class="col-md-2 control-label" data-translate="LocationCode" style="text-align: right;display:none;">Location Code</label>
                                    <div class="col-md-3" style="display:none;">
                                        <input type="text" class="form-control" id="tb_location_code" placeholder="Location Code" readonly>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="hf_locationType" class="col-md-2 control-label" data-translate="LocationType">Location Type</label>
                                    <%-- <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_location_type" placeholder="Location Type" >
                                    </div>--%>
                                    <div class="col-md-4">
                                        <input type="hidden" id="hf_locationType">
                                        <div id="lookup_locationType"></div>
                                    </div>
                                    <div class="col-md-1"></div>
                                    <label for="hf_status" class="col-md-2 control-label" data-translate="" style="text-align: right">Status</label>
                                    <div class="col-md-3">
                                        <input type="hidden" id="hf_status">
                                        <div id="lookup_status"></div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_desc" class="col-md-2 control-label" data-translate="Description">Description</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" id="tb_desc" placeholder="Description"></textarea>
                                    </div>
                                </div>
                        </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
      <%--   Start:: Location Search Panel--%>
    <div id="popup_branch_search" style="display: none">
        <div id="panel_list_background6"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_branch_search"></div>
                                </div>
                                <label for="hf_status" class="col-md-1 control-label" data-translate="" style="display: none">Category </label>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_branch_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_branch_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_branch_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container">
                            <div id="gridContainer_BranchSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
<script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.min.js")%>'></script>
<script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
<script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
<script src='<%= ResolveUrl("pageMst_locationDetail.min.js?v="+DateTime.Now)%>'></script>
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
    <div class="row">
    <div class="col-md-12">
        <label for="tb_note"></label>
        <div class="col-md-12">
            <small><span id="lbl_created"></span></small>
            <br />
            <small><span id="lbl_modified"></span></small>
        </div>
    </div>
</div>
</asp:Content>
