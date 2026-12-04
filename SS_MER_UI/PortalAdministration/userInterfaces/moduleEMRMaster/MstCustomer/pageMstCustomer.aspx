<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageMstCustomer.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstCustomer.pageMstCustomer" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        input[type="time"]::-webkit-clear-button {
            display: none;
        }

        .btnAvsearch {
            width: 75px;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        div#page-content2 {
            margin-left: -10px;
        }

        div#tab-content {
            margin-left: 10px;
            padding-right: 0px;
        }

        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }

        .dx-button .dx-button-content {
            padding: 0px !important;
        }
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="mst_patients">Customer</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Customer code</a></li>
    <li class="BredCrud" style="display:none;" id="tb_cusno_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_cusno" onclick="CopyToClipboard('tb_cusno');return false;"></a></li>

</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" id="saveCustomer_Btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" id="newCustomer_Btn"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" id="closeUrl_Btn"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
        </li>
    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
   
</asp:Content>

<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel">
            <div class="panel-body" id="Customer_Form_Panel">
                <form class="form-horizontal" id="Customer_Form_detail">
                    <input type="hidden" id="tb_id" value="" />

                    <div class="form-group">
                        <label for="tb_name" class="col-md-2 control-label" data-translate="Customer Name">Customer Name<span style="color: red">&nbsp;*</span></label>
                        <div class="col-md-4">
                            <input type="text" class="form-control" id="tb_name" placeholder="Customer Name" maxlength="30" data-parsley-required-message='Require Patient Name' required>
                        </div>
                        <label for="tb_code" class="col-md-2 control-label" data-translate="Customer Code" style="text-align: right; display: none;">Patient Code</label>
                        <div class="col-md-4" style="display: none;">
                            <input type="text" tabindex="-1" class="form-control" id="tb_code" placeholder="Customer Code" maxlength="50" readonly>
                        </div>
                        <label for="dtp_dob_on" class="col-md-2 control-label">DOB</label>
                        <div class="col-md-4">
                            <div class="date" id="dtp_dob_on" style="width: 100%"></div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="tb_person" class="col-md-2 control-label" data-translate="Contact Person">Phone No</label>
                        <div class="col-md-4">
                            <input type="text" onkeypress="return NumberExpressionWithoutSign(event.key)" class="form-control" id="tb_person" placeholder="Phone No" maxlength="50">
                        </div>
                        <label for="tb_mail" class="col-md-2 control-label" data-translate="Mail" style="text-align: right">Mail</label>
                        <div class="col-md-4">
                            <input type="text" class="form-control" id="tb_mail" placeholder="Mail" maxlength="50" data-parsley-type="email" data-parsley-trigger="focusout">
                        </div>
                   
                    </div>
                            <div class="form-group">
                            <label for="tb_total" class="col-md-2 control-label" data-translate="OrderNo">Credit Limit</label>
                             <div class="col-md-4">
                             <input type="text" class="form-control" id="tb_creditLimit" placeholder="Credit Limit" style="text-align: right" >
                               </div>
                                </div>
                    <div class="form-group">
                        <label for="tb_nrc" class="col-md-2 control-label" data-translate="NRC No">NRC No</label>
                        <div class="col-md-4">
                            <input type="text" class="form-control" id="tb_nrc" placeholder="NRC No" />
                        </div>
                        <label for="tb_occupation" class="col-md-2 control-label" data-translate="Occupation">Occupation</label>
                        <div class="col-md-4">
                            <input type="text" class="form-control" id="tb_occupation" placeholder="Occupation" />
                        </div>
                    </div>
                    <div class="form-group">
                        <div class="col-md-6" style="text-align: center;">
                            <input value="male" type="radio" name="rdo" id="male" class="magic-radio" checked="">
                            <label for="male">Male</label>
                            <input value="female" type="radio" name="rdo" id="female" class="magic-radio">
                            <label for="female">Female</label>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="tb_info" class="col-md-2 control-label" data-translate="Address">Address</label>
                        <div class="col-md-10">
                            <textarea class="form-control" rows="2" id="tb_info" placeholder="Address" maxlength="300"></textarea>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="tb_des" class="col-md-2 control-label" data-translate="Description">Description</label>
                        <div class="col-md-10">
                            <textarea class="form-control" rows="3" id="tb_des" placeholder="Description" maxlength="300"></textarea>
                        </div>
                    </div>

                   
                </form>
            </div>

            <hr style="margin: 20px 0; border-top: 1px solid #ccc;">
            <div class="panel-body">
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
</asp:Content>

<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>
    <script src='<%=ResolveUrl("../../../plugins/Mobile-friend/alert.js") %>'></script>
  <%--  <script src='<%= ResolveUrl("pageMstCustomerDetail.js?v="+DateTime.Now)%>'></script>--%>
    <script src='<%= ResolveUrl("pageMstCustomerDetail.js")%>'></script>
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
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " id="btn_delete_record" type="button">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" id="btn_view_log">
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

