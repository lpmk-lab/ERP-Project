<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_Master.master" AutoEventWireup="true" CodeBehind="pageSMSLogDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleMaster.CISMSLog.pageSMSLogDetail" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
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
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveSMSLog();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
        
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>
        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close"></span>Close</button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
     <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
       <h1 class="page-header text-overflow"><i class="ti-map-alt"></i>&nbsp;SMSLog</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">Master</a></li>
        <li><a href="smslog">SMSLog</a></li>
        <li class="active">SMSLog Detail Form</li>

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
                            <h4 class="modal-title"><span data-translate="">SMSLog - Detail Information</span></h4>
                        </div>
                     
                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />                        
                                                                
                             
                                <div class="form-group">
                                    <label for="tb_phone" class="col-md-2 control-label" data-translate="">Phone Number<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_phone" placeholder="Phone Number" data-parsley-required-message='Require Phone Number.' required>
                                    </div>
                                   <label for="dtp_date" class="col-md-2 control-label" data-translate="Date">Sent On</label>
                                <div class="col-md-4">
                                   <div class="date" id="dtp_date" style="width: 100%"></div>
                                </div>
                                   
                                </div>
                                       <div class="form-group">
                                      
                                </div>
                                <div class="form-group">
                                    <label for="tb_message" class="col-md-2 control-label" data-translate="">Message</label>
                                    <div class="col-md-10">
                                        <textarea  class="form-control" rows="2" id="tb_message" placeholder="Message"></textarea>
                                    </div>
                                   
                                </div>
                                <div class="form-group">
                                    <label for="tb_result" class="col-md-2 control-label" data-translate="">Result</label>
                                    <div class="col-md-10">
                                        <textarea  class="form-control" rows="2" id="tb_result" placeholder="Result"></textarea>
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
<asp:Content ID="Content5" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("pageSMSLogDetail.min.js")%>'></script>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
     <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                <span class="input-group-btn" style="padding-top:1px;">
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
             <div class="col-md-12" >
                  
                <button style="display: block; margin-top:10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;" >
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
                 </div>
            </div>
    </div> 
</asp:Content>
