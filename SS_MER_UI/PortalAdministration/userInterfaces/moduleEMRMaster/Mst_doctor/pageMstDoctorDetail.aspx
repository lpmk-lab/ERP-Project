<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageMstDoctorDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.Mst_doctor.pageMstDoctorDetail" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        .modal-title {
    font-size: -0.8em;
    color: #4d627b;
}
        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }
    </style>
</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="service_persons">Service Person List</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Service Person Detail</a></li>
    <li class="BredCrud" style="display:none;" id="tb_docno_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_docno"  onclick="CopyToClipboard('tb_docno');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveDoctor();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>
        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
<%--    <div id="page-title">
            <ol class="breadcrumb"  style="padding-top: 10px;">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">CRM</a></li>
        <li><a href="service_persons">Doctor List </a></li>
        <li class="active">Doctor Form</li>

    </ol>--%>
     <%--   <h1 class="page-header text-overflow"><span class="iconify" data-icon="raphael:doctor" data-inline="false"></span>&nbsp; Doctor</h1>--%>
   <%-- </div>--%>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->

    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->


</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">



    <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel heading-->
                       <%-- <div class="panel-heading">
                            <h4 class="modal-title"><span data-translate="DoctorDetail">Doctor - Detail Information</span></h4>
                        </div>--%>
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                        <!--Panel body-->
                        <div class="panel-body" id="panel_list_background">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />

                                <div class="form-group">
                                    <label for="tb_name" class="col-md-2 control-label" data-translate="DoctorName">Service Person Name<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_name" placeholder="Service Person Name" data-parsley-required-message='Require Service Person Name' required>
                                    </div>
                                      <label for="tb_doctor_no" class="col-md-2 control-label" data-translate="DoctorNo"  style="text-align: right">Service Person No </label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_doctor_no" placeholder="Service Person No" readonly>
                                    </div>                                   
                                </div>

                                <div class="form-group">
                                     <label for="tb_nameEng" class="col-md-2 control-label" data-translate="Service Person Name English" >Name English</label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_nameEng" placeholder="Service Person Name English">
                                    </div>
                                    <label for="tb_title" class="col-md-2 control-label" style="text-align: right">Title</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_title" placeholder="Enter Title" >
                                    </div>
                                                                      
                                </div>

                                <div class="form-group">
                                    <label for="dtp_dateOfBirth" class="col-md-2 control-label">DOB</label>
                                    <div class="col-md-4">
                                        <div class="date" id="dtp_dateOfBirth" style="width: 100%"></div>
                                    </div>
                                    <label for="lookup_gender" class="col-md-2 control-label" data-translate="" style="text-align: right">Gender</label>
                                    <div class="col-md-3">
                                        <div id="lookup_gender"></div>
                                        <input type="text" id="hf_gender_id">
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_contact" class="col-md-2 control-label">Contact<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_contact" placeholder="Enter Contact" onkeypress="return NumberExpressionWithoutSign(event.key)" data-parsley-required-message='Require Contact' required>
                                    </div>
                                    <label for="tb_emer_contact" class="col-md-2 control-label" style="text-align: right">Emergency Contact</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_emer_contact" onkeypress="return NumberExpressionWithoutSign(event.key)" placeholder="Enter Emergency Contact">
                                    </div>
                                </div>

                                <div class="form-group">
                                     <label for="tb_qualifiication" class="col-md-2 control-label" >Qualification</label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_qualifiication" placeholder="Enter Qualification">
                                    </div>
                                    <label for="tb_speciality"  style="display:none" class="col-md-2 control-label">Speciality<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4" style="display:none">
                                        <input type="text" class="form-control" id="tb_speciality" placeholder="Enter Speciality">
                                    </div>
                                   
                                </div>

                                  <div class="form-group">
                                    <label for="tb_email" class="col-md-2 control-label">Email</label>
                                    <div class="col-md-9">
                                        <input type="email" class="form-control" id="tb_email" placeholder="Enter Email" >
                                    </div>
                                </div>

                                  <div class="form-group">
                                    <label for="tb_adress" class="col-md-2 control-label" data-translate="">Address</label>
                                    <div class="col-md-9">
                                        <textarea class="form-control" rows="2" id="tb_address" placeholder="Enter Address"></textarea>
                                    </div>

                                </div>         
                                <div class="form-group">
                                    <label for="tb_remark" class="col-md-2 control-label" data-translate="">Remark</label>
                                    <div class="col-md-9">
                                        <textarea class="form-control" rows="3" id="tb_remark" placeholder="Enter Remark"></textarea>
                                    </div>
                                </div>  
                                <%--<div class="form-group">                                                         
                                                <div class="row">
                                    <div class="col-md-12">
                                        <div id="Speciality_show_form">
                                                           <div class="col-md-2"  style="text-align:right">
                               
                                                                <span data-translate="_issuenote" class="control-label">Speciality (<span class="acceptCount">0</span>)                                               
                                            </span>
                                            </div>
                                        <div class="col-md-4">
                                                         <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddSpeciality();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                               
                                            </div>
                                            <div   id="gv_Speciality"></div>
                                            </div>
                                            
                                        </div>
                                        </div>
                                    </div>
                        </div> --%>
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
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>


    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageMstDoctorDetail.js?v="+DateTime.Now)%>'></script>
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
