<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageMstItemGroupDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.Mst_itemgroup.pageMstItemGroupDetail" %>

<%@ Register Src="~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachment.ascx" TagPrefix="uc1" TagName="ControlAttachment" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.commomin.css")%>' rel="stylesheet" />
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
    <li><a href="item_category">Item Categories</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Item Category</a></li>
    <li class="BredCrud" style="display:none;" id="tb_catno_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_catno"  onclick="CopyToClipboard('tb_catno');return false;"></a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveItemGroup();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">

    <div id="page-content">
        <div class="panel">
            <div class="panel-body" id="panel_list_background">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">

                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />

                                <div class="form-group">
                                    <label for="tb_name" class="col-md-2 control-label" data-translate="ItemGroupName">Item Category<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_name" placeholder="Category Name" data-parsley-required-message='Require Item Category Name' required>
                                    </div>
                                    <label for="tb_item_groupCode" class="col-md-2 control-label" data-translate="ItemCategoryCode" style="text-align: right;display:none;">Code</label>
                                    <div class="col-md-4" style="display:none;">
                                        <input type="text" class="form-control" id="tb_item_groupCode" placeholder="Code" readonly>
                                    </div>
                                </div>


                                <div class="form-group">

                                    <label for="tb_sequence" class="col-md-2 control-label" data-translate="Sequence" <%--style="text-align: right"--%>>Display Order</label>
                                    <div class="col-md-4">
                                        <input type="number" class="form-control" id="tb_sequence">
                                    </div>

                                    <label for="hf_status" class="col-md-2 control-label" data-translate="" style="display: none">Category Group</label>
                                    <div class="col-md-4" style="display: none">
                                        <input type="hidden" id="hf_itemgrouptype" style="display: none">
                                        <div id="lookup_itemgrouptype"></div>
                                    </div>


                                </div>
                                <div class="form-group" style="display: none;">
                                    <label for="hf_itemgroup_name" class="col-md-2 control-label Tools_Label" id="lbl_itemgroup">Billig Category</label>
                                    <div class="col-md-4" id="the_itemgroup_from">
                                        <div id="lookup_itemgroup_name"></div>
                                        <input type="text" id="hf_itemgroup_name" style="display: none;" />
                                        <div class="col-md-1">
                                            <div id="div_group_control_popup" style="display: none;">
                                                <div class="btn-group">
                                                    <button class="btn btn-primary" onclick="GoItemGroupDetail(); return false;"><i class=" ion-plus-round">&nbsp;New</i></button>
                                                    <button class="btn btn-success" onclick="Load_ItemGroup_Name_List();  return false;"><i class=" ion-refresh">&nbsp;Refresh</i></button>

                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                                <div class="form-group">
                                    <label for="" class="col-md-2 control-label" data-translate="Remark">Remark</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" id="tb_remark" placeholder="Remark"></textarea>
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
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <script src='<%= ResolveUrl("pageMstItemGroupDetail.js?v="+DateTime.Now)%>'></script>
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
