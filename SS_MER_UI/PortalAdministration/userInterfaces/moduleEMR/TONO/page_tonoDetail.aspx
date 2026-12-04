<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="page_tonoDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.TONO.page_tonoDetail" %>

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

        ol.Bu_Lnk {
          margin-top: 10px;
          display: flex;
          justify-content: right;
 
        }
        .btn-success:hover {
          /*color: #fff!important;
          background-color: #fff!important;*/
          background-color: #337ab7 !important;
          border-color: #337ab7!important;
        }
        button.btn.btn-success.btn-rounded.usercontrol_create.new_button {
            width: 113px;
            border-radius: 14px;
            font-size: 14px;
            background: white;
             margin-right: 10px;
           
            filter: blur(0.5px);
            box-shadow: 1px 7px 25px -4px rgba(0, 0, 0, 0.4), inset 0 -8px 30px 1px rgba(255, 255, 255, 0.9), 0 -10px 15px -1px rgba(255, 255, 255, 0.6), inset 0 8px 25px 0 rgb(0 0 0 / 4%), inset 0 0 10px 1px rgba(255, 255, 255, 0.6);
        }    
        button.btn.btn-success.btn-rounded.usercontrol_create.Active_button {
            width: 85px;
            border-radius: 14px;
            font-size: 14px;
            background: white;
             margin-right: 10px;
           
        }
        button.btn.btn-success.btn-rounded.usercontrol_create.new_button svg,button.btn.btn-success.btn-rounded.usercontrol_create.new_button span{
        
         color: black;
        }
        button.btn.btn-success.btn-rounded.usercontrol_create.me_button.btn_go {
            width: 113px;
            font-size: 14px;
            margin-right:10px;
              
        }

        span.bold.Mc {
            padding-left: -19px;
            margin-left: -8px;
        }

        svg.iconify {
            width: 50px;
            height: 22px;
        }

        .btn_go {
            background: #0aa344;
            border-radius: 14px;
        }

        .btnAvsearch {
            width: 80px;
            margin-left: 10px;
            margin-right: 10px;
        }

        ol.breadcrumb {
            width: 441px;
        }  
        #lperror {
            background-color: #19db7e;
            color: #084426;
            border-radius: 10px;   
            font-size: 12px;
            height: 20px;
            line-height: 20px;
            padding: 0 8px;
        }
        #clinic_invoice{
             border-color: #337ab7!important;
        }
        #visit_no,#patient_info,#vital_sign,#medical_rec,#clinic_invoice:hover{
           background-color: #ffffff !important;
           border-color: #337ab7!important;
        }
        #visitNo:hover{
            background-color: #79af3a !important;
        }
    </style>
</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">EMR </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="tonodata_list">TONO Test List</a></li>
    <%--<li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Medicine Invoice </a></li>--%>
    <li class="BredCrud" style="display: none;" id="tb_invNo_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_invNo" onclick="CopyToClipboard('tb_invNo');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" id="save_visit" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create " type="button" onclick="SaveTONOTest();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
                <li>
            <button style="display: none" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewPDFReport();return false;">
            <i class="btn-label ion-plus-round"></i>
            <span class="bold">Slip Voucher</span>
            </button>
            </li>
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




    <ol class="menucrumb Bu_Lnk" >
        <li>
            <button class="btn btn-success btn-rounded usercontrol_create new_button btn_go" id="visit_no" type="button" onclick="GoPage('Visit');return false;">
                <span class="iconify" data-icon="ion:walk" data-inline="false"></span>
                <br />
                <span class="bold Mc" data-translate="_save">Visit</span></button></li>
        <li>
            <button class="btn btn-success  btn-rounded usercontrol_create new_button btn_go" id="patient_info" type="button" onclick="GoPage('Patient');return false;">
                <span class="iconify" data-icon="fa-solid:id-card-alt" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Patient Info</span></button>
        </li>
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" id="vital_sign" type="button" onclick="GoPage('Vital');return false;">
                <span class="iconify" data-icon="el:heart-empty" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Vital Sign</span></button>
        </li>
            <li>
            <button style="background-color: #337ab7; border-radius: 14px;"  class="btn btn-success  btn-rounded  usercontrol_create me_button btn_go" type="button" onclick="GoPage('TONO');return false;">
                <span class="iconify" data-icon="gg:eye"  data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">TONO Test</span></button>
        </li>
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button  btn_go" id="medical_rec" type="button" onclick="GoPage('Medical');return false;">
                <span class="iconify" data-icon="emojione-monotone:person-in-bed" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Medical Record</span></button>
        </li>
 
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" id="clinic_invoice" type="button" onclick="GoPage('Invoice');return false;">
                <span class="iconify" data-icon="uil:invoice" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Invoice</span></button>
        </li>
      
    </ol>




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
                      <%--  <div class="panel-heading">
                            <h4 class="modal-title"><span data-translate="VisitDetail">Visit  - Detail Information  <span data-translate="" id="lbl_visitNo"></span></h4>
                        </div>--%>

                        <!--Panel body-->
                        <div class="panel-body" id="panel_list_background">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />

                                <div class="form-group">
                                    <label for="dtp_test_on" class="col-md-1 control-label">Test On</label>
                                    <div class="col-md-3">
                                        <div class="date" id="dtp_test_on" style="width: 100%"></div>
                                    </div>
                                    <label for="tb_visit" class="col-md-1 control-label" id="lbl_visit" style="text-align: right">Visit No<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3" id="the_visit_form">
                                        <div class="visit_lookup" id="lookup_visit"></div>
                                        <input type="text" id="hf_visit_id" data-parsley-required-message='Please Fill Visit No.' required>
                                    </div>
                                    
                                </div>

                                <div class="form-group">
                                    <label for="tb_patient_name" class="col-md-1 control-label " id="lbl_patient_name">Patient<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3 ">
                                        <div class=" patient_lookup" id="lookup_patient_name" style="pointer-events: none; background-color: #eee;"></div>
                                    </div>
                                    <input type="hidden" id="hf_patient_name_id">
                                </div>
                                  <div class="form-group">

                                    <label class="col-md-1" style="text-align:right"></label>
                                    <label class="col-md-2" style="text-align:center">First Test(mmHg) </label>
                                   
                                      <label class="col-md-2" style="text-align:center">Second Test(mmHg) </label>
                                      <label class="col-md-2" style="text-align:center">Avg(mmHg) </label>
                                      <label class="col-md-2" style="text-align:center">Result </label>
                                </div>
                                <div class="form-group">

                                    <label class="col-md-1" style="text-align:right">R</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_RFirst" placeholder="0" style="text-align:right"/>
                                    </div>
                                   
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_RSecond" placeholder="0" style="text-align:right" />
                                    </div>
                                   
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_RAvg" placeholder="0" style="text-align:right" />
                                    </div>
                                    
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_RResult" placeholder="RResult"/>
                                    </div>
                                </div>

                                <div class="form-group">

                                    <label class="col-md-1"  style="text-align:right">L </label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_LFirst" placeholder="0" style="text-align:right"/>
                                    </div>
                                   
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_LSecond" placeholder="0" style="text-align:right"/>
                                    </div>
                                     
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_LAvg" placeholder="0" style="text-align:right"/>
                                    </div>
                                     
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_LResult" placeholder="LResult"/>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_remark" class="col-md-1 control-label" data-translate="Remark">Remark</label>
                                    <div class="col-md-8">
                                        <textarea class="form-control" rows="3" id="tb_remark" ></textarea>
                                    </div>
                                </div>

                            <%--    <div class="form-group">
                                    <label for="tb_note" class="col-md-1 control-label"></label>
                                   
                                </div>--%>

                              
                            </form>

                          
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
     <%--   Start:: Visit Search Panel--%>

    <div id="popup_visit_search">
        <div id="panel_list_background2"></div>
        <div class="panel">

            <div class="panel-body" id="visit_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="VisitNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_visit_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" id="visitNo" onclick="Load_search_visit_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_visit_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_visit_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_visitSearch"></div>

                        </div>
                    </div>


                </div>

            </div>
        </div>
    </div>
    <%--   End:: Visit Search Panel--%>


    <%--   Start:: Patient Search Panel--%>

    <div id="popup_patient_search" style="display: none">
        <div id="panel_list_background3"></div>
        <div class="panel">

            <div class="panel-body" id="patient_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_name" class="col-md-1 control-label" data-translate="PatientName">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_patient_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-right: 10px" type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_patient_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_patient_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button style="padding-left: 10px" type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_patient_clear_value(); return false;">Clear <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_patientSearch"></div>

                        </div>


                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: Patient Search Panel--%>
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
    <script src='<%= ResolveUrl("page_tonoDetail.js")%>'></script>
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
                <button style="display: block;" id="delete_visit" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>

            </div>
        </div>
        <div class="row">
            <div class="col-md-12">

                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;">
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
            </div>
        </div>  
        <div class="row">
            <div class="col-md-12">

            
                                        <small><span id="lbl_created"></span></small>
                                        <br />
                                        <small><span id="lbl_modified"></span></small>
                                        <br />
                                    
            </div>
        </div>
    </div>
</asp:Content>