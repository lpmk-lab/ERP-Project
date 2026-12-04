<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageVisitDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.visit.pageVisitDetail" %>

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
            width: 85px;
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
            width: 110px;
            font-size: 14px;
        }

        button.btn.btn-success.usercontrol_create.new_button {
            font-size: 14px;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.new_button.btn_go {
            width: 113px;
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
        #emr_certificate{
             border-color: #337ab7!important;
        }
        #patient_info,#vital_sign,#tono_test,#medical_rec,#clinic_invoice,#emr_certificate:hover{
           background-color: #ffffff !important;
           border-color: #337ab7!important;
        }
        #spe_hover,#doc_name,#patient_name:hover{
            background-color: #79af3a !important;
        }
    </style>
</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">EMR </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="visit_list">Visits</a></li>
    <%--<li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Medicine Invoice </a></li>--%>
    <li class="BredCrud" style="display: none;" id="tb_invNo_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_invNo" onclick="CopyToClipboard('tb_invNo');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" id="save_visit" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create " type="button" onclick="SaveVisit();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
        <li>
         <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="printForm();return false;">
            <i class="btn-label ion-printer"></i>
            <span class="bold">QR</span>
            </button>
            </li>
        
              <li>
         <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="add_letter();return false;">
            <i class="btn-label ion-printer"></i>
            <span class="bold">Print Letter</span>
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




    <ol class="menucrumb Bu_Lnk"  >
        <li>
            <button style="background-color: #337ab7; border-radius: 14px;" class="btn btn-success  btn-rounded  usercontrol_create Active_button btn_go" type="button" onclick="GoPage('Visit');return false;">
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
            <button class="btn btn-success  btn-rounded usercontrol_create new_button btn_go" id="tono_test" type="button" onclick="GoPage('ToNo');return false;">
               <span class="iconify" data-icon="gg:eye"  data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">TONO</span></button>
        </li>
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" id="medical_rec" type="button" onclick="GoPage('Medical');return false;">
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
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" id="emr_certificate" type="button" onclick="GoPage('Certificate');return false;">
                <span class="iconify" data-icon="uil:invoice" data-inline="false"></span>
                <br />
                <span class="bold" data-translate="_save">Certificate</span></button>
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

                                <div class="form-group"  style="display:none">
                                    <label for="tb_no" class="col-md-2 control-label" data-translate="VisitNo">Visit No</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_no" placeholder="Visit No" readonly>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_location" class="col-md-2 control-label " id="lbl_location">Room<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3" id="the_location_form">
                                        <div id="lookup_location"></div>
                                        <input type="text" id="hf_location_name_id" style="display: none" data-parsley-required-message='Please Fill Room.' required>
                                    </div>
                                    <div id="div_location_control_popup" style="display: none;">
                                        <div class="btn-group ">
                                            <button class="btn btn-primary" onclick="GolocationDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                            <button class="btn btn-success" onclick="Load_location_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                        </div>
                                    </div>
                                    <label for="lookup_status" class="col-md-2 control-label" data-translate="" style="text-align: right">Status</label>
                                    <div class="col-md-3">
                                        <div id="lookup_status"></div>
                                        <input type="text" id="hf_status_id">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="dtp_visit_on" class="col-md-2 control-label">Visit On</label>
                                    <div class="col-md-3">
                                        <div class="date" id="dtp_visit_on" style="width: 100%"></div>
                                    </div>

                                   <%-- <label for="tb_visit_type" class="col-md-2 control-label" style="text-align: right;display:none;" data-translate="VisitType">Visit Type</label>
                                    <div class="col-md-3" style="display:none">
                                        <div id="lookup_visit_type"></div>
                                        <input type="text" class="form-control" id="tb_visit_type" style="display: none">
                                    </div>--%>

                                     <label for="tb_doctor" class="col-md-2 control-label " id="lbl_doctor" style="text-align: right">Doctor Name<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3 ">
                                        <div class=" doctor_lookup" id="lookup_doctor"></div>
                                        <input type="text" id="hf_doctor_id" required>
                                    </div>

                                </div>
                                

                              <%--  <div class="form-group" style="display:none">
                                    <label for="tb_speciality" class="col-md-2 control-label " id="lbl_specialityr">Speciality<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3 ">
                                        <div class=" speciality_lookup" id="lookup_speciality"></div>
                                        <input type="text" id="hf_speciality_id" required>
                                    </div>
                                </div>--%>
                                <div class="form-group">
                                   
                                        <label for="tb_patient_name" class="col-md-2 control-label " id="lbl_patient_name">Patient Name<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3">
                                        <div class=" patient_lookup" id="lookup_patient_name"></div>
                                        <input type="text" id="hf_patient_name_id" required>

                                    </div>
                                       <%-- <button id="custom_btn" style="display: block; text-align: center; border-radius: 2px" class="btn btn-dark  btn-labeled usercontrol_create" type="button" onclick="ShowCustomCreate();return false;">
                                            <span id="lbl_add_customrule" class="bold">Add New Patient</span>
                                        </button>--%>
                                  <%--<br />--%>
                                    <label for="tb_patient_no" class="col-md-2 control-label " id="lbl_patient_no" style="text-align: right">Patient No</label>
                                    <div class="col-md-3 ">
                                         <%--<input type="text" class="form-control" id="tb_patient_no" placeholder="Patient No" readonly>--%>
                                        <div class="patient_lookup" id="lookup_patient_no">
                                        </div>
                                    </div>
                                       
                                    
                                </div>


                                <div class="form-group"> 
                                    <div id="custom_patient_create" style="text-align: center;display:none;">

                                        <div class="panel">
                                            <div class="panel-body">
                                                <div class="row">
                                                    <div class="col-md-12">
                                                        <form class="form-horizontal" onsubmit="return false;">
                                                           <%-- <input type="hidden" id="tb_patient_id" value="" />--%>
                                                            <div class="form-group" style="padding-left: 5px;">
                                                                <div class="row">
                                                                    <label for="tb_name" class="col-md-2 control-label" data-translate="Customer Name">
                                                                        Patient Name<span style="color: red">&nbsp;*</span>
                                                                    </label>
                                                                    <div class="col-md-4">
                                                                        <input type="text" class="form-control" id="tb_patient_name" placeholder="Patient Name" maxlength="30" data-parsley-required-message='Require Patient Name' required>
                                                                    </div>

                                                                    <label for="dtp_dob_on" class="col-md-2 control-label">DOB</label>
                                                                    <div class="col-md-4">
                                                                        <div class="date" id="dtp_dob_on" style="width: 100%"></div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div class="form-group" style="padding-left: 5px;">
                                                                <div class="row">
                                                                    <label for="tb_person" class="col-md-2 control-label" data-translate="Contact Person">Phone No</label>
                                                                    <div class="col-md-4">
                                                                        <input type="text" onkeypress="return NumberExpressionWithoutSign(event.key)" class="form-control" id="tb_person" placeholder="Phone No" maxlength="50">
                                                                    </div>

                                                                    <label for="tb_mail" class="col-md-2 control-label" data-translate="Mail" style="text-align: right">Mail</label>
                                                                    <div class="col-md-4">
                                                                        <input type="text" class="form-control" id="tb_mail" placeholder="Mail" maxlength="50"<%-- data-parsley-type="email" data-parsley-trigger="focusout"--%>>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div class="form-group" style="padding-left: 5px">
                                                                <div class="row">
                                                                    <label for="tb_nrc" class="col-md-2 control-label" data-translate="NRC No">NRC No</label>
                                                                    <div class="col-md-4">
                                                                        <input type="text" class="form-control" id="tb_nrc" placeholder="NRC No" />
                                                                    </div>
                                                                    <label for="tb_occupation" class="col-md-2 control-label" data-translate="Occupation">Occupation</label>
                                                                    <div class="col-md-4">
                                                                        <input type="text" class="form-control" id="tb_occupation" placeholder="Occupation" />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div class="form-group" style="padding-left: 5px">
                                                                <div class="row">
                                                                    <div class="col-md-6" style="text-align: center;">
                                                                        <input value="male" type="radio" name="rdo" id="male" class="magic-radio" checked="">
                                                                        <label for="male">Male</label>
                                                                        <input value="female" type="radio" name="rdo" id="female" class="magic-radio">
                                                                        <label for="female">Female</label>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div class="form-group" style="padding-left: 5px">
                                                                <div class="row">
                                                                    <label for="tb_info" class="col-md-2 control-label" data-translate="Address">Address</label>
                                                                    <div class="col-md-10">
                                                                        <textarea class="form-control" rows="2" id="tb_info" placeholder="Address" maxlength="300"></textarea>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div class="form-group" style="padding-left: 5px">
                                                                <div class="row">
                                                                    <label for="tb_des" class="col-md-2 control-label" data-translate="Description">Description</label>
                                                                    <div class="col-md-10">
                                                                        <textarea class="form-control" rows="3" id="tb_des" placeholder="Description" maxlength="300"></textarea>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div class="form-group" style="padding-left: 5px; padding-right: 5px;">
                                                                <div class="row">
                                                                     <div class="col-md-12" style="text-align: right;">
                                                                     <button type="button" class="btn btn-success btn-labeled button-save" id="btn_patient_save" onclick="SaveAutoNewPatient();return false;"><i class="btn-label ion-checkmark"></i><span class="bold">Save Patient</span></button>
                                                                 </div>
                                                                </div>
                                                                
                                                            </div>
                                                 
                                                        </form>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>


                                <div class="form-group">
                                    <label for="tb_remark" class="col-md-2 control-label" data-translate="Remark">Remark</label>
                                    <div class="col-md-8">
                                        <textarea class="form-control" rows="3" id="tb_remark" placeholder="Enter Remark"></textarea>
                                    </div>
                                </div>

<%--                                <div class="form-group">
                            
                                </div>--%>

                                <%--  <fieldset>
                                    <legend>Image Upload:</legend>
                                    <div class="col-md-offset-2 col-md-10 ">
                                     
                                        <uc1:ControlAttachment runat="server" ID="ControlAttachment" />
                                    </div>
                                    
                                </fieldset>--%>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   Start:: Patient Search Panel--%>

    <div id="popup_patient_search" style="display: none">
        <div id="panel_list_background2"></div>
        <div class="panel">

            <div class="panel-body" id="patient_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="PatientNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_patient_search"></div>
                                </div>
                                <div class="col-md-1" >
                                    <button style="padding-right: 10px" type="button" class="btn btn-success btn-block btnAvsearch" id="patient_name" onclick="Load_search_patient_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <%--<div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_patient_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>--%>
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
    <%--   Start:: Location Search Panel--%>

    <div id="popup_location_search" style="display: none">
        <div id="panel_list_background3"></div>
        <div class="panel">

            <div class="panel-body" id="location_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="Location">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_location_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_location_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_location_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_location_clear_value(); return false;">Clear <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_LocationSearch"></div>

                        </div>


                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%>

    <%--   Start:: Speciality Search Panel--%>

    <div id="popup_speciality_search" style="display: none">
        <div id="panel_list_background4"></div>
        <div class="panel">

            <div class="panel-body" id="speciality_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="Speiciality">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_speciality_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-right: 10px" type="button" class="btn btn-success btn-block btnAvsearch" id="spe_hover" onclick="Load_search_speciality_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_speciality_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button style="padding-left: 10px" type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_speciality_clear_value(); return false;">Clear <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_specialitySearch"></div>

                        </div>


                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: Speciality Search Panel--%>

    <%--   Start:: Doctor Search Panel--%>

    <div id="popup_doctor_search" style="display: none">
        <div id="panel_list_background5"></div>
        <div class="panel">

            <div class="panel-body" id="doctor_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="Doctor">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_doctor_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-right: 10px" type="button" class="btn btn-success btn-block btnAvsearch" id="doc_name" onclick="Load_search_service_persons(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_doctor_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button style="padding-left: 10px" type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_doctor_clear_value(); return false;">Clear <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_doctorSearch"></div>

                        </div>


                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: Doctor Search Panel--%>

    <div id="popup_Letter_search" style="display: none">
        <div id="panel_list_background6"></div>
        <div class="panel">
            <div class="panel-body">
                <form class="form-horizontal" id="Form_detail2">
                    <input type="hidden" id="tb_letter_id" value="" />

                    <div class="form-group">
                        <label for="hf_status" class="col-md-2 control-label" data-translate=" ">Letter Type<span style="color: red">&nbsp;*</span></label>
                        <div class="col-md-4">
                            <div id="lookup_lettertype"></div>
                            <input type="text" id="hf_lettertype" style="display: none" data-parsley-required-message='Please Fill Letter Type.' required>
                        </div>
                        <label for="hf_letterstatus" class="col-md-2 control-label" data-translate="" style="text-align: right">Status</label>
                        <div class="col-md-3">
                            <input type="hidden" id="hf_letterstatus">
                            <div id="lookup_letter_status"></div>
                        </div>
                    </div>


                    <div class="form-group">

                        <label for="tb_operator" class="col-md-2 control-label " id="lbl_approvedby">Approved By</label>
                        <div class="col-md-4" id="the_a_form">
                            <div id="lookup_approvedby"></div>
                            <input type="text" id="hf_approvedby_id" data-parsley-required-message='Please Fill Approved By.' style="display: none">
                        </div>
                        <label for="dtp_approved_on" class="col-md-2 control-label" data-translate="" style="text-align: right">Approved On</label>
                        <div class="col-md-3">
                            <div class="date" id="dtp_approved_on" style="width: 100%"></div>
                        </div>

                    </div>
                    <div class="form-group" style="display: none;">
                    </div>

                    <div class="form-group">
                        <label for="" class="col-md-2 control-label" data-translate="Remark">Letter Remark</label>
                        <div class="col-md-9">
                            <textarea class="form-control" id="tb_letter_remark" placeholder="Remark"></textarea>
                        </div>
                    </div>
                    <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create " type="button" onclick="GenerateVisit();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Generate </span></button>
                </form>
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
    <script src='<%= ResolveUrl("pageVisitDetail.js")%>'></script>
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
